import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { PLAYGROUND_PROJECTS, Project } from "./data";
import { useOnScreen } from "./useOnScreen";

const COUNT = PLAYGROUND_PROJECTS.length;
/** How long a project rests before its clip starts. */
const REST = 1000;
/** How many seconds of the clip play before the next project slides in. */
const PLAY = 7;

const reducedMotion = () =>
  !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Slide({
  project,
  place,
  position,
  running,
  onEnd,
  onPick,
}: {
  project: Project;
  /** 0 is the middle, below it is the left side and above it the right side. */
  place: number;
  /** Where the slide sits on the strip. It never changes. */
  position: number;
  running: boolean;
  onEnd: () => void;
  onPick: () => void;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const active = place === 0;
  const end = useRef(onEnd);
  end.current = onEnd;

  // The clip carries on from where it stopped when it is paused halfway.
  useEffect(() => {
    const clip = video.current;
    if (!clip || !active || !running) return;
    if (clip.currentTime >= PLAY) clip.currentTime = 0;
    let stopped = false;
    let skip: number | undefined;
    const play = window.setTimeout(
      () =>
        clip.play().catch(() => {
          // A clip that can't play shouldn't hold up the others.
          if (!stopped) skip = window.setTimeout(() => end.current(), 6000);
        }),
      clip.currentTime > 0 ? 0 : REST,
    );
    return () => {
      stopped = true;
      window.clearTimeout(play);
      window.clearTimeout(skip);
      clip.pause();
    };
  }, [active, running]);

  return (
    <li
      className="play-slide"
      style={{ "--position": position } as React.CSSProperties}
      aria-hidden={!active}
      onClick={active ? undefined : onPick}
    >
      <Link
        to={`/work/${project.id}`}
        tabIndex={active ? 0 : -1}
        onClick={(event) => !active && event.preventDefault()}
      >
        <div className="play-media">
          <img src={project.thumbImage} alt="" width={1680} height={1110} loading="lazy" />
          <video
            ref={video}
            src={project.thumbVideo}
            muted
            playsInline
            preload="none"
            aria-hidden="true"
            onPlaying={() => setStarted(true)}
            onTimeUpdate={(event) => {
              if (active && running && event.currentTarget.currentTime >= PLAY) onEnd();
            }}
            onEnded={onEnd}
            style={{ opacity: started ? 1 : 0 }}
          />
        </div>
        <h3>{project.title}</h3>
        <p>{project.brief}</p>
      </Link>
    </li>
  );
}

// One project at a time. It slides in, rests, plays part of its clip, and the next one
// follows. It only runs while it is on screen, and never with reduced motion.
export function Playground() {
  const section = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const visible = useOnScreen(section, { rootMargin: "-35% 0px -35% 0px" });
  const [paused, setPaused] = useState(reducedMotion);

  const current = ((step % COUNT) + COUNT) % COUNT;

  return (
    <section id="playground" className="play" ref={section} aria-label="Playground">
      <div className="home-wide play-head">
        <div className="home-heading">
          <h2>Playground</h2>
          <p>Side projects I build for fun, or because I need them myself.</p>
        </div>
        <div className="play-controls">
          <button type="button" aria-label="Previous project" onClick={() => setStep(step - 1)}>
            <Icon d="M13 8H3M7 4L3 8l4 4" />
          </button>
          <button
            type="button"
            aria-label={paused ? "Play the slides" : "Pause the slides"}
            onClick={() => setPaused(!paused)}
          >
            <Icon d={paused ? "M5 3l8 5-8 5z" : "M5.5 3.5v9M10.5 3.5v9"} />
          </button>
          <button type="button" aria-label="Next project" onClick={() => setStep(step + 1)}>
            <Icon d="M3 8h10M9 4l4 4-4 4" />
          </button>
        </div>
      </div>
      <p className="home-hidden" aria-live={paused ? "polite" : "off"}>
        {`${PLAYGROUND_PROJECTS[current].title}, ${current + 1} of ${COUNT}`}
      </p>
      {/* The strip moves and the slides stay where they are on it. Two slides are kept
          ready on each side, so nothing appears or disappears on screen. */}
      <ul className="play-track" style={{ "--step": step } as React.CSSProperties}>
        {[-2, -1, 0, 1, 2].map((place) => {
          const position = step + place;
          return (
            <Slide
              key={position}
              project={PLAYGROUND_PROJECTS[((position % COUNT) + COUNT) % COUNT]}
              place={place}
              position={position}
              running={visible && !paused}
              onEnd={() => setStep((value) => value + 1)}
              onPick={() => setStep(position)}
            />
          );
        })}
      </ul>
    </section>
  );
}
