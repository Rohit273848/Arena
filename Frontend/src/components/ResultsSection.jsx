import PromptCard from './PromptCard';
import SolutionCard from './SolutionCard';
import JudgeSection from './JudgeSection';
import styles from './ResultsSection.module.css';

export default function ResultsSection({ data, question }) {
  const { problem, solution_1, solution_2, judge } = data;
  const winner = judge.solution_1_score >= judge.solution_2_score ? 1 : 2;

  return (
    <div className={styles.container}>
      {/* User question bubble */}
      <div className={styles.questionBubble}>
        <div className={styles.questionAvatar}>You</div>
        <div className={styles.questionText}>{question}</div>
      </div>

      {/* Prompt Section */}
      <div className={styles.block}>
        <div className={styles.sectionLabel}>
          <span className={styles.dot} style={{ background: '#6366F1', boxShadow: '0 0 8px rgba(99,102,241,0.6)' }}></span>
          Generated Prompt
        </div>
        <PromptCard prompt={problem} />
      </div>

      {/* Solutions */}
      <div className={styles.block}>
        <div className={styles.sectionLabel}>
          <span className={styles.dot} style={{ background: '#22C55E', boxShadow: '0 0 8px rgba(34,197,94,0.6)' }}></span>
          AI Solutions
        </div>
        <div className={styles.solutionsGrid}>
          <SolutionCard
            number={1}
            content={solution_1}
            isWinner={winner === 1}
          />
          <SolutionCard
            number={2}
            content={solution_2}
            isWinner={winner === 2}
          />
        </div>
      </div>

      {/* Judge */}
      <JudgeSection judge={judge} />
    </div>
  );
}
