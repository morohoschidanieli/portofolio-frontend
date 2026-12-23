import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("shows the home page first", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { level: 1, name: /Daniel/ })
    ).toBeInTheDocument();
  });

  it.each([
    ["about me", "About me"],
    ["experience", "Experience"],
    ["portfolio", "Portfolio"],
  ])("opens the %s page from the menu", async (link, heading) => {
    render(<App />);

    await userEvent.click(screen.getByRole("link", { name: link }));

    expect(
      screen.getByRole("heading", { level: 1, name: heading })
    ).toBeInTheDocument();
    expect(document.title).toBe(`${heading} | Daniel-Iosif Morohoschi`);
  });

  it("redirects the old portofolio address", () => {
    window.location.hash = "#/portofolio";
    render(<App />);

    expect(window.location.hash).toBe("#/portfolio");
  });

  it("shows the home page for an unknown address", () => {
    window.location.hash = "#/unknown";
    render(<App />);

    expect(window.location.hash).toBe("#/");
  });

  it("switches the theme and remembers it", async () => {
    const { unmount } = render(<App />);

    await userEvent.click(
      screen.getByRole("button", { name: "Switch to dark theme" })
    );
    expect(localStorage.getItem("theme")).toBe("dark");

    unmount();
    render(<App />);
    expect(
      screen.getByRole("button", { name: "Switch to light theme" })
    ).toBeInTheDocument();
  });
});
