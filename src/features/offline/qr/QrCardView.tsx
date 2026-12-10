import { useEffect, useState } from 'react';
import { AlertCircle, Eye, EyeOff, Home, RotateCcw } from 'lucide-react';
import { CardBack } from '../../../components/CardBack/CardBack';
import {
  RoleCardArtwork,
  RoleCardSummary,
  RoleCardTips,
} from '../../../components/RoleCard/RoleCard';
import { ROLE_BY_ID } from '../../../data/roles';
import { decodeQrCardToken } from '../../../utils/qrCardCodec';
import styles from './QrCardView.module.css';

interface QrCardViewProps {
  token: string;
  onExitToHome: () => void;
}

export function QrCardView({ token, onExitToHome }: QrCardViewProps) {
  const decoded = decodeQrCardToken(token);
  const role = decoded ? ROLE_BY_ID[decoded.roleId] ?? null : null;

  const [isRevealed, setIsRevealed] = useState(false);
  const [hasViewedOnce, setHasViewedOnce] = useState(false);
  const [isTipsOpen, setIsTipsOpen] = useState(false);

  // Reset visibility when token changes
  useEffect(() => {
    setIsRevealed(false);
    setHasViewedOnce(false);
    setIsTipsOpen(false);
  }, [token]);

  // Collapse tips whenever the card is hidden
  useEffect(() => {
    if (!isRevealed) {
      setIsTipsOpen(false);
    }
  }, [isRevealed]);

  // Privacy guard: auto-hide role when user switches tab or locks phone
  useEffect(() => {
    if (!isRevealed) {
      return;
    }

    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        setIsRevealed(false);
      }
    };
    const handleBlur = () => {
      setIsRevealed(false);
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('blur', handleBlur);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('blur', handleBlur);
    };
  }, [isRevealed]);

  if (!decoded || !role) {
    return (
      <section className={styles.screen} aria-label="Mã QR không hợp lệ">
        <div className={styles.stage}>
          <div className={styles.errorBox}>
            <AlertCircle size={36} aria-hidden="true" />
            <h1 className={styles.title}>Mã QR không hợp lệ</h1>
            <p className={styles.subtitle}>
              Liên kết thẻ bài không đúng hoặc đã bị lỗi. Hãy yêu cầu Quản trò cung cấp lại mã QR.
            </p>
            <button
              type="button"
              className={`${styles.actionBtn} ${styles.secondaryBtn}`}
              onClick={onExitToHome}
            >
              <Home size={17} aria-hidden="true" />
              <span>Về trang chủ</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  const formattedPlayer = String(decoded.playerNumber).padStart(2, '0');

  return (
    <section className={styles.screen} aria-label="Thẻ bài cá nhân từ mã QR">
      <div className={styles.stage}>
        <div className={styles.stageHead}>
          <span className={styles.eyebrow}>THẺ BÀI CÁ NHÂN · QR</span>
          <button
            type="button"
            className={styles.homeBtn}
            onClick={onExitToHome}
          >
            <Home size={14} aria-hidden="true" />
            <span>Trang chủ</span>
          </button>
        </div>

        <header className={styles.header}>
          <h1 className={styles.title}>Người chơi {formattedPlayer}</h1>
          {isRevealed && (
            <p className={styles.subtitle}>
              Ghi nhớ vai trò của bạn rồi bấm Ẩn thẻ bài để tránh người khác nhìn thấy.
            </p>
          )}
          {!isRevealed && hasViewedOnce && (
            <p className={styles.subtitle}>
              Lá bài đã được ẩn an toàn. Bạn có thể mở lại bất cứ lúc nào.
            </p>
          )}
        </header>

        <div className={styles.cardViewport}>
          {isRevealed ? (
            <>
              <RoleCardArtwork role={role} />
              <RoleCardSummary role={role} />
            </>
          ) : (
            <CardBack
              label={
                hasViewedOnce
                  ? `Lá bài của Người chơi ${formattedPlayer} đã được ẩn`
                  : `Lá bài úp của Người chơi ${formattedPlayer}`
              }
            />
          )}
        </div>

        <div className={styles.actions}>
          {isRevealed ? (
            <>
              <button
                type="button"
                className={`${styles.actionBtn} ${styles.primaryBtn}`}
                onClick={() => setIsRevealed(false)}
              >
                <EyeOff size={18} aria-hidden="true" />
                <span>Ẩn thẻ bài</span>
              </button>

              <RoleCardTips
                role={role}
                isOpen={isTipsOpen}
                onToggle={() => setIsTipsOpen((prev) => !prev)}
                panelId="qr-role-tips-panel"
              />
            </>
          ) : (
            <button
              type="button"
              className={`${styles.actionBtn} ${styles.primaryBtn}`}
              onClick={() => {
                setIsRevealed(true);
                setHasViewedOnce(true);
              }}
            >
              {hasViewedOnce ? (
                <>
                  <RotateCcw size={17} aria-hidden="true" />
                  <span>Xem lại thẻ bài</span>
                </>
              ) : (
                <>
                  <Eye size={18} aria-hidden="true" />
                  <span>Xem thẻ bài</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
