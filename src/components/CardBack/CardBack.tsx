import cardBackImg from '../../assets/cards/card-back.jpg';
import styles from './CardBack.module.css';

interface CardBackProps {
  label?: string;
}

export function CardBack({ label = 'Lá bài đang úp' }: CardBackProps) {
  return (
    <div className={styles.card}>
      <img
        src={cardBackImg}
        alt={label}
        className={styles.image}
        decoding="async"
      />
    </div>
  );
}
