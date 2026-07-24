# Chapter 08 — Custom Syntax Highlighting & Markdown Parser
### File Covered: `src/components/MarkdownRenderer.jsx` and `src/components/MarkdownRenderer.module.css`

---

# SECTION 01 — `MarkdownRenderer.jsx`

## File Overview

**Why this file exists:**
AI models return solutions containing rich Markdown text, headers, lists, links, and code blocks (` ```python ... ``` `). `MarkdownRenderer.jsx` safely parses and highlights these solutions.

**What problem it solves:**
Renders raw Markdown text strings into sanitized React DOM components with GitHub Flavored Markdown support (`remarkGfm`), custom typography styling, inline code highlighting (`styles.inlineCode`), and multi-language syntax highlighting using Prism's `oneDark` theme.

---

## Code Walkthrough (`MarkdownRenderer.jsx`)

```javascript
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import styles from './MarkdownRenderer.module.css';

export default function MarkdownRenderer({ content }) {
  return (
    <div className={styles.markdown}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        unwrapDisallowed={true}
        components={{
          code({ node, inline, className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || '');
            const lang = match ? match[1] : '';
            if (!inline && lang) {
              return (
                <SyntaxHighlighter
                  style={oneDark}
                  language={lang}
                  PreTag="div"
                  customStyle={{
                    margin: '12px 0',
                    borderRadius: '10px',
                    fontSize: '13.5px',
                    border: '1px solid rgba(255,255,255,0.08)',
                    background: '#0D1117',
                  }}
                  codeTagProps={{ style: { fontFamily: "'JetBrains Mono', monospace" } }}
                  {...props}
                >
                  {String(children).replace(/\n$/, '')}
                </SyntaxHighlighter>
              );
            }
            if (!inline) {
              return (
                <SyntaxHighlighter style={oneDark} PreTag="div">
                  {String(children).replace(/\n$/, '')}
                </SyntaxHighlighter>
              );
            }
            return (
              <code className={styles.inlineCode} {...props}>
                {children}
              </code>
            );
          },
          h1: ({ children }) => <h1 className={styles.h1}>{children}</h1>,
          h2: ({ children }) => <h2 className={styles.h2}>{children}</h2>,
          p: ({ children }) => <p className={styles.p}>{children}</p>,
          a: ({ href, children }) => (
            <a href={href} className={styles.link} target="_blank" rel="noopener noreferrer">
              {children}
            </a>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
```

---

## Detailed Parsing Logic

1. **`remarkPlugins={[remarkGfm]}`**: Enables support for GitHub Flavored Markdown specs (tables, autolinks, strikethrough).
2. **Custom `code` Component Override**:
   - Differentiates between **multiline code blocks** (`!inline`) and **inline text code** (like `` `const x = 1` ``).
   - Regex `/language-(\w+)/` extracts specified programming language (e.g. `language-python` -> `python`).
   - Block code uses `<SyntaxHighlighter>` with Prism `oneDark` dark-theme colors and `'JetBrains Mono'` font.
   - Inline code uses styled `<span>` with background `rgba(99, 102, 241, 0.12)`.
3. **Security (`rel="noopener noreferrer"`)**: All parsed external hyperlinks (`<a>`) receive `target="_blank"` and `rel="noopener noreferrer"` attributes to prevent tabnabbing security exploits.

---

## Key Takeaways
- `react-markdown` prevents XSS vulnerabilities by parsing Markdown into an Abstract Syntax Tree (AST) rather than using `dangerouslySetInnerHTML`.
- `react-syntax-highlighter` applies language-specific token coloring.
- Custom element overrides map Markdown nodes directly to CSS module styles.
