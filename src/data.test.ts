import { ALL_PROJECTS } from "./data";

describe("portfolio project data", () => {
  it("includes the requested portfolio projects", () => {
    const ids = ALL_PROJECTS.map((project) => project.id);

    expect(ids).toEqual(
      expect.arrayContaining([
        "kapuli",
        "library-management-system",
        "prestige-banking-website",
        "neo-creative",
      ]),
    );
  });

  it("leaves out the projects that were taken off the site", () => {
    const ids = ALL_PROJECTS.map((project) => project.id);

    ["a-taste-of-heaven", "subee-clothing", "oneapp-mobile-banking"].forEach((id) =>
      expect(ids).not.toContain(id),
    );
  });
});
