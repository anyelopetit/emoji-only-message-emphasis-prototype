import { useEffect, useRef, useState } from "react";
import { searchEmoji } from "./emojiCatalog";

export default function EmojiPicker({ open, onSelect, onClose }) {
  const [query, setQuery] = useState("");
  const searchRef = useRef(null);
  const pickerRef = useRef(null);

  const results = searchEmoji(query);

  // Focus the search input whenever the picker opens
  useEffect(() => {
    if (open && searchRef.current) {
      searchRef.current.focus();
    }
  }, [open]);

  // Close on Escape key
  useEffect(() => {
    if (!open) return;
    function handleKey(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    function handlePointer(e) {
      if (pickerRef.current && !pickerRef.current.contains(e.target)) {
        // Ignore click on the toggle button itself — App.jsx toggles the state
        onClose();
      }
    }
    // Small delay so the open-toggle click doesn't immediately close the picker
    const id = setTimeout(() => document.addEventListener("pointerdown", handlePointer), 10);
    return () => {
      clearTimeout(id);
      document.removeEventListener("pointerdown", handlePointer);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={pickerRef}
      className="emoji-picker"
      role="dialog"
      aria-label="Emoji picker"
      id="emoji-picker"
    >
      <div className="emoji-picker__search-wrap">
        <label htmlFor="emoji-search" className="visually-hidden">
          Search emoji
        </label>
        <input
          ref={searchRef}
          id="emoji-search"
          type="search"
          className="emoji-picker__search"
          placeholder="Search emoji…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoComplete="off"
          spellCheck={false}
        />
      </div>

      {results.length === 0 ? (
        <p className="emoji-picker__empty">No emoji found for "{query}"</p>
      ) : (
        <div className="emoji-picker__grid" role="listbox" aria-label="Emoji results">
          {results.map(({ char, label }) => (
            <button
              key={char}
              type="button"
              className="emoji-picker__item"
              aria-label={label}
              title={label}
              role="option"
              aria-selected={false}
              onClick={() => {
                onSelect(char);
                setQuery("");
              }}
            >
              {char}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
