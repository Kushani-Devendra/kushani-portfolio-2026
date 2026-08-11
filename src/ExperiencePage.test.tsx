import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ExperiencePage from "./ExperiencePage";

describe("ExperiencePage", () => {
  it("renders the experience overview and roles", () => {
    render(
      <MemoryRouter>
        <ExperiencePage />
      </MemoryRouter>
    );

    expect(screen.getAllByText(/Experience/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/UI\/UX Engineer/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Commercial Bank of Ceylon/i).length).toBeGreaterThan(0);
  });
});
