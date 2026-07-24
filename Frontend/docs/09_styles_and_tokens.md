# Chapter 09 — CSS Design Tokens, Glassmorphic Aesthetics, & Keyframe Animations
### File Covered: `src/index.css`

---

# SECTION 01 — `src/index.css`

## File Overview

**Why this file exists:**
`src/index.css` defines the global design system, typography tokens, color palette, glassmorphism variables, dark mode styles, custom scrollbar rules, and keyframe animation utilities for AI Arena.

**What problem it solves:**
By establishing centralized CSS custom properties (`:root` variables), all component CSS Modules draw from a single, consistent design tokens file, ensuring visual unity across background colors, border radiuses, box shadows, and transitions.

---

## Design Tokens Summary (`:root`)

```css
:root {
  --bg-primary: #0d1423;
  --bg-secondary: #1E293B;
  --bg-tertiary: #263548;
  --accent-primary: #6366F1;
  --accent-primary-glow: rgba(99, 102, 241, 0.35);
  --accent-secondary: #22C55E;
  --accent-warning: #F59E0B;
  --text-primary: #F8FAFC;
  --text-secondary: #94A3B8;
  --text-muted: #64748B;
  --glass-bg: rgba(30, 41, 59, 0.7);
  --glass-border: rgba(255, 255, 255, 0.08);
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
}
```

---

## Global Keyframe Animations Defined

1. **`@keyframes fadeInUp`**: Smoothly slides elements upwards 20px while fading opacity from 0 to 1 upon rendering.
2. **`@keyframes shimmer`**: Animates background gradients horizontally across skeleton elements to simulate active loading states.
3. **`@keyframes pulse-glow`**: Pulsates indigo box shadows for active battle rings.
4. **`@keyframes vs-pulse`**: Scales up the VS badge (`scale(1.05)`) while expanding glowing drop shadows.

---

## Key Takeaways
- CSS Variables enable global design system updates with single-line edits.
- CSS Reset (`* { box-sizing: border-box; margin: 0; padding: 0; }`) eliminates browser-default margin quirks.
- Glassmorphism UI uses translucent RGBA fills and `backdrop-filter: blur()`.
