import type { FactionName } from '../../types/role';
import styles from './FactionBadge.module.css';

interface FactionBadgeProps {
  faction: FactionName;
  compact?: boolean;
}

const FACTION_CLASS: Record<FactionName, string> = {
  'Phe Dân Làng': styles.village,
  'Phe Ma Sói': styles.wolf,
  'Đổi Phe': styles.switcher,
  'Phe Thứ 3': styles.third,
};

export function FactionBadge({ faction, compact = false }: FactionBadgeProps) {
  return (
    <span
      className={`${styles.badge} ${FACTION_CLASS[faction]} ${compact ? styles.compact : ''}`}
    >
      {faction}
    </span>
  );
}
