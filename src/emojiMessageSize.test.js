import { describe, expect, it } from "vitest";
import { countEmojiOnlyMessage, getEmojiMessageSize, isEmojiGrapheme, splitGraphemes } from "./emojiMessageSize";

describe("getEmojiMessageSize", () => {
  it("returns normal for empty and whitespace-only messages", () => {
    expect(getEmojiMessageSize("")).toBe("normal");
    expect(getEmojiMessageSize("   \n  ")).toBe("normal");
  });

  it("returns normal for text and mixed content", () => {
    expect(getEmojiMessageSize("hello")).toBe("normal");
    expect(getEmojiMessageSize("hello 😀")).toBe("normal");
    expect(getEmojiMessageSize("😀!")).toBe("normal");
    expect(getEmojiMessageSize("123")).toBe("normal");
    expect(getEmojiMessageSize("https://example.com/😀")).toBe("normal");
  });

  it("sizes one, two, and three emoji-only messages", () => {
    expect(getEmojiMessageSize("😀")).toBe("single");
    expect(getEmojiMessageSize("😀😀")).toBe("double");
    expect(getEmojiMessageSize("😀😀😀")).toBe("triple");
  });

  it("returns normal for four or more emoji", () => {
    expect(getEmojiMessageSize("😀😀😀😀")).toBe("normal");
    expect(getEmojiMessageSize("😀😀😀😀😀")).toBe("normal");
  });

  it("ignores surrounding whitespace", () => {
    expect(getEmojiMessageSize("  😀  ")).toBe("single");
    expect(getEmojiMessageSize("\n😀😀\t")).toBe("double");
  });

  it("handles skin tones, flags, hearts, and color emoji", () => {
    expect(getEmojiMessageSize("👍🏽")).toBe("single");
    expect(getEmojiMessageSize("🇺🇸")).toBe("single");
    expect(getEmojiMessageSize("❤️")).toBe("single");
    expect(getEmojiMessageSize("🟣")).toBe("single");
  });

  it("handles joined family and profession emoji as one visible emoji", () => {
    expect(getEmojiMessageSize("👨‍👩‍👧‍👦")).toBe("single");
    expect(getEmojiMessageSize("👩🏽‍💻")).toBe("single");
    expect(getEmojiMessageSize("👩🏽‍💻👨‍👩‍👧‍👦")).toBe("double");
  });
});

describe("countEmojiOnlyMessage", () => {
  it("counts visible emoji graphemes", () => {
    expect(countEmojiOnlyMessage("👍🏽🇺🇸❤️")).toBe(3);
  });

  it("returns zero when any grapheme is not emoji", () => {
    expect(countEmojiOnlyMessage("👍🏽 ok")).toBe(0);
  });
});

describe("emoji helpers", () => {
  it("segments complex emoji as single graphemes in modern runtimes", () => {
    expect(splitGraphemes("👩🏽‍💻")).toEqual(["👩🏽‍💻"]);
  });

  it("accepts valid emoji graphemes and rejects plain symbols", () => {
    expect(isEmojiGrapheme("😀")).toBe(true);
    expect(isEmojiGrapheme("❤️")).toBe(true);
    expect(isEmojiGrapheme("!")).toBe(false);
    expect(isEmojiGrapheme("1")).toBe(false);
  });
});
