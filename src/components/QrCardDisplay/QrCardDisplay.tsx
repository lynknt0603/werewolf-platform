import { useEffect, useState } from 'react';
import { Check, Copy, QrCode } from 'lucide-react';
import QRCode from 'qrcode';
import { buildQrCardUrl, isLocalOnlyHost } from '../../utils/qrCardCodec';
import styles from './QrCardDisplay.module.css';

interface QrCardDisplayProps {
  token: string;
  playerNumber: number;
}

export function QrCardDisplay({ token, playerNumber }: QrCardDisplayProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);
  const [copied, setCopied] = useState(false);

  const cardUrl = buildQrCardUrl(token);
  const formattedPlayer = String(playerNumber).padStart(2, '0');
  const localOnly = isLocalOnlyHost();

  useEffect(() => {
    let active = true;
    setHasError(false);

    QRCode.toDataURL(cardUrl, {
      width: 280,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#000000',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) {
          setQrDataUrl(url);
        }
      })
      .catch(() => {
        if (active) {
          setHasError(true);
        }
      });

    return () => {
      active = false;
    };
  }, [cardUrl]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cardUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  };

  return (
    <div className={styles.wrapper} aria-label={`Mã QR của Người chơi ${formattedPlayer}`}>
      <div className={styles.qrFrame}>
        {hasError ? (
          <div className={styles.fallback}>
            <QrCode size={28} aria-hidden="true" />
            <span>Không thể tạo mã QR.</span>
          </div>
        ) : qrDataUrl ? (
          <img
            src={qrDataUrl}
            alt={`Mã QR mở thẻ bài riêng của Người chơi ${formattedPlayer}`}
            className={styles.qrImage}
          />
        ) : (
          <div className={styles.loading}>Đang tạo mã QR...</div>
        )}
      </div>

      <p className={styles.caption}>
        Người chơi <strong>{formattedPlayer}</strong> quét mã bằng điện thoại của mình để mở thẻ bài riêng.
      </p>

      {localOnly && (
        <p className={styles.localHint}>
          Đang chạy trên localhost/127.0.0.1 — mở bằng IP mạng LAN hoặc bản deploy để máy khác quét được.
        </p>
      )}

      <button type="button" className={styles.copyBtn} onClick={handleCopy}>
        {copied ? (
          <>
            <Check size={15} aria-hidden="true" />
            <span>Đã sao chép link thẻ</span>
          </>
        ) : (
          <>
            <Copy size={15} aria-hidden="true" />
            <span>Sao chép link mở bài</span>
          </>
        )}
      </button>
    </div>
  );
}
