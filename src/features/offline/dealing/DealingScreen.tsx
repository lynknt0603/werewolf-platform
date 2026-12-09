import { useState } from 'react';
import { ArrowRight, Eye, EyeOff, QrCode, RotateCcw, X } from 'lucide-react';
import { CardBack } from '../../../components/CardBack/CardBack';
import { QrCardDisplay } from '../../../components/QrCardDisplay/QrCardDisplay';
import { RoleCard } from '../../../components/RoleCard/RoleCard';
import type { CardViewState, VisibleCardPayload } from '../../../types/game';
import styles from './DealingScreen.module.css';

interface DealingScreenProps {
  currentIndex: number;
  totalPlayers: number;
  cardViewState: CardViewState;
  visibleCard: VisibleCardPayload | null;
  offlineQrEnabled: boolean;
  isQrOpen: boolean;
  canAdvancePlayer: boolean;
  currentQrToken: string | null;
  onReveal: () => void;
  onHide: () => void;
  onOpenQr: () => void;
  onCloseQr: () => void;
  onNextPlayer: () => void;
  onCancelDeal: () => void;
}

export function DealingScreen({
  currentIndex,
  totalPlayers,
  cardViewState,
  visibleCard,
  offlineQrEnabled,
  isQrOpen,
  canAdvancePlayer,
  currentQrToken,
  onReveal,
  onHide,
  onOpenQr,
  onCloseQr,
  onNextPlayer,
  onCancelDeal,
}: DealingScreenProps) {
  const [confirmCancel, setConfirmCancel] = useState(false);

  const playerNumber = currentIndex + 1;
  const formattedPlayer = String(playerNumber).padStart(2, '0');
  const isLastPlayer = playerNumber >= totalPlayers;
  const progressPercent =
    totalPlayers > 0 ? Math.round((playerNumber / totalPlayers) * 100) : 0;

  const isRevealing =
    !isQrOpen &&
    cardViewState === 'revealing' &&
    visibleCard !== null &&
    visibleCard.visible;

  const showingQr = offlineQrEnabled && isQrOpen && currentQrToken !== null;
  const nextLabel = isLastPlayer
    ? 'Hoàn tất chia bài'
    : 'Chuyển người chơi tiếp theo';

  return (
    <section className={styles.screen} aria-label="Chia bài cho người chơi">
      <div className={styles.stage}>
        <div className={styles.stageHead}>
          <div className={styles.progressMeta}>
            <span className={styles.eyebrow}>CHIA BÀI BÍ MẬT</span>
            <strong className={styles.progressText}>
              {playerNumber}/{totalPlayers}
            </strong>
          </div>

          {!confirmCancel ? (
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={() => setConfirmCancel(true)}
            >
              Hủy ván
            </button>
          ) : (
            <div className={styles.confirmCancelRow}>
              <button
                type="button"
                className={styles.confirmCancelBtn}
                onClick={() => {
                  setConfirmCancel(false);
                  onCancelDeal();
                }}
              >
                Xác nhận hủy
              </button>
              <button
                type="button"
                className={styles.keepDealingBtn}
                onClick={() => setConfirmCancel(false)}
                aria-label="Tiếp tục chia bài"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <div
          className={styles.progressTrack}
          role="progressbar"
          aria-valuenow={playerNumber}
          aria-valuemin={1}
          aria-valuemax={totalPlayers}
          aria-label={`Tiến độ chia bài ${playerNumber} trên ${totalPlayers}`}
        >
          <div
            className={styles.progressFill}
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <header className={styles.playerHeader}>
          <h1 className={styles.playerTitle}>Người chơi {formattedPlayer}</h1>
          {isRevealing && (
            <p className={styles.instruction}>
              Hãy ghi nhớ vai trò của bạn, sau đó bấm Ẩn thẻ bài.
            </p>
          )}
          {!showingQr && cardViewState === 'hidden' && (
            <p className={styles.instruction}>
              Lá bài đã được ẩn an toàn. Xem lại hoặc chuyển cho người kế tiếp.
            </p>
          )}
        </header>

        <div className={styles.cardViewport}>
          {showingQr ? (
            <QrCardDisplay
              token={currentQrToken}
              playerNumber={playerNumber}
            />
          ) : isRevealing ? (
            <RoleCard role={visibleCard.role} />
          ) : (
            <CardBack
              label={
                cardViewState === 'hidden'
                  ? `Lá bài của Người chơi ${formattedPlayer} đã được ẩn`
                  : `Lá bài úp của Người chơi ${formattedPlayer}`
              }
            />
          )}
        </div>

        <div className={styles.actions}>
          {showingQr && (
            <div className={styles.hiddenActions}>
              <button
                type="button"
                className={`${styles.actionBtn} ${styles.secondaryBtn}`}
                onClick={onCloseQr}
              >
                <EyeOff size={17} aria-hidden="true" />
                <span>Ẩn QR</span>
              </button>
              <button
                type="button"
                className={`${styles.actionBtn} ${styles.primaryBtn}`}
                onClick={onNextPlayer}
              >
                <span>{nextLabel}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          )}

          {!showingQr && cardViewState === 'unrevealed' && (
            <div className={styles.hiddenActions}>
              <button
                type="button"
                className={`${styles.actionBtn} ${
                  canAdvancePlayer ? styles.secondaryBtn : styles.primaryBtn
                }`}
                onClick={onReveal}
              >
                <Eye size={18} aria-hidden="true" />
                <span>Xem thẻ bài</span>
              </button>

              {offlineQrEnabled && (
                <button
                  type="button"
                  className={`${styles.actionBtn} ${styles.secondaryBtn}`}
                  onClick={onOpenQr}
                >
                  <QrCode size={18} aria-hidden="true" />
                  <span>Xem QR</span>
                </button>
              )}

              {canAdvancePlayer && (
                <button
                  type="button"
                  className={`${styles.actionBtn} ${styles.primaryBtn}`}
                  onClick={onNextPlayer}
                >
                  <span>{nextLabel}</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          {!showingQr && cardViewState === 'revealing' && (
            <div className={styles.hiddenActions}>
              <button
                type="button"
                className={`${styles.actionBtn} ${styles.primaryBtn}`}
                onClick={onHide}
              >
                <EyeOff size={18} aria-hidden="true" />
                <span>Ẩn thẻ bài</span>
              </button>

              {offlineQrEnabled && (
                <button
                  type="button"
                  className={`${styles.actionBtn} ${styles.secondaryBtn}`}
                  onClick={onOpenQr}
                >
                  <QrCode size={18} aria-hidden="true" />
                  <span>Xem QR</span>
                </button>
              )}
            </div>
          )}

          {!showingQr && cardViewState === 'hidden' && (
            <div className={styles.hiddenActions}>
              <button
                type="button"
                className={`${styles.actionBtn} ${styles.secondaryBtn}`}
                onClick={onReveal}
              >
                <RotateCcw size={17} aria-hidden="true" />
                <span>Xem lại thẻ bài</span>
              </button>

              {offlineQrEnabled && (
                <button
                  type="button"
                  className={`${styles.actionBtn} ${styles.secondaryBtn}`}
                  onClick={onOpenQr}
                >
                  <QrCode size={18} aria-hidden="true" />
                  <span>Xem QR</span>
                </button>
              )}

              <button
                type="button"
                className={`${styles.actionBtn} ${styles.primaryBtn}`}
                onClick={onNextPlayer}
              >
                <span>{nextLabel}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
