import React from "react";
import { Compare } from "./Compare";

const Versions = () => (
  <Compare
    label="Version"
    ratio="1440 / 820"
    shots={[
      {
        name: "Early wireframe",
        src: "/library/early.jpg",
        alt: "Books page with purple buttons, plain grey menu icons and no book covers",
      },
      {
        name: "Final design",
        src: "/library/final.jpg",
        alt: "Books page with blue buttons, coloured menu icons and a cover beside each title",
      },
    ]}
  />
);

export const LIBRARY_FIGURES = { "library-versions": Versions };
