import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { EMAIL, LINKS, RESUME } from "./SiteFooter";
import "./MobileMenu.css";

const SECTIONS = [
  ["work", "Work"],
  ["playground", "Playground"],
  ["about", "About"],
  ["contact", "Contact"],
];

const unlock = () => {
  document.documentElement.style.overflow = "";
};

const Icon = ({ path }: { path: string }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
    <path d={path} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  </svg>
);

// The menu on phones. It drops down over the whole page. The browser's own
// dialog keeps the focus inside, closes on Escape and gives the focus back.
// The home page passes onGo to scroll to a section. Other pages open it there.
export function MobileMenu({
  onGo,
}: {
  onGo?: (event: React.MouseEvent, id: string) => void;
}) {
  const menu = useRef<HTMLDialogElement>(null);
  const open = () => {
    menu.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  const close = () => {
    menu.current?.close();
    unlock();
  };

  // A wider window has the normal menu, so this one closes.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 641px)");
    const shut = () => {
      if (wide.matches) menu.current?.close();
    };
    wide.addEventListener("change", shut);
    return () => {
      wide.removeEventListener("change", shut);
      unlock();
    };
  }, []);

  return (
    <div className="menu">
      <button type="button" className="menu-button" aria-label="Open menu" aria-haspopup="dialog" onClick={open}>
        <Icon path="M3 7h18M3 12h18M3 17h18" />
      </button>
      <dialog ref={menu} className="menu-page" aria-label="Menu" data-lenis-prevent onClose={unlock}>
        <div className="menu-bar">
          <strong>Kushani Sasiprabha</strong>
          <button type="button" className="menu-button" aria-label="Close menu" onClick={close}>
            <Icon path="M5 5l14 14M19 5L5 19" />
          </button>
        </div>
        <nav aria-label="Main">
          {SECTIONS.map(([id, label]) => (
            <Link
              key={id}
              to={`/#${id}`}
              onClick={(event) => {
                close();
                onGo?.(event, id);
              }}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="menu-end">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <ul>
            {[...LINKS, ["Resume", RESUME]].map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </div>
  );
}
