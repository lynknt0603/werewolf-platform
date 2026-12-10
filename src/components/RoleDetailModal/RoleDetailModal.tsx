import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { Role } from '../../types/role';
import { CardImage } from '../CardImage/CardImage';
import { EditionTagBadge } from '../EditionTagBadge/EditionTagBadge';
import { FactionBadge } from '../FactionBadge/FactionBadge';
import styles from './RoleDetailModal.module.css';

interface RoleDetailModalProps {
  role: Role | null;
  onClose: () => void;
}

export function RoleDetailModal({ role, onClose }: RoleDetailModalProps) {
  useEffect(() => {
    if (!role) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [role, onClose]);

  if (!role) {
    return null;
  }

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby="role-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className={styles.sheet}>
        <div className={styles.topBar}>
          <span className={styles.topLabel}>Chi tiết nhân vật</span>
          <button
            type="button"
            className={styles.closeIconBtn}
            onClick={onClose}
            aria-label="Đóng chi tiết nhân vật"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.body}>
          <div className={styles.cardFrame}>
            <CardImage
              src={role.image}
              alt={role.name}
              englishName={role.englishName}
            />
          </div>

          <div className={styles.infoHeader}>
            <div>
              <h2 id="role-modal-title" className={styles.title}>
                {role.name}
              </h2>
              <p className={styles.english}>{role.englishName}</p>
            </div>
            <div className={styles.badges}>
              <FactionBadge faction={role.faction} />
              {role.tags.map((tag) => (
                <EditionTagBadge key={tag} tag={tag} />
              ))}
            </div>
          </div>

          <p className={styles.description}>{role.description}</p>

          {role.abilities.length > 0 && (
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Chức năng &amp; Năng lực</h3>
              <ul className={styles.list}>
                {role.abilities.map((ability) => (
                  <li key={ability}>{ability}</li>
                ))}
              </ul>
            </div>
          )}

          {role.notes && role.notes.length > 0 && (
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Lưu ý khi chơi</h3>
              <ul className={styles.list}>
                {role.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className={styles.footer}>
          <button type="button" className={styles.closeBtn} onClick={onClose}>
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
}
