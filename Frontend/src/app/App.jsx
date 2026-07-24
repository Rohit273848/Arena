import { useState, useRef, useEffect } from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import ChatInput from '../components/ChatInput';
import LoadingState from '../components/LoadingState';
import ResultsSection from '../components/ResultsSection';
import styles from './App.module.css';

// Mock response for demo when backend isn't available
const MOCK_RESPONSE = {
  problem: `You are an expert programming assistant. The user has asked the following technical question:

"{question}"

Please provide a comprehensive, well-structured solution that:
1. Explains the approach clearly
2. Provides working, production-quality code
3. Discusses time and space complexity
4. Covers edge cases

Format your response using Markdown with proper code blocks.`,
  solution_1: `# Recursive Array Reversal

## Approach

The key insight here is that reversing an array recursively can be broken down into:
- **Base case**: An array with 0 or 1 elements is already reversed
- **Recursive case**: Swap the first and last elements, then recurse on the middle

## Implementation

\`\`\`javascript
function reverseArray(arr, left = 0, right = arr.length - 1) {
  // Base case: pointers have met or crossed
  if (left >= right) return arr;
  
  // Swap elements at left and right pointers
  [arr[left], arr[right]] = [arr[right], arr[left]];
  
  // Recurse on the inner subarray
  return reverseArray(arr, left + 1, right - 1);
}

// Usage examples
const nums = [1, 2, 3, 4, 5];
console.log(reverseArray([...nums])); // [5, 4, 3, 2, 1]
console.log(reverseArray([1]));       // [1]
console.log(reverseArray([]));        // []
console.log(reverseArray([1, 2]));    // [2, 1]
\`\`\`

## Complexity Analysis

| Metric | Value |
|--------|-------|
| **Time Complexity** | O(n/2) → **O(n)** |
| **Space Complexity** | O(n/2) → **O(n)** (call stack) |

## Edge Cases Handled

- ✅ **Empty array** — returns immediately
- ✅ **Single element** — returns unchanged
- ✅ **Even length** — processes all pairs
- ✅ **Odd length** — middle element stays in place

## How It Works

Each recursive call moves the left pointer **right** and the right pointer **left**, swapping elements until they meet in the middle. The recursion tree has a depth of **n/2**.`,

  solution_2: `# Array Reversal via Recursion

## Core Strategy

A functional approach using recursion with array spread operator:

\`\`\`python
def reverse_array(arr):
    """
    Recursively reverse an array.
    
    Args:
        arr: List of elements to reverse
    Returns:
        New list with elements in reversed order
    """
    # Base cases
    if len(arr) == 0:
        return []
    if len(arr) == 1:
        return arr[:]
    
    # Recursive case: last element + reverse of rest
    return [arr[-1]] + reverse_array(arr[:-1])


# Alternative: in-place with index tracking
def reverse_inplace(arr, start=0, end=None):
    if end is None:
        end = len(arr) - 1
    
    if start >= end:
        return arr
    
    arr[start], arr[end] = arr[end], arr[start]
    return reverse_inplace(arr, start + 1, end - 1)

# Tests
print(reverse_array([1, 2, 3, 4, 5]))  # [5, 4, 3, 2, 1]
print(reverse_array([]))               # []
print(reverse_array(['a']))            # ['a']
\`\`\`

## Complexity

- **Time**: O(n) — each element processed once
- **Space**: O(n) — new list created at each level

## When to Use

This approach is clean for **functional programming** style and works well for smaller arrays. For large inputs, consider iterative reversal to avoid stack overflow.

> **Note**: Python has a recursion limit (~1000 calls). Use \`sys.setrecursionlimit()\` or switch to iterative for large arrays.`,

  judge: {
    solution_1_score: 9.2,
    solution_2_score: 8.6,
    solution_1_reasoning: "Solution 1 excels with a clean, in-place JavaScript implementation using dual pointers. The explanation covers complexity analysis thoroughly with a clear table, handles all edge cases explicitly, and demonstrates practical usage with multiple examples. The approach is memory-efficient and production-ready.",
    solution_2_reasoning: "Solution 2 provides a solid Python implementation with both functional and in-place variants. The code is clean and well-documented with docstrings. However, it creates new arrays at each recursive level, increasing space complexity. The note about Python's recursion limit adds important practical context.",
  },
};

async function fetchArenaResponse(question) {
  // Replace this URL with your actual backend endpoint
  const API_URL = import.meta.env.VITE_API_URL || null;
  
  if (!API_URL) {
    // Demo mode: return mock data with the actual question embedded
    await new Promise((resolve) => setTimeout(resolve, 2000));
    return {
      ...MOCK_RESPONSE,
      problem: MOCK_RESPONSE.problem.replace('{question}', question),
    };
  }

  const response = await fetch(`${API_URL}/api/arena`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question }),
  });

  if (!response.ok) {
    throw new Error(`Server error: ${response.status}`);
  }

  return response.json();
}

export default function App() {
  const [state, setState] = useState('idle'); // idle | loading | results | error
  const [question, setQuestion] = useState('');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const contentRef = useRef(null);

  const handleSubmit = async (q) => {
    setQuestion(q);
    setState('loading');
    setError('');
    setData(null);

    try {
      const result = await fetchArenaResponse(q);
      setData(result);
      setState('results');
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
      setState('error');
    }
  };

  const handleReset = () => {
    setState('idle');
    setQuestion('');
    setData(null);
    setError('');
  };

  // Scroll to top of results when they arrive
  useEffect(() => {
    if (state === 'results' && contentRef.current) {
      contentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [state]);

  return (
    <div className={styles.app}>
      <Header />

      <main
        className={state === 'idle' || state === 'error' ? styles.mainNoScroll : styles.main}
        ref={contentRef}
      >
        <div className={styles.content}>
          {/* Idle: Show Hero */}
          {state === 'idle' && <HeroSection />}

          {/* Loading */}
          {state === 'loading' && (
            <div className={styles.scrollContent}>
              <LoadingState question={question} />
            </div>
          )}

          {/* Results */}
          {state === 'results' && data && (
            <div className={styles.scrollContent}>
              <div className={styles.resultsToolbar}>
                <button
                  id="new-question-btn"
                  className={styles.newQuestionBtn}
                  onClick={handleReset}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M19 12H5M12 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  New Question
                </button>
                <div className={styles.questionPill}>{question}</div>
              </div>
              <ResultsSection data={data} question={question} />
            </div>
          )}

          {/* Error */}
          {state === 'error' && (
            <div className={styles.errorState}>
              <div className={styles.errorIcon}>⚠️</div>
              <h3 className={styles.errorTitle}>Something went wrong</h3>
              <p className={styles.errorMessage}>{error}</p>
              <button className={styles.retryBtn} onClick={handleReset}>
                Try Again
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Chat Input — always visible */}
      {(state === 'idle' || state === 'error') && (
        <footer className={styles.footer}>
          <ChatInput onSubmit={handleSubmit} loading={false} />
        </footer>
      )}

      {state === 'loading' && (
        <footer className={styles.footer}>
          <ChatInput onSubmit={() => {}} loading={true} />
        </footer>
      )}
    </div>
  );
}
