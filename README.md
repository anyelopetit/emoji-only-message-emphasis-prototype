# Emoji-Only Message Emphasis — Hellotext Prototype

Standalone Vite + React prototype that visually emphasizes short emoji-only chat messages, styled with the Hellotext brand. Fully interactive: type, search for emoji, select them, and send.

No backend, authentication, real messaging API, or product-specific data is used.

## Run

```bash
npm install
npm run dev
```

## Test

```bash
npm test
npm run build
```

## Features

### Interactive composer

- Type a message in the text area and press **Enter** to send (or click the send button).
- **Shift+Enter** inserts a newline without sending.
- Whitespace-only messages are ignored.
- A live **size badge** above the composer shows the current size category as you type.

### Emoji picker

- Click the 😊 button to open the picker.
- Search by label or keyword (e.g. "heart", "flag", "developer").
- Clicking an emoji inserts it at the current cursor position in the text area.
- Press **Escape** or click outside to close.
- Fully keyboard-accessible (`aria-expanded`, `role="option"`, `aria-label` on every emoji).

### Emoji-only message sizing

The utility in `src/emojiMessageSize.js` exports `getEmojiMessageSize(message)`, which returns:

| Return value | Rendered size             |
| ------------ | ------------------------- |
| `single`     | Largest (≈ 5.5 rem)       |
| `double`     | Medium-large (≈ 4.35 rem) |
| `triple`     | Emphasized (≈ 3.35 rem)   |
| `normal`     | Standard chat size        |

`normal` is returned for empty messages, plain text, mixed text + emoji, numbers, punctuation, links, or four or more emoji.

## Detection approach

The detector in `src/emojiMessageSize.js`:

1. Trims surrounding whitespace from the message.
2. Splits the remaining content into user-visible grapheme clusters using `Intl.Segmenter`.
3. Validates that **every** grapheme is an emoji grapheme.
4. Returns the count (or zero if any grapheme is not emoji).

It handles:

- Skin tone modifiers — `👍🏽`
- Regional indicator flag pairs — `🇺🇸`
- Variation-selector emoji — `❤️`
- Color and symbol emoji — `🟣`, `🟠`
- ZWJ sequences — family `👨‍👩‍👧‍👦`, profession `👩🏽‍💻`

## Emoji catalog

`src/emojiCatalog.js` exports ~65 curated emoji objects and a `searchEmoji(query)` helper. No npm dependency for emoji data.

## Limitations

- Relies on `Intl.Segmenter` for accurate grapheme segmentation. Falls back to `Array.from()` when unavailable, which is less accurate for complex ZWJ sequences.
- Unicode emoji definitions evolve with each Unicode release; behavior can vary slightly across runtime versions.
- The local emoji catalog is intentionally small. Complex queries that rely on synonyms outside the keyword list will not match.
