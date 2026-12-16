import React, { ReactNode, useState } from "react";
import { Choice } from "./SystemFigures";
import "./MelonBoxFigures.css";

// Line drawings, with red kept for recording and for trouble.
const RED = "#E5372B";
const INK = "#3A3835";

function Scene({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 200 124" aria-hidden="true" className="mb-scene">
      <g fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
    </svg>
  );
}

const Rec = ({ x, y, r = 5 }: { x: number; y: number; r?: number }) => (
  <circle cx={x} cy={y} r={r} fill={RED} stroke="none" />
);

const Label = ({ x, y, children, size = 12 }: { x: number; y: number; children: ReactNode; size?: number }) => (
  <text x={x} y={y} fontSize={size} fontWeight={700} fill={INK} stroke="none" textAnchor="middle">
    {children}
  </text>
);

const Laptop = () => (
  <>
    <rect x="42" y="18" width="116" height="74" rx="7" />
    <path d="M26 102h148" />
  </>
);

const Crack = ({ x, y }: { x: number; y: number }) => (
  <path d={`M${x} ${y}l-9 14 12 5-10 17`} stroke={RED} strokeWidth="3" />
);

// ─── Recording one class ─────────────────────────────────────────────────────
const JOURNEY: { name: string; text: string; need: string; art: ReactNode }[] = [
  {
    name: "Get ready",
    text: "I opened two recorders. Some days Game Bar wouldn't open, and I couldn't lower the quality in the other one.",
    need: "One recorder, with control over file size",
    art: (
      <>
        <rect x="26" y="24" width="84" height="60" rx="7" />
        <rect x="88" y="44" width="84" height="60" rx="7" fill="#fff" />
        <Rec x={40} y={37} />
        <Rec x={102} y={57} />
        <path d="M104 84h52" />
        <circle cx="148" cy="84" r="6" fill={INK} />
        <path d="m52 52 20 20M72 52 52 72" stroke={RED} strokeWidth="3" />
      </>
    ),
  },
  {
    name: "Record",
    text: "One of them showed no time and no file size. After an hour and a half, one was likely to crash.",
    need: "To see it's running, and keep what it has",
    art: (
      <>
        <Laptop />
        <Label x={100} y={52} size={22}>?:??</Label>
        <path d="M62 72h76" opacity="0.4" strokeDasharray="4 7" />
        <Crack x={146} y={22} />
      </>
    ),
  },
  {
    name: "Stop",
    text: "I pressed Escape and waited half an hour or more for a long video to be processed.",
    need: "A video that's ready straight away",
    art: (
      <>
        <rect x="26" y="38" width="46" height="42" rx="9" />
        <Label x={49} y={64} size={14}>Esc</Label>
        <path d="M118 22h46M118 102h46M124 22c0 24 16 28 16 40s-16 16-16 40M158 22c0 24-16 28-16 40s16 16 16 40" />
        <path d="M130 96c2-10 8-14 11-14s9 4 11 14z" fill={RED} stroke="none" />
        <path d="M84 59h18m-6-6 6 6-6 6" opacity="0.6" />
      </>
    ),
  },
  {
    name: "Watch it later",
    text: "The files weren't MP4 and were filling up my drive. After a crash I had pieces of a class to merge.",
    need: "Smaller MP4 files, and a way to join them",
    art: (
      <>
        <rect x="22" y="40" width="44" height="44" rx="5" />
        <rect x="78" y="32" width="44" height="44" rx="5" transform="rotate(7 100 54)" />
        <rect x="134" y="42" width="44" height="44" rx="5" transform="rotate(-6 156 64)" />
        <path d="m38 54 14 8-14 8zM94 46l14 8-14 8zM150 56l14 8-14 8z" fill={INK} />
        <path d="M66 104h68" stroke={RED} strokeDasharray="3 8" />
      </>
    ),
  },
];

const Journey = () => (
  <ol className="mb-journey">
    {JOURNEY.map(({ name, text, need, art }) => (
      <li key={name}>
        <Scene>{art}</Scene>
        <strong>{name}</strong>
        <p>{text}</p>
        <p className="mb-need">
          <span>What I needed</span>
          {need}
        </p>
      </li>
    ))}
  </ol>
);

// ─── Floating bar ────────────────────────────────────────────────────────────
const BAR_STATES: Record<string, { file: string; width: number; alt: string }> = {
  Ready: {
    file: "bar-ready",
    width: 314,
    alt: "Floating bar with a Record button and an open menu for choosing the microphone",
  },
  Recording: {
    file: "bar-recording",
    width: 244,
    alt: "Floating bar while recording, with the sound level, the time, and stop and pause buttons",
  },
  "Out of the way": {
    file: "bar-faded",
    width: 159,
    alt: "Smaller, faded floating bar with only the time and the stop button",
  },
};

function FloatingBar() {
  const [state, setState] = useState("Recording");
  const { file, width, alt } = BAR_STATES[state];
  return (
    <div className="sf-panel sf-card">
      <div className="sf-controls">
        <Choice label="Floating bar" options={Object.keys(BAR_STATES)} value={state} onChange={setState} />
      </div>
      <div className="sf-desktop">
        <img src={`/melon-box/${file}.png`} alt={alt} style={{ width }} />
      </div>
    </div>
  );
}

export const MELON_BOX_FIGURES = {
  "melon-journey": Journey,
  "melon-bar": FloatingBar,
};
