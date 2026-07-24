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
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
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
