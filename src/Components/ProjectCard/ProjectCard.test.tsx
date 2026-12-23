import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { projects } from "../../projects";
import { renderWithTheme } from "../../test/renderWithTheme";
import ProjectCard from "./ProjectCard";

describe("ProjectCard", () => {
  it.each(projects)("shows the details of $title", (project) => {
    renderWithTheme(<ProjectCard project={project} />);

    expect(
      screen.getByRole("heading", { name: project.title })
    ).toBeInTheDocument();
    expect(screen.getByText(project.description)).toBeInTheDocument();
    expect(screen.getByAltText(project.imageAlt)).toBeInTheDocument();

    const technologies = screen.getByRole("list", { name: "Technologies" });
    expect(
      within(technologies)
        .getAllByRole("listitem")
        .map((item) => item.textContent)
    ).toEqual(project.technologies.map(({ name }) => name));

    const links = screen.queryAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual(
      project.links.map(({ url }) => url)
    );
  });
});
