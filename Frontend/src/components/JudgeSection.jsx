import styles from './JudgeSection.module.css';

function ScoreBar({ label, score, color, isWinner }) {
  const pct = (score / 10) * 100;
  return (
    <div className={`${styles.scoreBlock} ${isWinner ? styles.scoreWinner : ''}`}>
      <div className={styles.scoreHeader}>
        <span className={styles.scoreLabel}>{label}</span>
        <span className={`${styles.scoreValue} ${isWinner ? styles.scoreValueWinner : ''}`}>
          {score.toFixed(1)}<span className={styles.scoreDenom}>/10</span>
        </span>
      </div>
      <div className={styles.progressTrack}>
        <div
          className={`${styles.progressFill} ${isWinner ? styles.progressFillWinner : styles.progressFillRunner}`}
          style={{ width: `${pct}%` }}
        ></div>
      </div>
    </div>
  );
}

const MODEL_NAMES = {
  1: 'Mistral AI',
  2: 'Cohere',
};

export default function JudgeSection({ judge }) {
  const { solution_1_score, solution_2_score, solution_1_reasoning, solution_2_reasoning } = judge;
  const winner = solution_1_score >= solution_2_score ? 1 : 2;

  return (
    <div className={styles.section} id="judge-section">
      <div className={styles.sectionLabel}>
        <span className={styles.sectionLabelDot}></span>
        AI Judge Verdict
      </div>

      <div className={styles.card}>
        {/* Winner Banner */}
        <div className={styles.winnerBanner}>
          <div className={styles.trophyIcon}>🏆</div>
          <div className={styles.winnerInfo}>
            <div className={styles.winnerTitle}>Winner</div>
            <div className={styles.winnerName}>{MODEL_NAMES[winner]}</div>
          </div>
          <div className={styles.scoreDiff}>
            +{Math.abs(solution_1_score - solution_2_score).toFixed(1)} pts advantage
          </div>
        </div>

        {/* Scores */}
        <div className={styles.scores}>
          <ScoreBar
            label={MODEL_NAMES[1]}
            score={solution_1_score}
            isWinner={winner === 1}
          />
          <ScoreBar
            label={MODEL_NAMES[2]}
            score={solution_2_score}
            isWinner={winner === 2}
          />
        </div>

        {/* Reasoning */}
        <div className={styles.reasoningGrid}>
          <div className={`${styles.reasoningCard} ${winner === 1 ? styles.reasoningWinner : ''}`}>
            <div className={styles.reasoningHeader}>
              {winner === 1 && <span className={styles.reasoningCrown}>👑</span>}
              <h4 className={styles.reasoningTitle}>{MODEL_NAMES[1]} Reasoning</h4>
              <span className={styles.reasoningScore}>{solution_1_score.toFixed(1)}/10</span>
            </div>
            <p className={styles.reasoningText}>{solution_1_reasoning}</p>
          </div>

          <div className={`${styles.reasoningCard} ${winner === 2 ? styles.reasoningWinner : ''}`}>
            <div className={styles.reasoningHeader}>
              {winner === 2 && <span className={styles.reasoningCrown}>👑</span>}
              <h4 className={styles.reasoningTitle}>{MODEL_NAMES[2]} Reasoning</h4>
              <span className={styles.reasoningScore}>{solution_2_score.toFixed(1)}/10</span>
            </div>
            <p className={styles.reasoningText}>{solution_2_reasoning}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
