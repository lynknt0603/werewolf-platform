import { Minus, Plus } from 'lucide-react';
import styles from './QuantitySelector.module.css';

interface QuantitySelectorProps {
  roleName: string;
  value: number;
  maxQuantity: number | null;
  disabled?: boolean;
  onDecrement: () => void;
  onIncrement: () => void;
}

export function QuantitySelector({
  roleName,
  value,
  maxQuantity,
  disabled = false,
  onDecrement,
  onIncrement,
}: QuantitySelectorProps) {
  const isAtMin = value <= 0;
  const isAtMax = maxQuantity !== null && value >= maxQuantity;

  return (
    <div className={styles.counter} aria-label={`Số lượng ${roleName}`}>
      <button
        type="button"
        className={styles.btn}
        aria-label={`Giảm ${roleName}`}
        disabled={disabled || isAtMin}
        onClick={onDecrement}
      >
        <Minus size={16} aria-hidden="true" />
      </button>
      <output className={styles.value} aria-live="polite">
        {value}
      </output>
      <button
        type="button"
        className={styles.btn}
        aria-label={`Tăng ${roleName}`}
        disabled={disabled || isAtMax}
        onClick={onIncrement}
      >
        <Plus size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
