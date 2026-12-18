"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import { prefersReducedMotion } from "./hooks";

interface ScrollContextValue {
  lenis: Lenis | null;
  scrollToTarget: (target: string | HTMLElement | number) => void;
  setLocked: (locked: boolean) => void;
}

const ScrollContext = createContext<ScrollContextValue>({
  lenis: null,
  scrollToTarget: () => {},
  setLocked: () => {},
});

export function useScrollContext() {
  return useContext(ScrollContext);
}

export function ScrollProvider({ children }: { children: React.ReactNode }) {
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setLenisInstance(null);
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;
    setLenisInstance(lenis);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      setLenisInstance(null);
    };
  }, []);

  const scrollToTarget = useCallback((target: string | HTMLElement | number) => {
    const reduced = prefersReducedMotion();
    const lenis = lenisRef.current;

    if (typeof target === "number") {
      if (lenis && !reduced) {
        lenis.scrollTo(target);
      } else {
        window.scrollTo({ top: target, behavior: reduced ? "auto" : "smooth" });
      }
      return;
    }

    const el =
      typeof target === "string"
        ? document.querySelector<HTMLElement>(
            target.startsWith("#") ? target : `#${target}`
          )
        : target;

    if (!el) return;

    if (lenis && !reduced) {
      lenis.scrollTo(el, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }
  }, []);

  const setLocked = useCallback((locked: boolean) => {
    const lenis = lenisRef.current;
    if (locked) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      lenis?.start();
    }
  }, []);

  return (
    <ScrollContext.Provider
      value={{ lenis: lenisInstance, scrollToTarget, setLocked }}
    >
      {children}
    </ScrollContext.Provider>
  );
}
