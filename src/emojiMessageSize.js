const EMOJI_PRESENTATION_REGEX = /^\p{Emoji_Presentation}$/u;
const EMOJI_MODIFIER_REGEX = /^\p{Emoji_Modifier}$/u;
const EMOJI_COMPONENT_REGEX = /^\p{Emoji_Component}$/u;
const EMOJI_SYMBOL_REGEX = /^\p{Emoji}$/u;
const REGIONAL_INDICATOR_REGEX = /^\p{Regional_Indicator}$/u;

const VARIATION_SELECTOR_16 = "\uFE0F";
const ZERO_WIDTH_JOINER = "\u200D";

export function getEmojiMessageSize(message) {
  const emojiCount = countEmojiOnlyMessage(message);

  if (emojiCount === 1) return "single";
  if (emojiCount === 2) return "double";
  if (emojiCount === 3) return "triple";

  return "normal";
}

export function countEmojiOnlyMessage(message) {
  const content = message.trim();

  if (content.length === 0) return 0;

  const graphemes = splitGraphemes(content);

  if (graphemes.length === 0 || graphemes.some((grapheme) => !isEmojiGrapheme(grapheme))) {
    return 0;
  }

  return graphemes.length;
}

export function splitGraphemes(value) {
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    return Array.from(new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(value), ({ segment }) => segment);
  }

  return Array.from(value);
}

export function isEmojiGrapheme(grapheme) {
  if (!grapheme || /\s/u.test(grapheme)) return false;

  if (isFlagEmoji(grapheme)) return true;
  if (grapheme.includes(ZERO_WIDTH_JOINER)) {
    return grapheme
      .split(ZERO_WIDTH_JOINER)
      .every((part) => part.length > 0 && isEmojiGrapheme(part));
  }

  const codePoints = Array.from(grapheme).filter((codePoint) => codePoint !== VARIATION_SELECTOR_16);

  if (codePoints.length === 0) return false;

  const base = codePoints[0];
  const modifiers = codePoints.slice(1);

  const baseIsEmoji = EMOJI_PRESENTATION_REGEX.test(base) || grapheme.includes(VARIATION_SELECTOR_16) && EMOJI_SYMBOL_REGEX.test(base);
  const modifiersAreEmojiParts = modifiers.every(
    (codePoint) => EMOJI_MODIFIER_REGEX.test(codePoint) || EMOJI_COMPONENT_REGEX.test(codePoint),
  );

  return baseIsEmoji && modifiersAreEmojiParts;
}

function isFlagEmoji(grapheme) {
  const codePoints = Array.from(grapheme);

  return codePoints.length === 2 && codePoints.every((codePoint) => REGIONAL_INDICATOR_REGEX.test(codePoint));
}
