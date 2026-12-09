import { EDITION_TAG_LABELS, type RoleEditionTag } from '../../types/role';
import styles from './EditionTagBadge.module.css';

interface EditionTagBadgeProps {
  tag: RoleEditionTag;
  compact?: boolean;
}

export function EditionTagBadge({
  tag,
  compact = false,
}: EditionTagBadgeProps) {
  return (
    <span
      className={`${styles.tag} ${
        tag === 'character' ? styles.character : styles.ultimate
      } ${compact ? styles.compact : ''}`}
    >
      {EDITION_TAG_LABELS[tag]}
    </span>
  );
}
