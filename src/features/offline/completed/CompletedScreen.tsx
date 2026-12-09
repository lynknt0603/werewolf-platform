import { CheckCircle2, RotateCcw, SlidersHorizontal } from 'lucide-react';
import styles from './CompletedScreen.module.css';

interface CompletedScreenProps {
  totalPlayers: number;
  onPlayNewGame: () => void;
  onReturnToSetup: () => void;
}

export function CompletedScreen({
  totalPlayers,
  onPlayNewGame,
  onReturnToSetup,
}: CompletedScreenProps) {
  return (
    <section className={styles.screen} aria-label="Hoàn tất chia bài">
      <div className={styles.card}>
        <div className={styles.iconWrap} aria-hidden="true">
          <CheckCircle2 size={44} strokeWidth={1.6} />
        </div>
        <span className={styles.eyebrow}>ĐÊM ĐẦU TIÊN BẮT ĐẦU</span>
        <h1 className={styles.title}>Hoàn tất chia bài</h1>
        <p className={styles.summary}>
          Đã chia xong <strong>{totalPlayers}</strong> lá bài bí mật cho{' '}
          <strong>{totalPlayers}</strong> người chơi. Toàn bộ dữ liệu phân phối
          vai trò đã được xóa khỏi màn hình.
        </p>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.primaryBtn}
            onClick={onPlayNewGame}
          >
            <RotateCcw size={17} aria-hidden="true" />
            <span>Chơi ván mới</span>
          </button>

          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={onReturnToSetup}
          >
            <SlidersHorizontal size={17} aria-hidden="true" />
            <span>Quay về thiết lập</span>
          </button>
        </div>
      </div>
    </section>
  );
}
