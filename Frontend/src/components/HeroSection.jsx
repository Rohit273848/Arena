import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <div className={styles.hero}>
      <div className={styles.glowOrb1}></div>
      <div className={styles.glowOrb2}></div>
      
      <div className={styles.content}>
        <div className={styles.tagline}>
          <span className={styles.taglineDot}></span>
          Powered by Advanced AI
        </div>
        
        <h1 className={styles.title}>
          The Ultimate
          <span className={styles.titleGradient}> AI Arena</span>
        </h1>
        
        <p className={styles.subtitle}>
          Submit any programming or technical question and watch two elite AI models 
          battle it out. Judge decides the winner.
        </p>

        <div className={styles.battleVisualization}>
          <div className={styles.modelCard}>
            <div className={styles.modelIcon}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="rgba(99,102,241,0.15)"/>
                <circle cx="16" cy="12" r="4" stroke="#6366F1" strokeWidth="2"/>
                <path d="M8 24c0-4.418 3.582-8 8-8s8 3.582 8 8" stroke="#6366F1" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <span className={styles.modelName}>Mistral AI</span>
            <span className={styles.modelLabel}>mistral-medium-latest</span>
            <div className={styles.modelStats}>
              <span className={styles.statBadge}>Precision</span>
              <span className={styles.statBadge}>Speed</span>
            </div>
          </div>

          <div className={styles.vsWrapper}>
            <div className={styles.vsOrb}></div>
            <div className={styles.vsBadge}>VS</div>
          </div>

          <div className={`${styles.modelCard} ${styles.modelCard2}`}>
            <div className={`${styles.modelIcon} ${styles.modelIcon2}`}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="rgba(139,92,246,0.15)"/>
                <path d="M10 16h12M16 10v12" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round"/>
                <rect x="6" y="6" width="20" height="20" rx="4" stroke="#8B5CF6" strokeWidth="1.5"/>
              </svg>
            </div>
            <span className={styles.modelName}>Cohere</span>
            <span className={styles.modelLabel}>command-a-03-2025</span>
            <div className={styles.modelStats}>
              <span className={`${styles.statBadge} ${styles.statBadge2}`}>Depth</span>
              <span className={`${styles.statBadge} ${styles.statBadge2}`}>Context</span>
            </div>
          </div>
        </div>

        <div className={styles.features}>
          <div className={styles.feature}>
            <span className={styles.featureIcon}>⚡</span>
            <span>Side-by-Side Comparison</span>
          </div>
          <div className={styles.feature}>
            <span className={styles.featureIcon}>🏆</span>
            <span>AI Judge Verdict</span>
          </div>
          <div className={styles.feature}>
            <span className={styles.featureIcon}>📊</span>
            <span>Detailed Scoring</span>
          </div>
        </div>
      </div>
    </div>
  );
}
