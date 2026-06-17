import { useCallback, useEffect, useRef, useState } from "react";
import EmojiPicker from "./EmojiPicker";
import HellotextLogo from "./HellotextLogo";
import { getEmojiMessageSize } from "./emojiMessageSize";

const SEED_MESSAGES = [
  { id: 1, author: "Maya", body: "Lunch moved to 12:30. Does that still work?", side: "left" },
  { id: 2, author: "Alex", body: "👍🏽", side: "right" },
  { id: 3, author: "Maya", body: "Perfect, I booked the table.", side: "left" },
  { id: 4, author: "Alex", body: "🔥🔥", side: "right" },
  { id: 5, author: "Maya", body: "This is the energy I needed today 😂", side: "left" },
  { id: 6, author: "Alex", body: "❤️❤️❤️", side: "right" },
  { id: 7, author: "Maya", body: "🇺🇸", side: "left" },
  { id: 8, author: "Alex", body: "👩🏽‍💻", side: "right" },
  { id: 9, author: "Maya", body: "👨‍👩‍👧‍👦", side: "left" },
  { id: 10, author: "Alex", body: "😀😀😀😀", side: "right" },
  { id: 11, author: "Maya", body: "Emoji plus punctuation stays normal 😄!", side: "left" },
];

const SIZE_LABELS = {
  single: "single emoji · largest",
  double: "two emoji · medium-large",
  triple: "three emoji · emphasized",
  normal: "normal size",
};

let nextId = SEED_MESSAGES.length + 1;

export default function App() {
  const [messages, setMessages] = useState(SEED_MESSAGES);
  const [draft, setDraft] = useState("");
  const [pickerOpen, setPickerOpen] = useState(false);

  const textareaRef = useRef(null);
  const listEndRef = useRef(null);
  // Pending insertion: { char, selStart, selEnd } set by handleEmojiSelect before the re-render
  const pendingInsert = useRef(null);

  const liveSize = getEmojiMessageSize(draft);

  // Scroll to the newest message whenever the list grows
  useEffect(() => {
    listEndRef.current?.scrollIntoView?.({ behavior: "smooth" });
  }, [messages.length]);

  // Apply pending emoji insertion after the draft state update re-renders the textarea
  useEffect(() => {
    if (!pendingInsert.current) return;
    const { selEnd, charLength } = pendingInsert.current;
    pendingInsert.current = null;
    const ta = textareaRef.current;
    if (!ta) return;
    const newCaret = selEnd + charLength;
    ta.setSelectionRange(newCaret, newCaret);
    ta.focus();
  });

  const sendMessage = useCallback(() => {
    const body = draft.trim();
    if (!body) return;
    setMessages((prev) => [
      ...prev,
      { id: nextId++, author: "You", body, side: "right" },
    ]);
    setDraft("");
    setPickerOpen(false);
    textareaRef.current?.focus();
  }, [draft]);

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  function handleEmojiSelect(char) {
    const ta = textareaRef.current;
    // Cursor-aware insertion when the textarea is available
    const selStart = ta?.selectionStart ?? draft.length;
    const selEnd = ta?.selectionEnd ?? draft.length;
    const before = draft.slice(0, selStart);
    const after = draft.slice(selEnd);
    const next = before + char + after;
    // Store insertion info so the useEffect above can restore caret position
    // Use char.length (UTF-16 code units) — matches how selectionStart/selectionEnd
    // and String.prototype.slice count positions. Using [...char].length (code points)
    // places the caret inside a surrogate pair, corrupting subsequent insertions.
    pendingInsert.current = { selEnd: selStart, charLength: char.length };
    setDraft(next);
  }

  function handlePickerClose() {
    setPickerOpen(false);
    textareaRef.current?.focus();
  }

  return (
    <div className="app-shell">
      {/* Brand top bar */}
      <header className="brand-bar">
        <HellotextLogo className="brand-bar__logo" />
      </header>

      {/* Hero copy */}
      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow">Standalone prototype</p>
        <h1 id="page-title">Emoji&nbsp;size emphasis</h1>
        <p>
          Short emoji-only reactions scale up in the conversation. One emoji gets the largest
          treatment, two get medium-large, three are emphasized, and four or more stay at normal
          chat size. Mixed text and emoji always appear at normal size.
        </p>
        <ul className="size-legend" aria-label="Size guide">
          <li><span className="legend-swatch legend-swatch--single">😀</span> Single — largest</li>
          <li><span className="legend-swatch legend-swatch--double">😀😀</span> Double — medium-large</li>
          <li><span className="legend-swatch legend-swatch--triple">😀😀😀</span> Triple — emphasized</li>
          <li><span className="legend-swatch">text or 4+</span> Normal — chat size</li>
        </ul>
      </section>

      {/* Phone / chat card */}
      <section className="phone-frame" aria-label="Sample chat conversation">
        <header className="chat-header">
          <img
            src="https://framerusercontent.com/images/xNheHKUagTHpxSyJcercJ2jhJk.png"
            alt="Hellotext app icon"
            className="chat-avatar"
            width={40}
            height={40}
          />
          <div>
            <h2 className="chat-header__name">Demo Chat</h2>
            <p className="chat-header__status">Emoji sizing states</p>
          </div>
        </header>

        <ol className="message-list" aria-live="polite" aria-label="Chat messages">
          {messages.map((message) => {
            const size = getEmojiMessageSize(message.body);
            return (
              <li key={message.id} className={`message-row message-row--${message.side}`}>
                <article
                  className={`message-bubble message-bubble--${message.side} message-bubble--${size}`}
                  aria-label={`${message.author}: ${message.body}`}
                >
                  <p className="message-author">{message.author}</p>
                  <p className="message-body">{message.body}</p>
                  <p className="message-meta">{SIZE_LABELS[size]}</p>
                </article>
              </li>
            );
          })}
          <li ref={listEndRef} aria-hidden="true" />
        </ol>

        {/* Composer */}
        <div className="composer">
          <div className="composer__live-size" aria-live="polite" aria-atomic="true">
            {draft.trim()
              ? liveSize === "normal"
                ? "normal size"
                : `${liveSize} emoji`
              : null}
          </div>

          <div className="composer__row">
            <div className="composer__input-wrap" style={{ position: "relative" }}>
              <textarea
                ref={textareaRef}
                className="composer__textarea"
                placeholder="Type a message or pick an emoji…"
                rows={1}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={handleKeyDown}
                aria-label="Message input"
                aria-describedby="composer-hint"
              />
              <span id="composer-hint" className="visually-hidden">
                Press Enter to send, Shift+Enter for a new line.
              </span>
            </div>

            <button
              type="button"
              className={`composer__emoji-btn${pickerOpen ? " composer__emoji-btn--active" : ""}`}
              aria-label="Open emoji picker"
              aria-expanded={pickerOpen}
              aria-controls="emoji-picker"
              onClick={() => setPickerOpen((v) => !v)}
            >
              😊
            </button>

            <button
              type="button"
              className="composer__send-btn"
              aria-label="Send message"
              onClick={sendMessage}
              disabled={!draft.trim()}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>

          <EmojiPicker
            open={pickerOpen}
            onSelect={handleEmojiSelect}
            onClose={handlePickerClose}
          />
        </div>
      </section>
    </div>
  );
}
