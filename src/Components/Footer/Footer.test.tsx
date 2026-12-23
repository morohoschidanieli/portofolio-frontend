import { screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderWithTheme } from "../../test/renderWithTheme";
import Footer from "./Footer";

const fetchMock = vi.fn<typeof fetch>();

describe("Footer", () => {
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
  });

  it("shows the number of views", async () => {
    vi.stubEnv("REACT_APP_VIEWS_SERVER_LINK", "https://example.com/views");
    fetchMock.mockResolvedValue(Response.json({ views: 42 }));
    renderWithTheme(<Footer />);

    expect(await screen.findByText(/views: 42/)).toBeInTheDocument();
  });

  it("hides the counter when the request fails", async () => {
    vi.stubEnv("REACT_APP_VIEWS_SERVER_LINK", "https://example.com/views");
    fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));
    renderWithTheme(<Footer />);

    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    expect(screen.queryByText(/views/)).not.toBeInTheDocument();
  });

  it("does not count views when no address is set", () => {
    vi.stubEnv("REACT_APP_VIEWS_SERVER_LINK", "");
    renderWithTheme(<Footer />);

    expect(fetchMock).not.toHaveBeenCalled();
  });
});
