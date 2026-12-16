import React, { useEffect, useRef, useState } from "react";

// A silent clip that fades in over a thumbnail while `playing` is true. The
// file isn't downloaded until it first plays, and it never plays for visitors
// who prefer reduced motion.
export function ClipVideo({ src, playing }: { src: string; playing: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const video = ref.current;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!video || !playing || reduced) return;
    video.currentTime = 0;
    // play() rejects when the thumbnail leaves the screen before the clip has loaded.
    video.play().catch(() => {});
    return () => {
      video.pause();
      setVisible(false);
    };
  }, [playing]);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      onPlaying={() => setVisible(true)}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "top center",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.35s ease-out",
        pointerEvents: "none",
      }}
    />
  );
}
