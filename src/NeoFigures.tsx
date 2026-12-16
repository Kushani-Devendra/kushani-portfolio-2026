import React from "react";
import { Compare } from "./Compare";

const Landing = () => (
  <Compare
    label="Version"
    ratio="1640 / 993"
    shots={[
      {
        name: "Original website",
        src: "/neo/original.jpg",
        alt: "Original Neo website with dark photo tiles, a round green logo and blocks of green and brown",
      },
      {
        name: "Client's sample",
        src: "/neo/early.jpg",
        alt: "Sample landing page from the client's graphic designers with a bold title, one photo of notebooks and repeated product cards",
      },
      {
        name: "Final design",
        src: "/neo/final.jpg",
        alt: "Final landing page with a serif headline over printed gifts, cards for books, stickers and packaging, and blue and pink strips",
      },
    ]}
  />
);

export const NEO_FIGURES = { "neo-landing": Landing };
