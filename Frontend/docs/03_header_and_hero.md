# Chapter 03 — Header Navigation, Hero Banner, & Collapsible Prompt Card
### Files Covered: `Header.jsx`, `HeroSection.jsx`, `PromptCard.jsx` (and CSS Modules)

---

# SECTION 01 — `Header.jsx` & `Header.module.css`

## File Overview

**Why this file exists:**
`Header.jsx` is the fixed top navigation header displayed across all application views.

**What problem it solves:**
It anchors the application branding (AI Arena logo & subtitle), displays an active real-time status badge ("Live" green pulse dot), and provides visual structural containment at the top of the viewport.

**When it is rendered or executed:**
Always rendered at the top of `<App />`.

---

## Code Walkthrough (`Header.jsx`)

```javascript
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logoArea}>
          <div className={styles.logoIcon}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">...</svg>
          </div>
          <div className={styles.logoText}>
            <span className={styles.logoTitle}>AI Arena</span>
            <span className={styles.logoSubtitle}>Compare AI Models Side by Side</span>
          </div>
        </div>
        <div className={styles.badge}>
          <span className={styles.badgeDot}></span>
          <span>Live</span>
        </div>
      </div>
    </header>
  );
}
```

### Key Elements:
1. **`<header className={styles.header}>`**: Fixed position navigation container with `backdrop-filter: blur(20px)` and glassmorphism styling.
2. **SVG Logo Icon**: Custom gradient-stroked vector logo representing side-by-side AI evaluation waves.
3. **Logo Title Gradient**: Styled via `.logoTitle` with `-webkit-background-clip: text; -webkit-text-fill-color: transparent;` creating a modern purple-to-indigo gradient text effect.
4. **Live Badge Dot (`.badgeDot`)**: Animated dot using CSS keyframe `@keyframes pulse` to convey live backend system availability.

---

# SECTION 02 — `HeroSection.jsx` & `HeroSection.module.css`

## File Overview

**Why this file exists:**
`HeroSection.jsx` is the primary visual hero landing component rendered during the `IDLE` view state.

**What problem it solves:**
It introduces the core value proposition of AI Arena, visually showcases the competing AI models (Mistral AI vs. Cohere Command), and displays feature badges (`Side-by-Side Comparison`, `AI Judge Verdict`, `Detailed Scoring`).

---

## Code Walkthrough (`HeroSection.jsx`)

```javascript
import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <div className={styles.hero}>
      <div className={styles.glowOrb1}></div>
      <div className={styles.glowOrb2}></div>
      ...
      <div className={styles.battleVisualization}>
        <div className={styles.modelCard}>...</div>
        <div className={styles.vsWrapper}>
          <div className={styles.vsOrb}></div>
          <div className={styles.vsBadge}>VS</div>
        </div>
        <div className={`${styles.modelCard} ${styles.modelCard2}`}>...</div>
      </div>
    </div>
  );
}
```

### Key Highlights:
1. **Ambient Background Glow Orbs (`.glowOrb1`, `.glowOrb2`)**: Radial gradients (`radial-gradient(circle, rgba(99, 102, 241, 0.12)...)`) positioned absolutely to produce a modern dark-mode glow effect.
2. **Dynamic Battle Visualization**: Renders model cards for **Mistral AI** (`mistral-medium-latest`) and **Cohere** (`command-a-03-2025`).
3. **Pulsing VS Badge (`.vsBadge`)**: Uses `@keyframes vs-pulse` to create a continuous glowing ring expansion behind the central VS badge.

---

# SECTION 03 — `PromptCard.jsx` & `PromptCard.module.css`

## File Overview

**Why this file exists:**
`PromptCard.jsx` is an interactive accordion component rendered at the top of the `ResultsSection` to display the submitted prompt string formatted with syntax highlighting.

**What problem it solves:**
It allows users to toggle the view of the exact question string sent to both AI models, keeping the results UI clean by defaulting to a collapsed state while making the prompt expandable on demand.

---

## Props Explanation

| Prop | Type | Purpose | Required | Example |
|---|---|---|---|---|
| `prompt` | `string` | The user question text string to display inside the syntax highlighter | Yes | `"Write a binary search in Python"` |

---

## State Explanation

| State Variable | Type | Initial Value | Updated By | Description |
|---|---|---|---|---|
| `open` | `boolean` | `false` | `setOpen(!open)` on button click | Toggles the visibility of the internal `<SyntaxHighlighter>` prompt body. |

---

## Code Walkthrough (`PromptCard.jsx`)

```javascript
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
        <div className={styles.toggleLeft}>...</div>
        <div className={styles.chevron} style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}>
          ...
        </div>
      </button>

      {open && (
        <div className={styles.body}>
          <SyntaxHighlighter
            language="text"
            style={oneDark}
            customStyle={{ margin: 0, borderRadius: '10px', background: '#0D1117' }}
          >
            {prompt}
          </SyntaxHighlighter>
        </div>
      )}
    </div>
  );
}
```

### Component Details:
- **`aria-expanded={open}`**: Accessible attribute indicating toggle state to screen readers.
- **Chevron Rotation**: Inline CSS transform `rotate(180deg)` smoothly turns the arrow icon when opened.
- **`<SyntaxHighlighter>`**: Uses Prism's `oneDark` theme to render code block text with a monospace font (`'JetBrains Mono'`).

---

## Key Takeaways
- `Header` establishes persistent site navigation & live system health.
- `HeroSection` uses CSS animations & ambient lighting for visual appeal.
- `PromptCard` uses controlled boolean state (`open`) for collapsible accordion behavior.
