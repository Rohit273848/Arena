# Chapter 06 — Arena Comparison Grid & Solution Cards
### Files Covered: `src/components/ResultsSection.jsx` and `src/components/SolutionCard.jsx`

---

# SECTION 01 — `ResultsSection.jsx`

## File Overview

**Why this file exists:**
`ResultsSection.jsx` is the primary grid container component rendered when `view === 'results'`.

**What problem it solves:**
It extracts solution strings and judge evaluations from the API payload (`data`), computes the winning model index (`winner`), renders the user question echo bubble, mounts the `PromptCard`, displays a responsive 2-column grid comparing `SolutionCard` 1 (Mistral AI) and `SolutionCard` 2 (Cohere Command), and mounts the `JudgeSection`.

---

## Code Walkthrough (`ResultsSection.jsx`)

```javascript
import PromptCard from './PromptCard';
import SolutionCard from './SolutionCard';
import JudgeSection from './JudgeSection';
import styles from './ResultsSection.module.css';

export default function ResultsSection({ data, question }) {
  const { problem, solution_1, solution_2, judge } = data;
  const winner = judge.solution_1_score >= judge.solution_2_score ? 1 : 2;

  return (
    <div className={styles.container}>
      <div className={styles.questionBubble}>
        <div className={styles.questionAvatar}>You</div>
        <div className={styles.questionText}>{question}</div>
      </div>

      <div className={styles.block}>
        <div className={styles.sectionLabel}>
          <span className={styles.dot} style={{ background: '#6366F1' }}></span>
          Generated Prompt
        </div>
        <PromptCard prompt={problem} />
      </div>

      <div className={styles.block}>
        <div className={styles.sectionLabel}>
          <span className={styles.dot} style={{ background: '#22C55E' }}></span>
          AI Solutions
        </div>
        <div className={styles.solutionsGrid}>
          <SolutionCard number={1} content={solution_1} isWinner={winner === 1} />
          <SolutionCard number={2} content={solution_2} isWinner={winner === 2} />
        </div>
      </div>

      <JudgeSection judge={judge} />
    </div>
  );
}
```

### Key Logic & Winner Calculation:
- `const winner = judge.solution_1_score >= judge.solution_2_score ? 1 : 2;`: Compares numerical judge scores out of 10. If Mistral (solution 1) scores equal to or higher than Cohere (solution 2), Model 1 is designated the winner; otherwise Model 2 wins.
- Passes `isWinner={winner === 1}` and `isWinner={winner === 2}` to the respective solution cards to highlight the winning model with a golden trophy badge and glowing accent border.

---

# SECTION 02 — `SolutionCard.jsx` & `SolutionCard.module.css`

## File Overview

**Why this file exists:**
`SolutionCard.jsx` renders an individual AI model solution panel containing header controls, a trophy badge if won, copy-to-clipboard functionality, expand/collapse height toggle, and full markdown rendering via `MarkdownRenderer`.

---

## Code Walkthrough (`SolutionCard.jsx`)

```javascript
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
      /* clipboard unavailable */
    }
  };

  return (
    <div className={`${styles.card} ${isWinner ? styles.winner : ''} ${expanded ? styles.expanded : ''}`}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.aiBadge}>🤖</div>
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
          <button className={styles.actionBtn} onClick={() => setExpanded(!expanded)}>...</button>
          <button className={`${styles.actionBtn} ${copied ? styles.copied : ''}`} onClick={handleCopy}>...</button>
        </div>
      </div>

      <div className={styles.content}>
        <MarkdownRenderer content={content} />
      </div>
    </div>
  );
}
```

---

## State Explanation

| State Variable | Type | Initial Value | Updated By | Description |
|---|---|---|---|---|
| `copied` | `boolean` | `false` | `handleCopy()` | Temporarily set to `true` for 2 seconds to show a green checkmark icon when text is copied to clipboard. |
| `expanded` | `boolean` | `false` | `setExpanded(!expanded)` | Removes `max-height: 480px` constraint on card body when `true`, allowing full solution viewing. |

---

## Styling Explanation (`SolutionCard.module.css`)

- **`.winner`**: Adds a golden amber glow border (`border-color: rgba(245, 158, 11, 0.35)`) and continuous pulse animation (`@keyframes winner-glow`).
- **`.content` vs `.expanded .content`**:
  - Default `.content`: Limits height to `max-height: 480px` with vertical scrolling (`overflow-y: auto`).
  - Expanded `.content`: Sets `max-height: none`, displaying full text inline.

---

## Key Takeaways
- `ResultsSection` dynamically calculates the winner index and distributes props to child cards.
- `navigator.clipboard.writeText` provides native async copy functionality without external packages.
- CSS classes combine conditionally using template literals (`${styles.card} ${isWinner ? styles.winner : ''}`).
