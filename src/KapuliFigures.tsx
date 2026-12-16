import React from "react";
import { Compare } from "./Compare";
import "./KapuliFigures.css";

const VERSIONS = [
  {
    file: "wireframe",
    title: "Wireframe",
    alt: "Grey wireframe of a journal with sharing buttons above a timeline of photo, audio and note entries",
  },
  {
    file: "first",
    title: "First design",
    alt: "First journal design with a Note menu, dated entries and a row of tags under each one",
  },
  {
    file: "second",
    title: "Second design",
    alt: "Second journal design with Note and Summary tabs and boxes drawn around two tigers in a photo",
  },
  {
    file: "final",
    title: "Final design",
    alt: "Final journal design with a large cover photo and a bar for text, photos and voice above the timeline",
  },
];

function Journal() {
  return (
    <ul className="kp-versions">
      {VERSIONS.map(({ file, title, alt }) => (
        <li key={file}>
          <img src={`/kapuli/journal-${file}.jpg`} alt={alt} loading="lazy" />
          <strong>{title}</strong>
        </li>
      ))}
    </ul>
  );
}

const Brand = () => (
  <Compare
    label="Guidelines"
    ratio="8 / 5"
    shots={[
      {
        name: "Original guidelines",
        src: "/kapuli/brand-before.jpg",
        alt: "Trips page with a very large heading, light text and a pink background",
      },
      {
        name: "Adjusted guidelines",
        src: "/kapuli/brand-after.jpg",
        alt: "Trips page with a smaller heading, regular text and a white background",
      },
    ]}
  />
);

export const KAPULI_FIGURES = {
  "kapuli-journal": Journal,
  "kapuli-brand": Brand,
};
