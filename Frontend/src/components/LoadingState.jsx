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
