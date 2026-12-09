import { ArrowRight } from 'lucide-react';
import styles from './BottomActionBar.module.css';

interface BottomActionBarProps {
  totalCards: number;
  errorMessage: string | null;
  onStartDealing: () => void;
}

export function BottomActionBar({
  totalCards,
  errorMessage,
  onStartDealing,
}: BottomActionBarProps) {
  return (
    <div className={styles.bar}>
      <div className={styles.inner}>
        {errorMessage && (
          <p className={styles.error} role="alert">
            {errorMessage}
          </p>
        )}
        <div className={styles.row}>
          <div className={styles.summary}>
            <span className={styles.summaryLabel}>Tổng số lá bài</span>
            <strong className={styles.summaryValue}>{totalCards} lá</strong>
          </div>
          <button
            type="button"
            className={styles.startBtn}
            disabled={totalCards === 0}
            onClick={onStartDealing}
          >
            <span>Bắt đầu chia bài ({totalCards})</span>
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
