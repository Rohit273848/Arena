# Chapter 04 — Controlled Form Handling & Auto-Resizing Textarea
### File Covered: `src/components/ChatInput.jsx` and `src/components/ChatInput.module.css`

---

# SECTION 01 — `ChatInput.jsx`

## File Overview

**Why this file exists:**
`ChatInput.jsx` is the primary interactive user input component of AI Arena.

**What problem it solves:**
It provides a user-friendly, auto-expanding textarea, handles keyboard shortcuts (`Enter` to submit, `Shift+Enter` for newlines), renders curated suggestion chips (`SUGGESTIONS`), and displays a loading spinner when a request is in flight.

**When it is rendered or executed:**
Rendered at the bottom of the viewport in all view states (`IDLE`, `LOADING`, `RESULTS`, `ERROR`).

---

## Code Walkthrough

```javascript
import { useState, useRef, useEffect } from 'react';
import styles from './ChatInput.module.css';

const SUGGESTIONS = [
  'Reverse array using recursion',
  'Binary search implementation',
  'Sort a linked list',
  'Implement a trie data structure',
];

export default function ChatInput({ onSubmit, loading }) {
  const [value, setValue] = useState('');
  const textareaRef = useRef(null);

  const adjustHeight = () => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight, 200) + 'px';
  };

  useEffect(() => {
    adjustHeight();
  }, [value]);

  const handleSubmit = () => {
    const trimmed = value.trim();
    if (!trimmed || loading) return;
    onSubmit(trimmed);
    setValue('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSuggestion = (s) => {
    if (loading) return;
    setValue(s);
    textareaRef.current?.focus();
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.suggestionsRow}>
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            className={styles.chip}
            onClick={() => handleSuggestion(s)}
            disabled={loading}
          >
            {s}
          </button>
        ))}
      </div>

      <div className={styles.inputContainer}>
        <div className={styles.inputBar}>
          <textarea
            ref={textareaRef}
            id="chat-input"
            className={styles.textarea}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask any programming or technical question..."
            rows={1}
            disabled={loading}
          />
          <button
            id="send-button"
            className={`${styles.sendBtn} ${value.trim() && !loading ? styles.sendBtnActive : ''}`}
            onClick={handleSubmit}
            disabled={!value.trim() || loading}
            aria-label="Send message"
          >
            {loading ? (
              <span className={styles.spinner}></span>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">...</svg>
            )}
          </button>
        </div>
        <p className={styles.hint}>
          Press <kbd>Enter</kbd> to send · <kbd>Shift+Enter</kbd> for new line
        </p>
      </div>
    </div>
  );
}
```

---

## Detailed Feature Explanations

### 1. Auto-Resizing Textarea (`adjustHeight`)
- **How it works:**
  1. Sets `textareaRef.current.style.height = 'auto'` to recalculate scrollHeight from baseline.
  2. Measures `ta.scrollHeight` (the exact height needed to fit the current text).
  3. Caps maximum height at `200px` using `Math.min(ta.scrollHeight, 200)`.
- **Trigger:** Runs inside `useEffect` whenever `value` state changes.

### 2. Keyboard Event Handling (`handleKeyDown`)
- Intercepts `Enter` key presses (`e.key === 'Enter'`).
- Checks if `!e.shiftKey` (meaning Shift was NOT held down).
- Prevents default newline insertion via `e.preventDefault()`.
- Triggers `handleSubmit()`.
- If `Shift+Enter` IS pressed, default behavior occurs (inserts a multiline break).

### 3. Curated Suggestion Chips (`SUGGESTIONS`)
- Clicking a suggestion chip sets `value` state and focuses the textarea (`textareaRef.current?.focus()`).

---

## Props Explanation

| Prop | Type | Purpose | Required | Example |
|---|---|---|---|---|
| `onSubmit` | `function` | Callback function invoked with trimmed string payload when user submits input | Yes | `(prompt) => handleSubmit(prompt)` |
| `loading` | `boolean` | Flag indicating backend request state; disables input elements when true | Yes | `true` or `false` |

---

## Hooks Explanation

### `useState`
- `[value, setValue]`: Controls the controlled text string value of `<textarea>`.

### `useRef`
- `textareaRef`: Stores a direct reference to the `<textarea>` DOM node for height recalculation and focusing (`.focus()`).

### `useEffect`
- Runs `adjustHeight()` every time `value` state updates, maintaining accurate container bounds.

---

## Key Takeaways
- Controlled components enforce predictable state flow.
- `scrollHeight` DOM property enables dynamic auto-expanding textareas up to a set `max-height`.
- Keyboard handlers handle accessibility standards (`Enter` to send, `Shift+Enter` for newline).
