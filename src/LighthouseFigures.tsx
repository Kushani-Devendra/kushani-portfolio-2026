import React from "react";
import "./LighthouseFigures.css";

const CATEGORIES = ["Performance", "Accessibility", "Best practices", "SEO"];

type Scores = [performance: number, accessibility: number, practices: number, seo: number];

// Lighthouse counts 90 and above as good, and 50 to 89 as needing improvement.
function Lighthouse({ rows }: { rows: [device: string, scores: Scores][] }) {
  return (
    <div className="lh">
      <table>
        <caption className="case-hidden">Lighthouse scores out of 100</caption>
        <thead>
          <tr>
            <td />
            {CATEGORIES.map((name) => (
              <th key={name} scope="col">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([device, scores]) => (
            <tr key={device}>
              <th scope="row">{device}</th>
              {scores.map((score, index) => (
                <td key={CATEGORIES[index]} data-label={CATEGORIES[index]}>
                  <span
                    className={score < 90 ? "lh-score is-middle" : "lh-score"}
                    style={{ "--score": score } as React.CSSProperties}
                  >
                    {score}
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Measured on kapuli.ai on 16 December 2026 with PageSpeed Insights.
const Kapuli = () => (
  <Lighthouse
    rows={[
      ["Desktop", [95, 100, 100, 100]],
      ["Phone", [81, 100, 100, 100]],
    ]}
  />
);

export const LIGHTHOUSE_FIGURES = { "kapuli-lighthouse": Kapuli };
