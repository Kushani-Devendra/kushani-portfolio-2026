import React, { ReactNode, useState } from "react";
import { Choice } from "./SystemFigures";
import "./HussleFigures.css";

const INK = "#3A2F3F";

const mochi = (mood: string) => `/hussle/mochi-${mood}.svg`;

function Bun({ mood, x, y, size = 44 }: { mood: string; x: number; y: number; size?: number }) {
  return <image href={mochi(mood)} x={x} y={y} width={size} height={size} />;
}

function Scene({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 180 120" aria-hidden="true" className="hs-scene">
      <g stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="#fff">
        {children}
      </g>
    </svg>
  );
}

const Lines = ({ x, y, widths, gap = 9 }: { x: number; y: number; widths: number[]; gap?: number }) => (
  <>
    {widths.map((width, i) => (
      <path key={i} d={`M${x} ${y + i * gap}h${width}`} opacity={0.35} />
    ))}
  </>
);

const Words = ({ x, y, children }: { x: number; y: number; children: ReactNode }) => (
  <text x={x} y={y} fontSize={13} fontWeight={700} fill={INK} stroke="none">
    {children}
  </text>
);

// ─── Journey of a billing month ──────────────────────────────────────────────
const JOURNEY: { stage: string; before: string; need: string; art: ReactNode }[] = [
  {
    stage: "Start work",
    before: "I opened Slack and Figma and forgot to write down the time.",
    need: "Tracking that doesn't depend on my memory",
    art: (
      <>
        <rect x="18" y="20" width="106" height="70" rx="8" />
        <path d="M6 98h130" />
        <rect x="30" y="32" width="34" height="46" rx="4" fill="#FFD9C7" />
        <Lines x={74} y={44} widths={[26, 34, 22]} gap={13} />
        <circle cx="140" cy="30" r="20" />
        <path d="M140 18v12l8 5" fill="none" />
        <Bun mood="thinking" x={122} y={62} size={52} />
      </>
    ),
  },
  {
    stage: "Small jobs",
    before: "A few minutes on Slack or moving a meeting never got written down.",
    need: "Short jobs gathered up for me",
    art: (
      <>
        <path d="M16 16h56a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8H34l-12 10V48h-6a8 8 0 0 1-8-8V24a8 8 0 0 1 8-8z" />
        <Words x={24} y={37}>4 min</Words>
        <path
          d="M100 10h56a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8h-8v10l-12-10h-36a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8z"
          fill="#FFEFB0"
        />
        <Words x={110} y={31}>3 min</Words>
        <rect x="18" y="72" width="66" height="32" rx="8" strokeDasharray="5 6" />
        <Words x={32} y={93}>6 min</Words>
        <Bun mood="sleepy" x={108} y={58} size={56} />
      </>
    ),
  },
  {
    stage: "Month end",
    before: "I rebuilt the missing hours from notes and messages. It took over 5 hours.",
    need: "The record already there",
    art: (
      <>
        <rect x="14" y="18" width="104" height="88" rx="10" />
        <path d="M14 40h104M38 10v14M94 10v14" />
        {[0, 1, 2, 3].map((x) =>
          [0, 1, 2].map((y) => {
            const missing = (x + y) % 3 === 1;
            return (
              <rect
                key={`${x}${y}`}
                x={25 + x * 22}
                y={49 + y * 18}
                width="14"
                height="10"
                rx="3"
                strokeWidth="1.5"
                fill={missing ? "#fff" : "#CFE6FA"}
                strokeDasharray={missing ? "3 3" : undefined}
              />
            );
          })
        )}
        <Bun mood="worried" x={112} y={54} size={60} />
      </>
    ),
  },
  {
    stage: "Send it",
    before: "I typed the same hours into 4 or 5 different places.",
    need: "Log once, export the way each client wants",
    art: (
      <>
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${12 + i * 25} ${14 + i * 7}) rotate(${-6 + i * 4})`}>
            <rect width="54" height="68" rx="6" fill={i % 2 ? "#E3D9F7" : "#fff"} />
            <Lines x={10} y={16} widths={[32, 22, 32, 18]} gap={12} />
          </g>
        ))}
        <Bun mood="thinking" x={130} y={70} size={46} />
      </>
    ),
  },
  {
    stage: "Get paid",
    before: "No single place showed what was owed, or how late it was.",
    need: "Unbilled, awaiting and overdue in one view",
    art: (
      <>
        <rect x="14" y="36" width="96" height="62" rx="8" />
        <path d="m14 44 48 30 48-30" fill="none" />
        <circle cx="104" cy="34" r="22" fill="#CDEFD9" />
        <text x="104" y="42" fontSize="22" fontWeight="700" textAnchor="middle" fill={INK} stroke="none">
          $
        </text>
        <Bun mood="awake" x={122} y={58} size={52} />
      </>
    ),
  },
];

const Journey = () => (
  <ol className="hs-journey">
    {JOURNEY.map(({ stage, before, need, art }) => (
      <li key={stage}>
        <Scene>{art}</Scene>
        <div>
          <strong>{stage}</strong>
          <p>{before}</p>
        </div>
        <p>
          <span>What I needed</span>
          {need}
        </p>
      </li>
    ))}
  </ol>
);

// ─── Personas ────────────────────────────────────────────────────────────────
const PERSONAS: { name: string; who: string; mood: string; facts: [string, string][] }[] = [
  {
    name: "Evening Builder",
    who: "The freelancer",
    mood: "sleepy",
    facts: [
      ["Works", "Weekday evenings and weekends, after a full-time job"],
      ["Wants", "To be paid for all the work, and to spend evenings designing"],
      ["Struggles with", "Forgetting to track, and typing the same hours again and again"],
      ["In their words", "\u201cIf I miss a time log, I probably won't remember later.\u201d"],
    ],
  },
  {
    name: "Busy Founder",
    who: "The client",
    mood: "awake",
    facts: [
      ["Works", "Mostly in Slack, and plans calls at short notice"],
      ["Wants", "Hours in a spreadsheet and an invoice format they already use"],
      ["Struggles with", "Seeing why a task took as long as it did from a one-line summary"],
      ["Needs", "Clear totals and enough detail to approve them quickly"],
    ],
  },
];

const Personas = () => (
  <div className="hs-personas">
    {PERSONAS.map(({ name, who, mood, facts }) => (
      <div key={name}>
        <header>
          <img src={mochi(mood)} alt="" />
          <div>
            <strong>{name}</strong>
            <span>{who}</span>
          </div>
        </header>
        <dl>
          {facts.map(([label, text]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    ))}
  </div>
);

// ─── Site map ────────────────────────────────────────────────────────────────
const MAP: [string, string[]][] = [
  ["Today", ["Timer", "Time entries", "Suggestions to confirm", "Week view"]],
  ["Money", ["What I'm owed", "Timesheets", "Payments", "Fixed-price quotes"]],
  ["Insights", ["Week", "Reports", "Goal and rate"]],
  ["Clients", ["Clients", "Projects", "Personal work"]],
];

const SiteMap = () => (
  <div className="hs-map">
    <strong>Hussle</strong>
    <ul>
      {MAP.map(([name, pages]) => (
        <li key={name}>
          <strong>{name}</strong>
          <ul>
            {pages.map((page) => (
              <li key={page}>{page}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </div>
);

// ─── Client radar flow ───────────────────────────────────────────────────────
const FLOW: [string, string][] = [
  ["Saturday, 2:10 pm", "A client messages me on Slack"],
  ["Hussle checks", "It knows this client, so it records quietly. Anything else is ignored"],
  ["A few minutes later", "It asks if I want to start the timer"],
  ["I say yes", "The timer runs from 2:10 pm, so nothing is lost"],
];

const Flow = () => (
  <ol className="hs-flow">
    {FLOW.map(([when, what]) => (
      <li key={when}>
        <strong>{when}</strong>
        <span>{what}</span>
      </li>
    ))}
  </ol>
);

// ─── Today, from wireframe to final ──────────────────────────────────────────
const TODAY: Record<string, { file: string; alt: string }> = {
  Wireframe: {
    file: "today-wireframe",
    alt: "Grey wireframe of the Today page, titled Tonight, with the client and category under each task",
  },
  Light: {
    file: "today",
    alt: "Final Today page with a date header, one line per task, a suggested entry, and cards for small jobs and an unknown file",
  },
  Dark: { file: "today-dark", alt: "The same Today page in the dark theme" },
};

function Today() {
  const [version, setVersion] = useState("Light");
  const { file, alt } = TODAY[version];
  return (
    <div className="sf-panel sf-card">
      <div className="sf-controls">
        <Choice label="Today page" options={Object.keys(TODAY)} value={version} onChange={setVersion} />
      </div>
      <img className="sf-screen" src={`/hussle/${file}.jpg`} alt={alt} />
    </div>
  );
}

export const HUSSLE_FIGURES = {
  "hussle-journey": Journey,
  "hussle-personas": Personas,
  "hussle-map": SiteMap,
  "hussle-flow": Flow,
  "hussle-today": Today,
};
