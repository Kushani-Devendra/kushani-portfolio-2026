import React, { useEffect, useState } from "react";
import "./SystemFigures.css";

export function Choice({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="sf-choice" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

// The main sections of the Figma file, in the same order.
const FILE_SECTIONS: { name: string; image: string; alt: string }[] = [
  {
    name: "Style guide",
    image: "style-guide",
    alt: "Colors page on the Figma canvas with its header and the brand and gray ramps",
  },
  {
    name: "Component library",
    image: "components",
    alt: "Button pages on the Figma canvas: header, overview with variants, and guidelines",
  },
  {
    name: "Pattern library",
    image: "patterns",
    alt: "Patterns page on the Figma canvas with an overview table and the empty state pattern",
  },
  {
    name: "Product examples",
    image: "examples",
    alt: "Home dashboard on the Figma canvas",
  },
  {
    name: "Governance",
    image: "governance",
    alt: "Team and contribution page on the Figma canvas with the six step contribution process",
  },
];

function FilePages() {
  const [open, setOpen] = useState("Style guide");
  const { image, alt } = FILE_SECTIONS.find(({ name }) => name === open)!;
  return (
    <div className="sf-panel sf-file">
      <img src={`/upscale/canvas-${image}.png`} alt={alt} />
      <div className="sf-pages">
        <h3>Pages</h3>
        {FILE_SECTIONS.map(({ name }) => (
          <button key={name} type="button" aria-pressed={name === open} onClick={() => setOpen(name)}>
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

// Pages exported from the Figma file.
const TOKEN_VIEWS: Record<string, { file: string; alt: string }> = {
  Primitives: { file: "primitives", alt: "Colors page with the brand and gray ramps, hex values and contrast ratios" },
  Semantic: { file: "semantic", alt: "Color variables page with text tokens and their light and dark values" },
  Spacing: { file: "spacing", alt: "Spacing page with the scale from 0 to 192 pixels" },
  Radius: { file: "radius", alt: "Radius page with corner tokens from none to full and where each is used" },
  Typography: { file: "typography", alt: "Typography page with the Hanken Grotesk typeface and the type scale" },
};

function Tokens() {
  const [tab, setTab] = useState("Primitives");
  const { file, alt } = TOKEN_VIEWS[tab];
  return (
    <div className="sf-panel sf-card">
      <div className="sf-controls">
        <Choice label="Token type" options={Object.keys(TOKEN_VIEWS)} value={tab} onChange={setTab} />
      </div>
      <div className="sf-shot" role="group" aria-label={tab} tabIndex={0}>
        <img src={`/upscale/page-${file}.png`} alt={alt} />
      </div>
    </div>
  );
}

// Positions are x, y, width, height on the 480 x 479 accounts card.
// The tokens are the ones bound to each layer in the Figma file.
type Box = [x: number, y: number, width: number, height: number, radius?: number];

interface Pin {
  side: "left" | "right";
  /** Vertical centre of the pill, in card units. */
  y: number;
  token: string;
  value?: number | string;
  swatch?: string;
  /** Gaps between layers are pink; everything else is blue. */
  gap?: boolean;
  /** One line is drawn to each point. */
  to: [x: number, y: number][];
  /** Distance from the card to the vertical part of the line. */
  bus?: number;
}

const ROWS = [161, 223, 285, 347];
const NAMES = ROWS.map((y): Box => [85, y + 8, 123, 24]);
const DETAILS = ROWS.map((y): Box => [85, y + 32, y === 285 ? 127 : y === 347 ? 83 : 50, 18]);
const AMOUNTS = ROWS.map((y): Box => [y === 161 || y === 285 ? 353 : 366, y + 17, y === 161 || y === 285 ? 80 : 67, 24]);

const LAYERS: Record<string, { blue: Box[]; pink: Box[]; outline: Box[]; pins: Pin[] }> = {
  "Spacing and radius": {
    blue: [
      [0, 0, 480, 25],
      [0, 25, 25, 437],
      [455, 25, 25, 437],
      [0, 462, 480, 17],
    ],
    pink: [
      [25, 53, 430, 2],
      [25, 75, 430, 16],
      [25, 145, 430, 16],
      [25, 405, 430, 16],
      ...ROWS.slice(1).map((y): Box => [25, y - 4, 430, 4]),
      ...ROWS.map((y): Box => [73, y + 8, 12, 42]),
    ],
    outline: [
      [0, 0, 480, 479, 16],
      [25, 91, 430, 54, 12],
      [25, 161, 430, 58, 8],
      [25, 434, 152, 28, 14],
    ],
    pins: [
      { side: "left", y: 14, token: "radius-xl", value: 16, to: [[0, 14]] },
      { side: "left", y: 64, token: "spacing-xxs", value: 2, gap: true, to: [[25, 54]] },
      { side: "left", y: 118, token: "spacing-2xl", value: 24, to: [[0, 118]] },
      { side: "left", y: 283, token: "spacing-md", value: 12, gap: true, to: ROWS.map((y) => [73, y + 29]) },
      { side: "left", y: 448, token: "radius-full", to: [[25, 448]] },
      { side: "right", y: 108, token: "radius-lg", value: 12, to: [[455, 118]], bus: 22 },
      { side: "right", y: 153, token: "spacing-lg", value: 16, gap: true, to: [[455, 83], [455, 153], [455, 413]], bus: 14 },
      { side: "right", y: 198, token: "radius-md", value: 8, to: [[455, 190]], bus: 22 },
      { side: "right", y: 283, token: "spacing-xs", value: 4, gap: true, to: ROWS.slice(1).map((y) => [455, y - 2]), bus: 6 },
      { side: "right", y: 470, token: "spacing-lg", value: 16, to: [[480, 470]] },
    ],
  },
  Colour: {
    blue: [],
    pink: [],
    outline: [
      [0, 0, 480, 479, 16],
      [25, 25, 75, 28],
      [25, 55, 110, 20],
      [25, 91, 430, 54, 12],
      [25, 161, 430, 58, 8],
      [383, 40, 72, 20, 4],
      [25, 434, 152, 28, 14],
    ],
    pins: [
      { side: "left", y: 24, token: "text-primary", swatch: "#1e1e2a", to: [[25, 39]] },
      { side: "left", y: 65, token: "text-tertiary", swatch: "#5a5a66", to: [[25, 65]] },
      { side: "left", y: 118, token: "bg-secondary", swatch: "#fbfcfd", to: [[25, 118]] },
      { side: "left", y: 190, token: "bg-primary_hover", swatch: "#f7f8fa", to: [[25, 190]] },
      { side: "left", y: 448, token: "button-tertiary-bg", swatch: "#f0f1f4", to: [[25, 448]] },
      { side: "right", y: 50, token: "text-link", swatch: "#5266eb", to: [[455, 50]] },
      { side: "right", y: 252, token: "bg-primary", swatch: "#ffffff", to: [[467, 252]] },
      { side: "right", y: 345, token: "border-secondary", swatch: "#e6e7eb", to: [[480, 345]] },
    ],
  },
  Typography: {
    blue: [
      [25, 25, 75, 28],
      [25, 55, 110, 20],
      [41, 108, 149, 20],
      [324, 103, 99, 30],
      [57, 438, 108, 20],
      ...NAMES,
      ...AMOUNTS,
    ],
    pink: DETAILS,
    outline: [],
    pins: [
      { side: "left", y: 24, token: "Text lg Regular", value: 18, to: [[25, 39]] },
      { side: "left", y: 65, token: "Text sm Regular", value: 14, to: [[25, 65]] },
      { side: "left", y: 118, token: "Text sm Medium", value: 14, to: [[41, 118]] },
      { side: "left", y: 243, token: "Text md Regular", value: 16, to: NAMES.map(([x, y]) => [x, y + 12]), bus: 6 },
      { side: "left", y: 326, token: "Text xs Regular", value: 12, gap: true, to: DETAILS.map(([x, y]) => [x, y + 9]), bus: 14 },
      { side: "right", y: 118, token: "Text xl Regular", value: 20, to: [[423, 118]] },
      { side: "right", y: 252, token: "Text md Medium", value: 16, to: AMOUNTS.map(([, y]) => [433, y + 12]) },
      { side: "right", y: 448, token: "Text sm Medium", value: 14, to: [[165, 448]] },
    ],
  },
};

// The card is drawn at 0.68 so the pills fit on both sides of it.
const SCALE = 0.68;
const STAGE = { width: 654, height: 440, cardX: 164, cardY: 70 };
const CARD_WIDTH = 480 * SCALE;
const CARD_HEIGHT = 479 * SCALE;
const PILL_GAP = 34;

const toX = (x: number) => STAGE.cardX + x * SCALE;
const toY = (y: number) => STAGE.cardY + y * SCALE;

function Boxes({ boxes, className }: { boxes: Box[]; className: string }) {
  return (
    <>
      {boxes.map(([x, y, width, height, radius = 0], i) => (
        <rect
          key={i}
          className={className}
          x={toX(x)}
          y={toY(y)}
          width={width * SCALE}
          height={height * SCALE}
          rx={radius * SCALE}
        />
      ))}
    </>
  );
}

function Line({ pin }: { pin: Pin }) {
  const left = pin.side === "left";
  const edge = left ? STAGE.cardX : STAGE.cardX + CARD_WIDTH;
  const out = left ? -1 : 1;
  const start = edge + out * PILL_GAP;
  const bus = edge + out * (pin.bus ?? 10);
  const ys = [pin.y, ...pin.to.map(([, y]) => y)].map(toY);
  return (
    <g className={pin.gap ? "sf-pink" : "sf-blue"}>
      <path d={`M${start} ${toY(pin.y)}H${bus}M${bus} ${Math.min(...ys)}V${Math.max(...ys)}`} />
      {pin.to.map(([x, y]) => (
        <React.Fragment key={`${x}-${y}`}>
          <path d={`M${bus} ${toY(y)}H${toX(x)}`} />
          <circle cx={toX(x)} cy={toY(y)} r="2.5" />
        </React.Fragment>
      ))}
    </g>
  );
}

function Applied() {
  const [name, setName] = useState("Spacing and radius");
  const [shown, setShown] = useState(true);
  const layer = LAYERS[name];
  const right = STAGE.cardX + CARD_WIDTH;
  const bottom = STAGE.cardY + CARD_HEIGHT;
  return (
    <div className="sf-panel sf-card">
      <div className="sf-controls">
        <Choice label="Tokens to show" options={Object.keys(LAYERS)} value={name} onChange={setName} />
        <button type="button" onClick={() => setShown(!shown)}>
          {shown ? "Hide annotations" : "Show annotations"}
        </button>
      </div>
      <div className="sf-stage-wrap" tabIndex={0} role="region" aria-label={`${name} tokens on the accounts card`}>
        <div className="sf-stage" style={{ width: STAGE.width, height: STAGE.height }}>
          <img
            src="/upscale/inspect-card.png"
            alt="Accounts card with a total and four accounts"
            style={{ left: STAGE.cardX, top: STAGE.cardY, width: CARD_WIDTH, height: CARD_HEIGHT }}
          />
          {shown && (
            <div key={name} className="sf-notes">
              <svg width={STAGE.width} height={STAGE.height} aria-hidden="true">
                <clipPath id="sf-card">
                  <Boxes boxes={[[0, 0, 480, 479, 16]]} className="" />
                </clipPath>
                <g clipPath="url(#sf-card)">
                  <Boxes boxes={layer.blue} className="sf-fill-blue" />
                  <Boxes boxes={layer.pink} className="sf-fill-pink" />
                </g>
                <Boxes boxes={layer.outline} className="sf-outline" />
                <path
                  className="sf-ruler"
                  d={`M${STAGE.cardX} 41H${right}M${STAGE.cardX + 0.5} 36v10M${right - 0.5} 36v10M${
                    STAGE.cardX - 22
                  } ${STAGE.cardY}V${bottom}M${STAGE.cardX - 27} ${STAGE.cardY + 0.5}h10M${STAGE.cardX - 27} ${bottom - 0.5}h10`}
                />
                {layer.pins.map((pin) => (
                  <Line key={`${pin.token}-${pin.y}`} pin={pin} />
                ))}
              </svg>
              <span className="sf-size" style={{ left: STAGE.cardX + CARD_WIDTH / 2, top: 41 }}>
                480
              </span>
              <span className="sf-size" style={{ left: STAGE.cardX - 22, top: toY(392) }}>
                479
              </span>
              {layer.pins.map(({ side, y, token, value, swatch, gap }) => (
                <span
                  key={`${token}-${y}`}
                  className={`sf-pill${gap ? " sf-pill-pink" : ""}`}
                  style={{
                    top: toY(y),
                    ...(side === "left"
                      ? { right: STAGE.width - STAGE.cardX + PILL_GAP }
                      : { left: right + PILL_GAP }),
                  }}
                >
                  {token}
                  {value !== undefined && <b>{value}</b>}
                  {swatch && <i style={{ background: swatch }} />}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const DOC_PAGES = ["Overview", "Guidelines", "Accessibility"];

function DocPages() {
  const [page, setPage] = useState("Overview");
  return (
    <div className="sf-panel sf-card">
      <div className="sf-controls">
        <Choice
          label="Button documentation"
          options={DOC_PAGES}
          value={page}
          onChange={setPage}
        />
      </div>
      <div
        key={page}
        className="sf-scroll"
        tabIndex={0}
        role="region"
        aria-label={`Button documentation, ${page}`}
      >
        <img src={`/upscale/docs-${page.toLowerCase()}.png`} alt={`Button documentation, ${page} page`} />
      </div>
    </div>
  );
}

const RECORDS: Record<string, { file: string; alt: string }> = {
  Changelog: {
    file: "changelog",
    alt: "Changelog page with version 1.4 and a table of what was added",
  },
  Contribution: {
    file: "contribution",
    alt: "Team and contribution page with a six step process from proposal to release",
  },
  Versioning: {
    file: "versioning",
    alt: "Versioning table explaining major, minor and patch changes with examples",
  },
};

function Governance() {
  const [tab, setTab] = useState("Changelog");
  const { file, alt } = RECORDS[tab];
  return (
    <div className="sf-panel sf-card">
      <div className="sf-controls">
        <Choice label="Record to show" options={Object.keys(RECORDS)} value={tab} onChange={setTab} />
      </div>
      <div className="sf-shot" role="group" aria-label={tab} tabIndex={0}>
        <img src={`/upscale/page-${file}.png`} alt={alt} />
      </div>
    </div>
  );
}

// How a developer uses the button from the component library.
const BUTTON_CODE = `import { UpscaleButton } from "upscale-design-system";

<UpscaleButton
  label="Send payment"
  hierarchy="primary"
  size="lg"
  hasLeftIcon
  leftIcon="send"
  loading={isSending}
  onClick={sendPayment}
/>`;

// Splits a line of the snippet into coloured parts.
function highlight(line: string) {
  return (line.match(/"[^"]*"|\w+|\s+|[^\w\s"]+/g) || []).map((part, i, parts) => {
    let kind = "";
    if (part[0] === '"') kind = "string";
    else if (part === "import" || part === "from") kind = "keyword";
    else if (/^[A-Z]/.test(part)) kind = "component";
    else if (/^\w/.test(part)) kind = /\{$/.test(parts[i - 1] || "") ? "value" : "prop";
    return <span key={i} className={kind && `sf-code-${kind}`}>{part}</span>;
  });
}

function ButtonCode() {
  const [status, setStatus] = useState("Copy");

  useEffect(() => {
    if (status === "Copy") return;
    const timer = setTimeout(() => setStatus("Copy"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(BUTTON_CODE);
      setStatus("Copied");
    } catch {
      setStatus("Couldn't copy");
    }
  };

  return (
    <div className="sf-panel sf-card">
      <div className="sf-controls sf-code-bar">
        <span>React</span>
        <button type="button" onClick={copy}>
          <span aria-live="polite">{status}</span>
        </button>
      </div>
      <pre className="sf-code" tabIndex={0} role="region" aria-label="Using the button in code">
        <code>
          {BUTTON_CODE.split("\n").map((line, i) => (
            <span key={i} className="sf-code-line">{highlight(line)}{"\n"}</span>
          ))}
        </code>
      </pre>
    </div>
  );
}

export const FIGURES = {
  "file-pages": FilePages,
  tokens: Tokens,
  applied: Applied,
  docs: DocPages,
  governance: Governance,
  code: ButtonCode,
};
