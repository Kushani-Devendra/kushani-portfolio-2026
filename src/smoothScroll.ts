import { useEffect, useRef } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Eases wheel and link scrolling. Lenis turns itself off when the
// visitor prefers reduced motion, and touch scrolling stays native.
export function useSmoothScroll() {
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    // The browser's own smooth scrolling would fight with Lenis.
    root.style.scrollBehavior = "auto";
    lenis.current = new Lenis({ autoRaf: true, allowNestedScroll: true });
    return () => {
      lenis.current?.destroy();
      lenis.current = null;
      root.style.scrollBehavior = "";
    };
  }, []);

  // Starts and ends gently, and takes a little longer when the section is far away.
  return (target: HTMLElement, onDone?: () => void) => {
    const distance = Math.abs(target.getBoundingClientRect().top);
    lenis.current?.scrollTo(target, {
      duration: Math.min(0.7 + distance / 8000, 1.3),
      easing: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
      immediate: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      onComplete: onDone,
    });
  };
}
