import { RefObject, useEffect, useState } from "react";

/** True while the element is on screen, as measured by the observer options. */
export function useOnScreen(ref: RefObject<Element | null>, options: IntersectionObserverInit) {
  const [onScreen, setOnScreen] = useState(false);
  const { rootMargin, threshold } = options;
  useEffect(() => {
    if (!ref.current || !("IntersectionObserver" in window)) return;
    // Browsers also report elements that only touch the edge of the area.
    const share = typeof threshold === "number" ? threshold : 0;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        setOnScreen(entry.isIntersecting && entry.intersectionRatio >= share);
      },
      { rootMargin, threshold },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, rootMargin, threshold]);
  return onScreen;
}
