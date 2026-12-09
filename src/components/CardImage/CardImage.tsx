import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import styles from './CardImage.module.css';

interface CardImageProps {
  src: string;
  alt: string;
  englishName: string;
  className?: string;
  lazy?: boolean;
}

export function CardImage({
  src,
  alt,
  englishName,
  className,
  lazy = false,
}: CardImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${styles.fallback} ${className ?? ''}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff size={20} aria-hidden="true" />
        <span className={styles.fallbackTitle}>{alt}</span>
        <span className={styles.fallbackSub}>{englishName}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={lazy ? 'lazy' : 'eager'}
      decoding="async"
      onError={() => setHasError(true)}
      className={`${styles.image} ${className ?? ''}`}
    />
  );
}
