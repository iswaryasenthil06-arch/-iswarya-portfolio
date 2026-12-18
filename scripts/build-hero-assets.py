"""
Build seamless looping hero video assets (MP4 + WebM), portrait-bust.webp,
and og.jpg from the input talking-introduction video.

Usage:
    python scripts/build-hero-assets.py [input_video] [--crop W:H:X:Y] [--max-duration 10.0] [--fade 0.5]
"""

from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_INPUT = ROOT / "_inputs" / "3D_talking_introduction_video_4fc8c005 - Copy.mp4"
PUBLIC_DIR = ROOT / "public"
HERO_DIR = PUBLIC_DIR / "hero"

TARGET_W = 768
TARGET_H = 960
SAMPLE_RATE = 48000
CHANNELS = 2


def get_ffmpeg_exe() -> str:
    env_exe = os.environ.get("FFMPEG_EXE")
    if env_exe and Path(env_exe).exists():
        return env_exe
    which_exe = shutil.which("ffmpeg")
    if which_exe:
        return which_exe
    import imageio_ffmpeg

    return imageio_ffmpeg.get_ffmpeg_exe()


def probe_video(ffmpeg: str, path: Path) -> tuple[int, int, float, float]:
    """Return (width, height, fps, duration) using ffmpeg stderr info."""
    proc = subprocess.run(
        [ffmpeg, "-i", str(path)],
        capture_output=True,
        text=True,
        check=False,
    )
    info = proc.stderr

    dur_match = re.search(r"Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)", info)
    if not dur_match:
        raise RuntimeError(f"Could not parse duration from ffmpeg output:\n{info}")
    h, m, s = int(dur_match.group(1)), int(dur_match.group(2)), float(dur_match.group(3))
    duration = h * 3600 + m * 60 + s

    stream_match = re.search(
        r"Video:.*?,\s*(\d+)x(\d+).*?(\d+(?:\.\d+)?)\s*(?:fps|tbr)", info
    )
    if not stream_match:
        raise RuntimeError(f"Could not parse video stream info:\n{info}")
    width = int(stream_match.group(1))
    height = int(stream_match.group(2))
    fps = float(stream_match.group(3))
    return width, height, fps, duration


def detect_person_crop(
    ffmpeg: str, path: Path, src_w: int, src_h: int, duration: float
) -> tuple[int, int, int, int]:
    """
    Sample frames from the video, locate the non-white subject bounding box,
    and return a centered 4:5 (768x960) crop rectangle (w, h, x, y).
    """
    sample_times = [min(duration * f, max(0.0, duration - 0.1)) for f in (0.15, 0.35, 0.55, 0.75)]
    frames = []
    for t in sample_times:
        proc = subprocess.run(
            [
                ffmpeg,
                "-ss",
                f"{t:.3f}",
                "-i",
                str(path),
                "-frames:v",
                "1",
                "-f",
                "rawvideo",
                "-pix_fmt",
                "rgb24",
                "-v",
                "error",
                "pipe:1",
            ],
            capture_output=True,
            check=True,
        )
        arr = np.frombuffer(proc.stdout, dtype=np.uint8).reshape((src_h, src_w, 3))
        frames.append(arr)

    stacked = np.stack(frames, axis=0)
    # Foreground pixels are darker than the off-white/white studio backdrop
    fg_mask = np.any(stacked < 242, axis=-1)
    combined_mask = np.any(fg_mask, axis=0)

    ys, xs = np.where(combined_mask)
    if len(xs) == 0 or len(ys) == 0:
        crop_h = src_h
        crop_w = int(round(crop_h * (TARGET_W / TARGET_H)))
        crop_x = max(0, (src_w - crop_w) // 2)
        return crop_w, crop_h, crop_x, 0

    x_min, x_max = int(xs.min()), int(xs.max())
    y_min, y_max = int(ys.min()), int(ys.max())
    cx = (x_min + x_max) // 2
    person_w = x_max - x_min + 1
    person_h = y_max - y_min + 1

    # Add modest headroom and footroom while preserving 4:5 aspect ratio
    desired_h = min(src_h, max(person_h + int(src_h * 0.08), int(person_w * 1.35)))
    # If the subject nearly spans the full frame height, keep full height
    if person_h > src_h * 0.8:
        desired_h = src_h

    crop_h = desired_h - (desired_h % 2)
    crop_w = int(round(crop_h * (TARGET_W / TARGET_H)))
    crop_w -= crop_w % 2
    if crop_w > src_w:
        crop_w = src_w - (src_w % 2)
        crop_h = int(round(crop_w * (TARGET_H / TARGET_W)))
        crop_h -= crop_h % 2

    crop_x = max(0, min(src_w - crop_w, cx - crop_w // 2))
    cy = (y_min + y_max) // 2
    crop_y = max(0, min(src_h - crop_h, cy - crop_h // 2))
    print(
        f"Detected subject bbox x=[{x_min},{x_max}] y=[{y_min},{y_max}] -> "
        f"crop={crop_w}:{crop_h}:{crop_x}:{crop_y}"
    )
    return crop_w, crop_h, crop_x, crop_y


def build_seamless_audio(
    ffmpeg: str, src_path: Path, clip_dur: float, fade_dur: float, out_wav: Path
) -> int:
    """
    Extract raw float32 PCM audio for [0, clip_dur] and perform a sample-accurate
    numpy crossfade of the final fade_dur seconds into the first fade_dur seconds.
    Returns exact sample count of the resulting audio.
    """
    proc = subprocess.run(
        [
            ffmpeg,
            "-i",
            str(src_path),
            "-t",
            f"{clip_dur:.6f}",
            "-vn",
            "-ac",
            str(CHANNELS),
            "-ar",
            str(SAMPLE_RATE),
            "-f",
            "f32le",
            "-v",
            "error",
            "pipe:1",
        ],
        capture_output=True,
        check=True,
    )

    samples = np.frombuffer(proc.stdout, dtype=np.float32).reshape((-1, CHANNELS))
    fade_samples = int(round(fade_dur * SAMPLE_RATE))
    expected_total = int(round(clip_dur * SAMPLE_RATE))
    if len(samples) < fade_samples * 2 + 100:
        raise RuntimeError(f"Audio too short ({len(samples)} samples) for {fade_dur}s crossfade.")
    if len(samples) > expected_total:
        samples = samples[:expected_total]

    # Output timeline matches video:
    # t_out in [0, clip_dur - 2*fade] -> original [fade, clip_dur - fade]
    # t_out in [clip_dur - 2*fade, clip_dur - fade] -> crossfade tail [clip_dur - fade, clip_dur] -> head [0, fade]
    body = samples[fade_samples:-fade_samples]
    tail = samples[-fade_samples:]
    head = samples[:fade_samples]

    t = np.linspace(0.0, np.pi, fade_samples, dtype=np.float32)[:, None]
    fade_out = 0.5 * (1.0 + np.cos(t))
    fade_in = 1.0 - fade_out
    seam = tail * fade_out + head * fade_in

    out_audio = np.concatenate([body, seam], axis=0)
    out_audio = np.clip(out_audio, -1.0, 1.0)
    pcm_i16 = (out_audio * 32767.0).astype(np.int16)

    import wave

    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(CHANNELS)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(pcm_i16.tobytes())

    return len(out_audio)


def extract_portrait_and_og(
    ffmpeg: str, cropped_mp4: Path, out_portrait: Path, out_og: Path, dur: float
) -> None:
    """Extract clearest neutral frame and build portrait-bust.webp (480x600) and og.jpg (1200x630)."""
    with tempfile.TemporaryDirectory() as tmp:
        frame_png = Path(tmp) / "frame.png"
        # Sample near the middle-end where expression is clear and upright
        pick_time = max(0.2, min(dur - 0.3, 1.4))
        subprocess.run(
            [
                ffmpeg,
                "-y",
                "-ss",
                f"{pick_time:.3f}",
                "-i",
                str(cropped_mp4),
                "-frames:v",
                "1",
                "-v",
                "error",
                str(frame_png),
            ],
            check=True,
        )

        img = Image.open(frame_png).convert("RGB")
        w, h = img.size  # 768 x 960
        arr = np.asarray(img)
        fg = np.any(arr < 242, axis=-1)
        ys, xs = np.where(fg)
        if len(xs) and len(ys):
            top = int(ys.min())
            bottom = int(ys.max())
            cx = int((xs.min() + xs.max()) // 2)
        else:
            top, bottom, cx = int(h * 0.08), int(h * 0.92), w // 2

        person_h = max(1, bottom - top)
        # Head-to-shirt bust crop: from slightly above head down ~48% of body height
        bust_top = max(0, top - int(person_h * 0.06))
        bust_h = int(person_h * 0.50)
        bust_w = int(round(bust_h * (480 / 600)))
        bust_left = max(0, min(w - bust_w, cx - bust_w // 2))
        bust_bottom = min(h, bust_top + bust_h)
        bust = img.crop((bust_left, bust_top, bust_left + bust_w, bust_bottom))
        bust = bust.resize((480, 600), Image.Resampling.LANCZOS)
        bust.save(out_portrait, format="WEBP", quality=92, method=6)

        # Build 1200x630 OG image on #f4f2ee warm off-white paper
        og = Image.new("RGB", (1200, 630), (244, 242, 238))
        # Place portrait cleanly on the right side
        card_portrait = bust.resize((384, 480), Image.Resampling.LANCZOS)
        og.paste(card_portrait, (736, 75))

        draw = ImageDraw.Draw(og)
        draw.rectangle([736, 75, 1120, 555], outline=(210, 207, 200), width=2)

        try:
            font_big = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 64)
            font_sub = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 30)
            font_mono = ImageFont.truetype("C:/Windows/Fonts/consola.ttf", 20)
        except OSError:
            font_big = ImageFont.load_default()
            font_sub = ImageFont.load_default()
            font_mono = ImageFont.load_default()

        draw.text((88, 170), "PORTFOLIO / 2026", fill=(119, 117, 111), font=font_mono)
        draw.text((88, 225), "Iswarya S.", fill=(13, 13, 13), font=font_big)
        draw.text((88, 315), "Full Stack Developer", fill=(58, 58, 58), font=font_sub)
        draw.text(
            (88, 372),
            "Python · Flask · Django · React JS",
            fill=(119, 117, 111),
            font=font_mono,
        )
        draw.text(
            (88, 465),
            "Tirunelveli, Tamil Nadu",
            fill=(119, 117, 111),
            font=font_mono,
        )
        og.save(out_og, format="JPEG", quality=92)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("input", nargs="?", default=str(DEFAULT_INPUT))
    parser.add_argument("--crop", help="Manual ffmpeg crop W:H:X:Y")
    parser.add_argument("--max-duration", type=float, default=10.0)
    parser.add_argument("--fade", type=float, default=0.5)
    args = parser.parse_args()

    src_path = Path(args.input).resolve()
    if not src_path.exists():
        raise FileNotFoundError(f"Input video not found: {src_path}")

    HERO_DIR.mkdir(parents=True, exist_ok=True)
    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)

    ffmpeg = get_ffmpeg_exe()
    src_w, src_h, fps, src_dur = probe_video(ffmpeg, src_path)
    clip_dur = min(src_dur, args.max_duration)
    fade_dur = args.fade
    if clip_dur <= fade_dur * 2.5:
        fade_dur = round(clip_dur * 0.08, 2)

    if args.crop:
        cw, ch, cx, cy = (int(v) for v in args.crop.split(":"))
    else:
        cw, ch, cx, cy = detect_person_crop(ffmpeg, src_path, src_w, src_h, clip_dur)

    loop_dur = clip_dur - fade_dur
    xfade_offset = clip_dur - 2.0 * fade_dur

    with tempfile.TemporaryDirectory() as tmp:
        tmp_dir = Path(tmp)
        prepped_mp4 = tmp_dir / "prepped.mp4"
        loop_video_mp4 = tmp_dir / "loop_video.mp4"
        seam_wav = tmp_dir / "seam.wav"

        # 1. Crop, scale to 768x960, and whiten off-white background
        vf = (
            f"crop={cw}:{ch}:{cx}:{cy},"
            f"scale={TARGET_W}:{TARGET_H}:flags=lanczos,"
            f"colorlevels=rimax=0.98:gimax=0.98:bimax=0.98,"
            f"setsar=1"
        )
        subprocess.run(
            [
                ffmpeg,
                "-y",
                "-i",
                str(src_path),
                "-t",
                f"{clip_dur:.6f}",
                "-vf",
                vf,
                "-an",
                "-c:v",
                "libx264",
                "-crf",
                "14",
                "-preset",
                "fast",
                "-pix_fmt",
                "yuv420p",
                "-v",
                "error",
                str(prepped_mp4),
            ],
            check=True,
        )

        # 2. Crossfade video picture [fade, clip_dur] with head [0, fade]
        filter_complex = (
            f"[0:v]trim=start={fade_dur:.6f}:end={clip_dur:.6f},setpts=PTS-STARTPTS[main];"
            f"[0:v]trim=start=0:end={fade_dur:.6f},setpts=PTS-STARTPTS[head];"
            f"[main][head]xfade=transition=fade:duration={fade_dur:.6f}:offset={xfade_offset:.6f},format=yuv420p[vout]"
        )
        subprocess.run(
            [
                ffmpeg,
                "-y",
                "-i",
                str(prepped_mp4),
                "-filter_complex",
                filter_complex,
                "-map",
                "[vout]",
                "-t",
                f"{loop_dur:.6f}",
                "-c:v",
                "libx264",
                "-crf",
                "16",
                "-preset",
                "fast",
                "-v",
                "error",
                str(loop_video_mp4),
            ],
            check=True,
        )

        # 3. Sample-accurate numpy audio crossfade
        n_samples = build_seamless_audio(ffmpeg, src_path, clip_dur, fade_dur, seam_wav)
        print(
            f"Seamless loop built: video={loop_dur:.3f}s, "
            f"audio={n_samples / SAMPLE_RATE:.3f}s ({n_samples} samples)"
        )

        # 4. Export hero.mp4 (H.264 + AAC 96k + faststart)
        out_mp4 = HERO_DIR / "hero.mp4"
        subprocess.run(
            [
                ffmpeg,
                "-y",
                "-i",
                str(loop_video_mp4),
                "-i",
                str(seam_wav),
                "-map",
                "0:v:0",
                "-map",
                "1:a:0",
                "-c:v",
                "libx264",
                "-pix_fmt",
                "yuv420p",
                "-crf",
                "24",
                "-preset",
                "slow",
                "-c:a",
                "aac",
                "-b:a",
                "96k",
                "-movflags",
                "+faststart",
                "-shortest",
                "-v",
                "error",
                str(out_mp4),
            ],
            check=True,
        )

        # 5. Export hero.webm (VP9 CRF 36 + Opus 80k)
        out_webm = HERO_DIR / "hero.webm"
        subprocess.run(
            [
                ffmpeg,
                "-y",
                "-i",
                str(loop_video_mp4),
                "-i",
                str(seam_wav),
                "-map",
                "0:v:0",
                "-map",
                "1:a:0",
                "-c:v",
                "libvpx-vp9",
                "-crf",
                "36",
                "-b:v",
                "0",
                "-row-mt",
                "1",
                "-c:a",
                "libopus",
                "-b:a",
                "80k",
                "-shortest",
                "-v",
                "error",
                str(out_webm),
            ],
            check=True,
        )

        # 6. Export portrait-bust.webp and og.jpg
        extract_portrait_and_og(
            ffmpeg,
            prepped_mp4,
            PUBLIC_DIR / "portrait-bust.webp",
            PUBLIC_DIR / "og.jpg",
            clip_dur,
        )

    print("Generated:")
    for p in [
        HERO_DIR / "hero.mp4",
        HERO_DIR / "hero.webm",
        PUBLIC_DIR / "portrait-bust.webp",
        PUBLIC_DIR / "og.jpg",
    ]:
        print(f" - {p} ({p.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
