import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HeroNav } from "./Nav";

describe("HeroNav", () => {
  it("highlights the home link and renders a dark Hire me action on the home page", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <HeroNav />
      </MemoryRouter>,
    );

    const homeLink = screen.getByRole("link", { name: /home/i });
    expect(homeLink).toHaveClass("nav-link--active");

    const hireLink = screen.getByRole("link", { name: /hire me/i });
    expect(hireLink.getAttribute("href")).toMatch(/#hire-me$/);
  });
});
