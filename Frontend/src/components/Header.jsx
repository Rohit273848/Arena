import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logoArea}>
          <div className={styles.logoIcon}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="14" cy="14" r="13" stroke="url(#grad)" strokeWidth="2"/>
              <path d="M8 14h4l2-5 2 10 2-5h2" stroke="url(#grad2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <defs>
                <linearGradient id="grad" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#6366F1"/>
                  <stop offset="1" stopColor="#8B5CF6"/>
                </linearGradient>
                <linearGradient id="grad2" x1="6" y1="9" x2="22" y2="19" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#818CF8"/>
                  <stop offset="1" stopColor="#C4B5FD"/>
                </linearGradient>
              </defs>
            </svg>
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
