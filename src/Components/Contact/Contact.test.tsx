import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderWithTheme } from "../../test/renderWithTheme";
import Contact from "./Contact";

const serverLink = "https://example.com/contact";
const fetchMock = vi.fn<typeof fetch>();

const openForm = async () => {
  renderWithTheme(<Contact />);
  await userEvent.click(screen.getByRole("button", { name: "Contact me" }));
};

const fillForm = async () => {
  await userEvent.type(screen.getByLabelText("Name"), "Ana Pop");
  await userEvent.type(screen.getByLabelText("Email"), "ana@example.com");
  await userEvent.type(screen.getByLabelText("Message"), "Hello");
};

const submitButton = () => screen.getByRole("button", { name: "Submit" });

describe("Contact", () => {
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("REACT_APP_CONTACT_SERVER_LINK", serverLink);
  });

  it("opens the form with focus on the first field", async () => {
    await openForm();

    expect(screen.getByLabelText("Name")).toHaveFocus();
  });

  it("closes the form with Escape and returns focus to the button", async () => {
    await openForm();
    await userEvent.keyboard("{Escape}");

    expect(screen.queryByLabelText("Name")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Contact me" })).toHaveFocus();
  });

  it("closes the form with a click outside", async () => {
    await openForm();
    await userEvent.click(document.body);

    expect(screen.queryByLabelText("Name")).not.toBeInTheDocument();
  });

  it("enables submit only when all fields are valid", async () => {
    await openForm();
    expect(submitButton()).toBeDisabled();

    await fillForm();
    expect(submitButton()).toBeEnabled();
  });

  it("shows an error for an invalid email", async () => {
    await openForm();
    await userEvent.type(screen.getByLabelText("Email"), "ana");

    expect(
      screen.getByText("Please enter a valid email address")
    ).toBeInTheDocument();
    expect(submitButton()).toBeDisabled();
  });

  it("requires a message only when it is empty", async () => {
    await openForm();
    await userEvent.type(screen.getByLabelText("Message"), "Hi");
    expect(screen.queryByText("Message is required")).not.toBeInTheDocument();

    await userEvent.clear(screen.getByLabelText("Message"));
    expect(screen.getByText("Message is required")).toBeInTheDocument();
  });

  it("sends the message and clears the form", async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 200 }));
    await openForm();
    await fillForm();
    await userEvent.click(submitButton());

    expect(await screen.findByRole("status")).toHaveTextContent(
      "Message sent successfully!"
    );
    expect(screen.getByLabelText("Message")).toHaveValue("");

    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toBe(serverLink);
    expect(options?.method).toBe("POST");
    expect(JSON.parse(options?.body as string)).toEqual({
      name: "Ana Pop",
      email: "ana@example.com",
      content: "Hello",
    });
  });

  it.each([
    [
      "the server returns an error",
      () => Promise.resolve(new Response(null, { status: 500 })),
    ],
    [
      "the server cannot be reached",
      () => Promise.reject(new TypeError("Failed to fetch")),
    ],
  ])("keeps the message when %s", async (_, response) => {
    fetchMock.mockImplementation(response);
    await openForm();
    await fillForm();
    await userEvent.click(submitButton());

    expect(await screen.findByText("An error has occurred!")).toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toHaveValue("Hello");
    expect(submitButton()).toBeEnabled();
  });
});
