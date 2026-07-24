# Chapter 05 — Skeleton Loader & Animated Loading State
### File Covered: `src/components/LoadingState.jsx` and `src/components/LoadingState.module.css`

---

# SECTION 01 — `LoadingState.jsx`

## File Overview

**Why this file exists:**
`LoadingState.jsx` renders the visual feedback screen during the `LOADING` view state when the frontend is waiting for backend AI responses from `/api/arena`.

**What problem it solves:**
Calling multiple AI APIs can take 5–15 seconds. Without feedback, users assume the app has frozen. `LoadingState.jsx` keeps users engaged by echoing the user's prompt in a chat bubble, displaying dual skeleton loading cards with glowing shimmer animations, and animating bouncing status dots ("AI models are battling it out...").

**When it is rendered:**
Rendered inside `<App />` when `view === 'loading'`.

---

## Code Walkthrough

```javascript
import styles from './LoadingState.module.css';

export default function LoadingState({ question }) {
  return (
    <div className={styles.container}>
      {/* User question bubble */}
      <div className={styles.questionBubble}>
        <div className={styles.questionAvatar}>You</div>
        <div className={styles.questionText}>{question}</div>
      </div>

      {/* Loading cards */}
      <div className={styles.loadingGrid}>
        {[1, 2].map((n) => (
          <div key={n} className={styles.loadingCard}>
            <div className={styles.loadingHeader}>
              <div className={`${styles.skeleton} ${styles.skeletonCircle}`}></div>
              <div className={styles.skeletonBlock}>
                <div className={`${styles.skeleton} ${styles.skeletonLine}`} style={{ width: '40%' }}></div>
                <div className={`${styles.skeleton} ${styles.skeletonLine}`} style={{ width: '25%', height: '10px' }}></div>
              </div>
            </div>
            <div className={styles.loadingBody}>
              {[90, 75, 85, 60, 80, 55].map((w, i) => (
                <div key={i} className={`${styles.skeleton} ${styles.skeletonLine}`} style={{ width: `${w}%`, animationDelay: `${i * 0.1}s` }}></div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className={styles.status}>
        <div className={styles.statusDots}>
          <span></span><span></span><span></span>
        </div>
        <p>AI models are battling it out...</p>
      </div>
    </div>
  );
}
```

---

## Detailed Visual Breakdown

1. **User Prompt Echo (`.questionBubble`)**: Displays a right-aligned chat bubble echoing `{question}`, giving immediate visual confirmation of the submitted query.
2. **Dual Skeleton Cards (`.loadingGrid`)**: Renders two identical card placeholders matching the two solution slots (Mistral & Cohere).
3. **CSS Shimmer Animation (`@keyframes shimmer`)**:
   ```css
   .skeleton {
     background: linear-gradient(90deg, var(--bg-secondary) 25%, var(--bg-tertiary) 50%, var(--bg-secondary) 75%);
     background-size: 200% 100%;
     animation: shimmer 1.5s infinite;
   }
   ```
   Moves a light gradient across the gray placeholders, creating the illusion of real-time data streaming.
4. **Staggered Line Delays (`animationDelay: ${i * 0.1}s`)**: Staggers the wave effect down each line.
5. **Bouncing Dots (`.statusDots span`)**: Uses `@keyframes bounce` with CSS `animation-delay: 0.2s` and `0.4s` to bounce three indicator dots.

---

## Props Explanation

| Prop | Type | Purpose | Required | Example |
|---|---|---|---|---|
| `question` | `string` | User question text string to echo in user avatar bubble | Yes | `"Explain Dijkstra algorithm"` |

---

## Key Takeaways
- Skeleton screens reduce perceived latency compared to plain spinning wheels.
- CSS keyframe shimmers (`@keyframes shimmer`) indicate active background computation.
- Responsive CSS Grid switches from 2 columns on desktop to 1 column on mobile (`@media (max-width: 768px)`).
