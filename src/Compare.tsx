import React, { useState } from "react";
import { Choice } from "./SystemFigures";

export interface Shot {
  name: string;
  src: string;
  alt: string;
}

/** Switches between versions of the same screen. The last one shows first. */
export function Compare({ label, shots, ratio }: { label: string; shots: Shot[]; ratio: string }) {
  const names = shots.map((shot) => shot.name);
  const [name, setName] = useState(names[names.length - 1]);
  const shot = shots.find((item) => item.name === name)!;
  return (
    <div className="sf-panel sf-card">
      <div className="sf-controls">
        <Choice label={label} options={names} value={name} onChange={setName} />
      </div>
      <img className="sf-screen" src={shot.src} alt={shot.alt} style={{ aspectRatio: ratio }} />
    </div>
  );
}
