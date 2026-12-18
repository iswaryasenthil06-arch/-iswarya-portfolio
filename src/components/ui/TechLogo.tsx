import React from "react";

interface BrandEntry {
  src: string;
  glow: string;
  alt: string;
}

export const BRAND: Record<string, BrandEntry> = {
  Python: {
    src: "/logos/python.svg",
    glow: "rgba(55, 118, 171, 0.16)",
    alt: "Python logo",
  },
  JavaScript: {
    src: "/logos/javascript.svg",
    glow: "rgba(247, 223, 30, 0.22)",
    alt: "JavaScript logo",
  },
  HTML: {
    src: "/logos/html.svg",
    glow: "rgba(227, 79, 38, 0.16)",
    alt: "HTML5 logo",
  },
  CSS: {
    src: "/logos/css.svg",
    glow: "rgba(21, 114, 182, 0.16)",
    alt: "CSS3 logo",
  },
  Bootstrap: {
    src: "/logos/bootstrap.svg",
    glow: "rgba(121, 82, 179, 0.16)",
    alt: "Bootstrap logo",
  },
  "React JS": {
    src: "/logos/react.svg",
    glow: "rgba(97, 218, 251, 0.22)",
    alt: "React JS logo",
  },
  Flask: {
    src: "/logos/flask.svg",
    glow: "rgba(13, 13, 13, 0.08)",
    alt: "Flask logo",
  },
  Django: {
    src: "/logos/django.svg",
    glow: "rgba(9, 46, 32, 0.16)",
    alt: "Django logo",
  },
  MongoDB: {
    src: "/logos/mongodb.svg",
    glow: "rgba(71, 162, 72, 0.18)",
    alt: "MongoDB logo",
  },
  GitHub: {
    src: "/logos/github.svg",
    glow: "rgba(13, 13, 13, 0.08)",
    alt: "GitHub logo",
  },
  Netlify: {
    src: "/logos/netlify.svg",
    glow: "rgba(0, 199, 183, 0.18)",
    alt: "Netlify logo",
  },
  Render: {
    src: "/logos/render.svg",
    glow: "rgba(70, 227, 183, 0.2)",
    alt: "Render logo",
  },
  "Google Gemini API": {
    src: "/logos/gemini.svg",
    glow: "rgba(142, 117, 178, 0.2)",
    alt: "Google Gemini API logo",
  },
};

export const CONCEPT: Record<string, React.ReactNode> = {
  "REST API Development": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="24" r="4.5" />
      <circle cx="37" cy="13" r="4.5" />
      <circle cx="37" cy="35" r="4.5" />
      <path d="M15.2 22.1 32.8 14.9M15.2 25.9 32.8 33.1" />
      <path d="M23 19l2-1m-2 11l2 1" />
    </svg>
  ),
  SQL: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="24" cy="12" rx="14" ry="5" />
      <path d="M10 12v24c0 2.76 6.27 5 14 5s14-2.24 14-5V12" />
      <path d="M10 20c0 2.76 6.27 5 14 5s14-2.24 14-5" />
      <path d="M10 28c0 2.76 6.27 5 14 5s14-2.24 14-5" />
    </svg>
  ),
  PyMuPDF: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 8h15l9 9v23a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2Z" />
      <path d="M28 8v9h9" />
      <path d="M17 24h14M17 30h14M17 36h9" />
    </svg>
  ),
  "MS Excel": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="8" y="10" width="32" height="28" rx="3" />
      <path d="M8 18h32M8 26h32M8 34h32M19 10v28M30 10v28" />
    </svg>
  ),
  "Generative AI": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 7c1.6 7.5 4.5 10.4 12 12-7.5 1.6-10.4 4.5-12 12-1.6-7.5-4.5-10.4-12-12 7.5-1.6 10.4-4.5 12-12Z" />
      <path d="M36 30c.8 3.6 2.2 5 5.8 5.8-3.6.8-5 2.2-5.8 5.8-.8-3.6-2.2-5-5.8-5.8 3.6-.8 5-2.2 5.8-5.8Z" />
      <circle cx="13" cy="36" r="2.2" />
    </svg>
  ),
  NLP: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 12h30a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H21l-8 6v-6H9a3 3 0 0 1-3-3V15a3 3 0 0 1 3-3Z" />
      <path d="M15 23h4l2-5 3 10 3-8 2 3h4" />
    </svg>
  ),
  NLTK: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="24" cy="11" r="3.5" />
      <circle cx="13" cy="25" r="3.5" />
      <circle cx="35" cy="25" r="3.5" />
      <circle cx="9" cy="38" r="3" />
      <circle cx="18" cy="38" r="3" />
      <circle cx="35" cy="38" r="3" />
      <path d="M21.8 13.8 15.2 22.2M26.2 13.8 32.8 22.2M12 28.4 9.8 35.1M14.3 28.2 17 35.1M35 28.5V35" />
    </svg>
  ),
  CountVectorizer: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 10H8v28h3M37 10h3v28h-3" />
      <path d="M16 32V24M22 32V16M28 32V21M34 32V13" />
    </svg>
  ),
};

export function isBrand(name: string): boolean {
  return Object.prototype.hasOwnProperty.call(BRAND, name);
}

export function getBrandGlow(name: string): string {
  return BRAND[name]?.glow ?? "rgba(13, 13, 13, 0.06)";
}

interface TechLogoProps {
  name: string;
  size?: number;
  className?: string;
}

export function TechLogo({ name, size = 24, className = "" }: TechLogoProps) {
  const brand = BRAND[name];
  if (brand) {
    return (
      <img
        src={brand.src}
        alt={brand.alt}
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
        className={`inline-block shrink-0 object-contain ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  const conceptIcon = CONCEPT[name] ?? (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="10" y="10" width="28" height="28" rx="6" />
      <circle cx="24" cy="24" r="5" />
    </svg>
  );

  return (
    <span
      role="img"
      aria-label={`${name} icon`}
      className={`inline-flex shrink-0 items-center justify-center text-[var(--ink)] ${className}`}
      style={{ width: size, height: size }}
    >
      {conceptIcon}
    </span>
  );
}
