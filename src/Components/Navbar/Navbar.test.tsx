import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { renderWithTheme } from "../../test/renderWithTheme";
import Navbar from "./Navbar";

const renderNavbar = () => {
  renderWithTheme(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>
  );

  return screen.getByLabelText("Open menu");
};

describe("Navbar", () => {
  it("marks the current page", () => {
    renderNavbar();

    expect(screen.getByText("home")).toHaveAttribute("aria-current", "page");
    expect(screen.getByText("experience")).not.toHaveAttribute("aria-current");
  });

  it("opens the mobile menu and closes it with Escape", async () => {
    const openButton = renderNavbar();

    await userEvent.click(openButton);
    expect(openButton).toHaveAttribute("aria-expanded", "true");

    await userEvent.keyboard("{Escape}");
    expect(openButton).toHaveAttribute("aria-expanded", "false");
  });

  it("closes the mobile menu after choosing a page", async () => {
    const openButton = renderNavbar();

    await userEvent.click(openButton);
    await userEvent.click(screen.getByText("experience"));

    expect(openButton).toHaveAttribute("aria-expanded", "false");
  });
});
