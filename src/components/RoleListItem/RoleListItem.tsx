import type { Role } from '../../types/role';
import { CardImage } from '../CardImage/CardImage';
import { EditionTagBadge } from '../EditionTagBadge/EditionTagBadge';
import { FactionBadge } from '../FactionBadge/FactionBadge';
import { QuantitySelector } from '../QuantitySelector/QuantitySelector';
import styles from './RoleListItem.module.css';

interface RoleListItemProps {
  role: Role;
  quantity: number;
  locked?: boolean;
  onSelectRole: (role: Role) => void;
  onIncrement: (roleId: string) => void;
  onDecrement: (roleId: string) => void;
}

export function RoleListItem({
  role,
  quantity,
  locked = false,
  onSelectRole,
  onIncrement,
  onDecrement,
}: RoleListItemProps) {
  const isSelected = quantity > 0;
  const isWolf = role.faction === 'Phe Ma Sói';

  return (
    <article
      className={`${styles.item} ${isSelected ? styles.selected : ''} ${
        isWolf && isSelected ? styles.selectedWolf : ''
      }`}
    >
      <button
        type="button"
        className={styles.previewButton}
        onClick={() => onSelectRole(role)}
        aria-label={`Xem chi tiết ${role.name} (${role.englishName})`}
      >
        <span className={styles.thumb}>
          <CardImage
            src={role.image}
            alt={role.name}
            englishName={role.englishName}
            lazy
          />
        </span>
        <span className={styles.meta}>
          <span className={styles.nameRow}>
            <strong className={styles.name}>{role.name}</strong>
          </span>
          <span className={styles.subRow}>
            <span className={styles.en}>{role.englishName}</span>
            <FactionBadge faction={role.faction} compact />
            {role.tags.map((tag) => (
              <EditionTagBadge key={tag} tag={tag} compact />
            ))}
          </span>
        </span>
      </button>

      <QuantitySelector
        roleName={role.name}
        value={quantity}
        maxQuantity={role.maxQuantity}
        disabled={locked}
        onDecrement={() => onDecrement(role.id)}
        onIncrement={() => onIncrement(role.id)}
      />
    </article>
  );
}
