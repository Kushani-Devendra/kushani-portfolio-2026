import React from "react";

// The first thing the Tab key reaches. It jumps over the menu to the content.
export function SkipLink() {
  return (
    <a
      className="skip-link"
      href="#content"
      onClick={(event) => {
        event.preventDefault();
        const content = document.getElementById("content");
        content?.focus({ preventScroll: true });
        content?.scrollIntoView({ behavior: "instant" as unknown as ScrollBehavior });
      }}
    >
      Skip to content
    </a>
  );
}
