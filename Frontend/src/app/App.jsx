import { useState, useRef } from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import ChatInput from '../components/ChatInput';
import LoadingState from '../components/LoadingState';
import ResultsSection from '../components/ResultsSection';
import styles from './App.module.css';
import config from '../config/config';

// Application states
const VIEW = {
  IDLE: 'idle',
  LOADING: 'loading',
  RESULTS: 'results',
  ERROR: 'error',
};

export default function App() {
  const [view, setView] = useState(VIEW.IDLE);
  const [question, setQuestion] = useState('');
  const [data, setData] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const resultsRef = useRef(null);

  const handleSubmit = async (prompt) => {
    setQuestion(prompt);
    setView(VIEW.LOADING);
    setData(null);
    setErrorMsg('');

    try {
      const endpoint = config.apiUrl ? `${config.apiUrl}/api/arena` : '/api/arena';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: prompt }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Server error: ${res.status}`);
      }

      const result = await res.json();
      setData(result);
      setView(VIEW.RESULTS);

      // Scroll results into view
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
      setView(VIEW.ERROR);
    }
  };

  const handleReset = () => {
    setView(VIEW.IDLE);
    setQuestion('');
    setData(null);
    setErrorMsg('');
  };

  const handleRetry = () => {
    if (question) handleSubmit(question);
  };

  const isLoading = view === VIEW.LOADING;

  return (
    <div className={styles.app}>
      {/* Fixed header */}
      <Header />

      {/* Idle view — hero + input centered */}
      {view === VIEW.IDLE && (
        <main className={styles.mainNoScroll}>
          <div className={styles.content}>
            <HeroSection />
            <div className={styles.footer}>
              <ChatInput onSubmit={handleSubmit} loading={false} />
            </div>
          </div>
        </main>
      )}

      {/* Loading view */}
      {view === VIEW.LOADING && (
        <main className={styles.main}>
          <div className={styles.scrollContent}>
            <LoadingState question={question} />
          </div>
          <div className={styles.footer}>
            <ChatInput onSubmit={handleSubmit} loading={true} />
          </div>
        </main>
      )}

      {/* Results view */}
      {view === VIEW.RESULTS && data && (
        <main className={styles.main}>
          <div className={styles.scrollContent} ref={resultsRef}>
            {/* Toolbar: back button + question pill */}
            <div className={styles.resultsToolbar}>
              <button
                id="new-question-btn"
                className={styles.newQuestionBtn}
                onClick={handleReset}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M19 12H5M5 12L12 19M5 12L12 5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                New Question
              </button>
              <div className={styles.questionPill} title={question}>
                {question}
              </div>
            </div>

            <ResultsSection data={data} question={question} />
          </div>

          <div className={styles.footer}>
            <ChatInput onSubmit={handleSubmit} loading={false} />
          </div>
        </main>
      )}

      {/* Error view */}
      {view === VIEW.ERROR && (
        <main className={styles.main}>
          <div className={styles.scrollContent}>
            <div className={styles.errorState}>
              <div className={styles.errorIcon}>⚠️</div>
              <h2 className={styles.errorTitle}>Something went wrong</h2>
              <p className={styles.errorMessage}>{errorMsg}</p>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  id="retry-btn"
                  className={styles.retryBtn}
                  onClick={handleRetry}
                >
                  Try Again
                </button>
                <button
                  id="back-home-btn"
                  className={styles.newQuestionBtn}
                  onClick={handleReset}
                  style={{ padding: '10px 24px' }}
                >
                  New Question
                </button>
              </div>
            </div>
          </div>

          <div className={styles.footer}>
            <ChatInput onSubmit={handleSubmit} loading={false} />
          </div>
        </main>
      )}
    </div>
  );
}
