import { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import styles from './PromptCard.module.css';

export default function PromptCard({ prompt }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.card} id="prompt-card">
      <button
        className={styles.toggle}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        id="toggle-prompt"
      >
        <div className={styles.toggleLeft}>
          <div className={styles.iconWrap}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <polyline points="16 18 22 12 16 6" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <polyline points="8 6 2 12 8 18" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <h3 className={styles.title}>Generated Prompt</h3>
            <p className={styles.subtitle}>The exact prompt sent to both AI models</p>
          </div>
        </div>
        <div className={styles.chevron} style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </button>

      {open && (
        <div className={styles.body}>
          <SyntaxHighlighter
            language="text"
            style={oneDark}
            customStyle={{
              margin: 0,
              borderRadius: '10px',
              fontSize: '13px',
              background: '#0D1117',
              border: '1px solid rgba(255,255,255,0.06)',
              lineHeight: '1.7',
            }}
            codeTagProps={{ style: { fontFamily: "'JetBrains Mono', monospace" } }}
          >
            {prompt}
          </SyntaxHighlighter>
        </div>
      )}
    </div>
  );
}
