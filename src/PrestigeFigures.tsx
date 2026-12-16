import React from "react";
import { Compare } from "./Compare";

const Versions = () => (
  <Compare
    label="Version"
    ratio="1640 / 993"
    shots={[
      {
        name: "Version 1",
        src: "/prestige/v1.jpg",
        alt: "Version 1 of the home page with a city skyline at dusk, a serif headline and a tall column of benefit photos",
      },
      {
        name: "Version 2",
        src: "/prestige/v2.jpg",
        alt: "Version 2 of the home page with a photo of a hand and a watch, with the same serif headline",
      },
      {
        name: "Version 3",
        src: "/prestige/v3.jpg",
        alt: "Version 3 of the home page with the watch photo, a headline in plain capitals and benefits in a row of tabs",
      },
      {
        name: "Version 4",
        src: "/prestige/v4.jpg",
        alt: "Version 4 of the home page with the name Prestige in the first screen and benefits listed beside the photos",
      },
      {
        name: "Version 5",
        src: "/prestige/v5.jpg",
        alt: "Version 5 of the home page with a headline on the left, gold details and darker benefit photos",
      },
      {
        name: "Live site",
        src: "/prestige/final.jpg",
        alt: "The live website with a diamond on the first screen, upright membership cards, five groups of benefits and a map",
      },
    ]}
  />
);

export const PRESTIGE_FIGURES = { "prestige-versions": Versions };
