import type { Role } from '../../types/role';
import { CardImage } from '../CardImage/CardImage';
import { EditionTagBadge } from '../EditionTagBadge/EditionTagBadge';
import { FactionBadge } from '../FactionBadge/FactionBadge';
import styles from './RoleCard.module.css';

interface RoleCardProps {
  role: Role;
}

export function RoleCard({ role }: RoleCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.artworkWrap}>
        <CardImage
          src={role.image}
          alt={role.name}
          englishName={role.englishName}
        />
      </div>

      <div className={styles.details}>
        <div className={styles.header}>
          <div>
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
    </article>
  );
}
