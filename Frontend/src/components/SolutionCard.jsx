import { useState } from 'react';
import MarkdownRenderer from './MarkdownRenderer';
import styles from './SolutionCard.module.css';

const MODEL_LABELS = {
  1: 'Mistral AI',
  2: 'Cohere Command A',
};

export default function SolutionCard({ number, content, isWinner, label = '' }) {
  const modelLabel = label || MODEL_LABELS[number] || `Model ${number}`;
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard not available */
    }
  };

  return (
    <div className={`${styles.card} ${isWinner ? styles.winner : ''} ${expanded ? styles.expanded : ''}`}>
      {/* Card Header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.aiBadge}>
            <span className={styles.aiIcon}>🤖</span>
          </div>
          <div className={styles.titleBlock}>
            <h3 className={styles.title}>Solution {number}</h3>
            {modelLabel && <span className={styles.modelLabel}>{modelLabel}</span>}
          </div>
          {isWinner && (
            <div className={styles.winnerBadge}>
              <span>🏆</span>
              <span>Winner</span>
            </div>
          )}
        </div>

        <div className={styles.actions}>
          <button
            id={`expand-solution-${number}`}
            className={styles.actionBtn}
            onClick={() => setExpanded(!expanded)}
            title={expanded ? 'Collapse' : 'Expand'}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              {expanded ? (
                <path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              ) : (
                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              )}
            </svg>
          </button>
          <button
            id={`copy-solution-${number}`}
            className={`${styles.actionBtn} ${copied ? styles.copied : ''}`}
            onClick={handleCopy}
            title="Copy to clipboard"
          >
            {copied ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M20 6L9 17l-5-5" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" strokeWidth="2"/>
                <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" stroke="currentColor" strokeWidth="2"/>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <MarkdownRenderer content={content} />
      </div>
    </div>
  );
}
