import React, { useState } from "react";

const HIDDEN = { on: false, glide: false, left: 0, top: 0, width: 0, height: 0 };

// The link under the pointer gets selected like a layer in a design tool, with
// its real size below it. The selection glides from one link to the next.
export function NavLinks({ children }: { children: React.ReactNode }) {
  const [box, setBox] = useState(HIDDEN);

  const select = (event: React.PointerEvent) => {
    const link = (event.target as HTMLElement).closest("a");
    if (!link || event.pointerType === "touch") return;
    const { offsetLeft: left, offsetTop: top, offsetWidth: width, offsetHeight: height } = link;
    // It appears in place, and only glides when another link was selected before.
    setBox((last) =>
      last.on && last.left === left ? last : { on: true, glide: last.on, left, top, width, height },
    );
  };

  return (
    <nav
      aria-label="Main"
      onPointerOver={select}
      onPointerLeave={() => setBox((last) => ({ ...last, on: false, glide: false }))}
    >
      {children}
      <span
        aria-hidden="true"
        className={`nav-frame${box.on ? " is-on" : ""}${box.glide ? " is-gliding" : ""}`}
        style={{
          width: box.width,
          height: box.height,
          transform: `translate(${box.left}px, ${box.top}px)`,
        }}
      >
        <i />
        <i />
        <i />
        <i />
        <b>{`${box.width} × ${box.height}`}</b>
      </span>
    </nav>
  );
}
