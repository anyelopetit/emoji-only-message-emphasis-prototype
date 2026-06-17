import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import App from "./App";

afterEach(cleanup);

function setup() {
  const user = userEvent.setup();
  render(<App />);
  return { user };
}

/** Return the textarea used for composing messages. */
function getTextarea() {
  return screen.getByRole("textbox", { name: /message input/i });
}

/** Return the Send button. */
function getSendBtn() {
  return screen.getByRole("button", { name: /send message/i });
}

/** Return the emoji picker toggle button. */
function getPickerToggle() {
  return screen.getByRole("button", { name: /open emoji picker/i });
}

describe("composer — text messages", () => {
  it("typing text and clicking Send adds a normal-size outbound message", async () => {
    const { user } = setup();
    const ta = getTextarea();

    await user.click(ta);
    await user.type(ta, "Hello Hellotext!");
    await user.click(getSendBtn());

    // The new bubble should appear in the message list
    const list = screen.getByRole("list", { name: /chat messages/i });
    const newItem = within(list).getByText("Hello Hellotext!");
    // Its parent article must carry the normal class
    const bubble = newItem.closest("article");
    expect(bubble).toHaveClass("message-bubble--normal");
  });

  it("whitespace-only draft does not add a new message", async () => {
    const { user } = setup();
    const ta = getTextarea();
    const list = screen.getByRole("list", { name: /chat messages/i });
    const before = within(list).getAllByRole("listitem").length;

    await user.click(ta);
    await user.type(ta, "   ");
    await user.click(getSendBtn());

    // Count stays the same (+1 for the hidden sentinel li)
    expect(within(list).getAllByRole("listitem").length).toBe(before);
  });

  it("Enter key sends the message; Shift+Enter inserts a newline", async () => {
    const { user } = setup();
    const ta = getTextarea();

    await user.click(ta);
    await user.type(ta, "line one");
    // Shift+Enter should not send
    await user.keyboard("{Shift>}{Enter}{/Shift}");
    await user.type(ta, "line two");
    // Value should contain a newline
    expect(ta.value).toContain("\n");

    // Plain Enter sends
    await user.keyboard("{Enter}");
    expect(ta.value).toBe("");
    const list = screen.getByRole("list", { name: /chat messages/i });
    expect(within(list).getByText(/line one/)).toBeInTheDocument();
  });

  it("sends mixed text + emoji as normal size", async () => {
    const { user } = setup();
    const ta = getTextarea();

    await user.click(ta);
    await user.type(ta, "Hello 😄!");
    await user.keyboard("{Enter}");

    const list = screen.getByRole("list", { name: /chat messages/i });
    const bubble = within(list).getByText("Hello 😄!").closest("article");
    expect(bubble).toHaveClass("message-bubble--normal");
  });
});

describe("composer — emoji messages", () => {
  it("sending a single emoji renders a single-size bubble", async () => {
    const { user } = setup();
    const ta = getTextarea();

    await user.click(ta);
    await user.type(ta, "🔥");
    await user.keyboard("{Enter}");

    const list = screen.getByRole("list", { name: /chat messages/i });
    const bubble = within(list).getByText("🔥").closest("article");
    expect(bubble).toHaveClass("message-bubble--single");
  });

  it("sending two emoji renders a double-size bubble", async () => {
    const { user } = setup();
    const ta = getTextarea();

    await user.click(ta);
    await user.type(ta, "🔥✨");
    await user.keyboard("{Enter}");

    const list = screen.getByRole("list", { name: /chat messages/i });
    const bubbles = within(list).getAllByText("🔥✨");
    // The last one is the newly sent bubble
    const bubble = bubbles[bubbles.length - 1].closest("article");
    expect(bubble).toHaveClass("message-bubble--double");
  });

  it("sending three emoji renders a triple-size bubble", async () => {
    const { user } = setup();
    const ta = getTextarea();

    await user.click(ta);
    await user.type(ta, "🎉🎉🎉");
    await user.keyboard("{Enter}");

    const list = screen.getByRole("list", { name: /chat messages/i });
    const bubble = within(list).getByText("🎉🎉🎉").closest("article");
    expect(bubble).toHaveClass("message-bubble--triple");
  });

  it("sending four emoji stays at normal size", async () => {
    const { user } = setup();
    const ta = getTextarea();

    await user.click(ta);
    await user.type(ta, "😀😀😀😀");
    await user.keyboard("{Enter}");

    const list = screen.getByRole("list", { name: /chat messages/i });
    const bubbles = within(list).getAllByText("😀😀😀😀");
    const bubble = bubbles[bubbles.length - 1].closest("article");
    expect(bubble).toHaveClass("message-bubble--normal");
  });
});

describe("emoji picker", () => {
  it("opens when the emoji button is clicked", async () => {
    const { user } = setup();
    expect(screen.queryByRole("dialog", { name: /emoji picker/i })).toBeNull();

    await user.click(getPickerToggle());

    expect(screen.getByRole("dialog", { name: /emoji picker/i })).toBeInTheDocument();
  });

  it("closes when Escape is pressed", async () => {
    const { user } = setup();
    await user.click(getPickerToggle());
    expect(screen.getByRole("dialog", { name: /emoji picker/i })).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog", { name: /emoji picker/i })).toBeNull();
  });

  it("selecting an emoji from the picker inserts it into the draft", async () => {
    const { user } = setup();
    const ta = getTextarea();

    await user.click(getPickerToggle());
    const picker = screen.getByRole("dialog", { name: /emoji picker/i });
    // Click the fire emoji button
    const fireBtn = within(picker).getByRole("option", { name: /fire/i });
    await user.click(fireBtn);

    expect(ta.value).toBe("🔥");
  });

  it("searching 'heart' filters the picker to heart-related emoji", async () => {
    const { user } = setup();
    await user.click(getPickerToggle());

    const searchInput = screen.getByRole("searchbox");
    await user.type(searchInput, "heart");

    const picker = screen.getByRole("dialog", { name: /emoji picker/i });
    // Every visible option should be heart-related
    const options = within(picker).getAllByRole("option");
    expect(options.length).toBeGreaterThan(0);
    options.forEach((btn) => {
      expect(btn.getAttribute("aria-label").toLowerCase()).toMatch(/heart|love/);
    });
  });

  it("searching an unknown term shows the empty state", async () => {
    const { user } = setup();
    await user.click(getPickerToggle());

    const searchInput = screen.getByRole("searchbox");
    await user.type(searchInput, "zzznomatch");

    expect(screen.getByText(/No emoji found/i)).toBeInTheDocument();
  });

  it("selecting multiple emoji in a row does not produce replacement characters (surrogate-pair regression)", async () => {
    const { user } = setup();
    const ta = getTextarea();

    // The picker stays open after each selection; pick 🔥 then 😅 without reopening.
    // Before the fix, the second insertion landed mid-surrogate, producing "🔥<lone-surrogate>😅<lone-surrogate>".
    await user.click(getPickerToggle());
    const picker = screen.getByRole("dialog", { name: /emoji picker/i });
    await user.click(within(picker).getByRole("option", { name: /fire/i }));
    await user.click(within(picker).getByRole("option", { name: /grinning face with sweat/i }));

    // Draft must be exactly "🔥😅" — no replacement characters (U+FFFD) or lone surrogates
    expect(ta.value).toBe("🔥😅");
    expect(ta.value).not.toContain("�");
  });

  it("sends a picker-selected emoji as a single-size bubble", async () => {
    const { user } = setup();

    await user.click(getPickerToggle());
    const picker = screen.getByRole("dialog", { name: /emoji picker/i });
    const fireBtn = within(picker).getByRole("option", { name: /fire/i });
    await user.click(fireBtn);
    await user.click(getSendBtn());

    const list = screen.getByRole("list", { name: /chat messages/i });
    const bubble = within(list).getByText("🔥").closest("article");
    expect(bubble).toHaveClass("message-bubble--single");
  });
});
