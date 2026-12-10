import { ChevronDown, Lightbulb } from 'lucide-react';
import type { Role } from '../../types/role';
import { CardImage } from '../CardImage/CardImage';
import { EditionTagBadge } from '../EditionTagBadge/EditionTagBadge';
import { FactionBadge } from '../FactionBadge/FactionBadge';
import styles from './RoleCard.module.css';

interface RoleCardProps {
  role: Role;
}

interface RoleCardTipsProps {
  role: Role;
  isOpen: boolean;
  onToggle: () => void;
  panelId?: string;
}

export function RoleCardArtwork({ role }: RoleCardProps) {
  return (
    <div className={styles.artworkWrap}>
      <CardImage
        src={role.image}
        alt={role.name}
        englishName={role.englishName}
      />
    </div>
  );
}

export function RoleCardSummary({ role }: RoleCardProps) {
  return (
    <div className={styles.summary}>
      <div className={styles.header}>
        <div className={styles.titleBlock}>
          <h3 className={styles.name}>{role.name}</h3>
          <p className={styles.english}>{role.englishName}</p>
        </div>
        <div className={styles.badges}>
          <FactionBadge faction={role.faction} />
          {role.tags.map((tag) => (
            <EditionTagBadge key={tag} tag={tag} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function RoleCardTips({
  role,
  isOpen,
  onToggle,
  panelId = 'role-tips-panel',
}: RoleCardTipsProps) {
  return (
    <div className={styles.tipsSection}>
      <button
        type="button"
        className={`${styles.tipsToggleBtn} ${
          isOpen ? styles.tipsToggleBtnOpen : ''
        }`}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span className={styles.tipsToggleLabel}>
          <Lightbulb size={16} className={styles.tipsIcon} aria-hidden="true" />
          <span>{isOpen ? 'Ẩn tips & chức năng' : 'Xem tips & chức năng'}</span>
        </span>
        <ChevronDown
          size={17}
          className={`${styles.tipsChevron} ${
            isOpen ? styles.tipsChevronOpen : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          id={panelId}
          role="region"
          aria-label={`Tips và chức năng của ${role.name}`}
          className={styles.tipsPanel}
        >
          <p className={styles.description}>{role.description}</p>

          {role.abilities.length > 0 && (
            <div className={styles.block}>
              <div className={styles.blockTitle}>Năng lực</div>
              <ul className={styles.list}>
                {role.abilities.map((ability) => (
                  <li key={ability}>{ability}</li>
                ))}
              </ul>
            </div>
          )}

          {role.notes && role.notes.length > 0 && (
            <div className={styles.block}>
              <div className={styles.blockTitle}>Lưu ý</div>
              <ul className={styles.notesList}>
                {role.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function RoleCard({ role }: RoleCardProps) {
  return (
    <article className={styles.card}>
      <RoleCardArtwork role={role} />
      <RoleCardSummary role={role} />
    </article>
  );
}
