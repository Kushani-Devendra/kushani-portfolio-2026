import React from "react";
import { Compare } from "./Compare";

const Roles = () => (
  <Compare
    label="User role"
    ratio="1728 / 1046"
    shots={[
      {
        name: "Branch user",
        src: "/fx/branch.jpg",
        alt: "Branch home page with a notice, main and forward contract tabs, and bulk rate requests waiting for a reply",
      },
      {
        name: "Treasury dealer",
        src: "/fx/dealer.jpg",
        alt: "Dealer home page with daily totals, keyboard shortcuts and rate requests that can be locked and answered",
      },
    ]}
  />
);

const Client = () => (
  <Compare
    label="Version"
    ratio="1387 / 1040"
    shots={[
      {
        name: "Earlier version",
        src: "/fx/client-first.jpg",
        alt: "Earlier client dashboard with a profitability ring, a margin chart without a scale and a blue turnover line",
      },
      {
        name: "Later version",
        src: "/fx/client-final.jpg",
        alt: "Later client dashboard with monthly profitability bars, a margin chart with a scale and filters for buy or sell, currency and period",
      },
    ]}
  />
);

export const FX_FIGURES = { "fx-roles": Roles, "fx-client": Client };
