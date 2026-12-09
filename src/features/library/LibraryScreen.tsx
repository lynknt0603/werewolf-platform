import { useMemo, useState } from 'react';
import { Check, Search, X } from 'lucide-react';
import { CardImage } from '../../components/CardImage/CardImage';
import { EditionTagBadge } from '../../components/EditionTagBadge/EditionTagBadge';
import { FactionBadge } from '../../components/FactionBadge/FactionBadge';
import { RoleDetailModal } from '../../components/RoleDetailModal/RoleDetailModal';
import { ROLES } from '../../data/roles';
import {
  EDITION_TAG_LABELS,
  EDITION_TAG_ORDER,
  FACTION_ORDER,
  type FactionName,
  type Role,
  type RoleEditionTag,
} from '../../types/role';
import { normalizeSearchText } from '../../utils/text';
import styles from './LibraryScreen.module.css';

function toggleSelection<T>(current: T[], item: T): T[] {
  return current.includes(item)
    ? current.filter((existing) => existing !== item)
    : [...current, item];
}

export function LibraryScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFactions, setSelectedFactions] = useState<FactionName[]>([]);
  const [selectedEditions, setSelectedEditions] = useState<RoleEditionTag[]>(
    [],
  );
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);

  const hasActiveFilters =
    selectedFactions.length > 0 || selectedEditions.length > 0;

  const clearFilters = () => {
    setSelectedFactions([]);
    setSelectedEditions([]);
  };

  const filteredRoles = useMemo(() => {
    const normalizedQuery = normalizeSearchText(searchQuery);
    return ROLES.filter((role) => {
      if (
        selectedFactions.length > 0 &&
        !selectedFactions.includes(role.faction)
      ) {
        return false;
      }
      if (
        selectedEditions.length > 0 &&
        !selectedEditions.some((tag) => role.tags.includes(tag))
      ) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      const vi = normalizeSearchText(role.name);
      const en = normalizeSearchText(role.englishName);
      return vi.includes(normalizedQuery) || en.includes(normalizedQuery);
    });
  }, [searchQuery, selectedFactions, selectedEditions]);

  return (
    <section className={styles.container} aria-label="Thư viện nhân vật">
      <div className={styles.header}>
        <div className={styles.eyebrow}>THƯ VIỆN NHÂN VẬT · {ROLES.length} THẺ BÀI</div>
        <h1 className={styles.title}>Bộ thẻ bài</h1>
        <p className={styles.lead}>
          Tra cứu ảnh thẻ bài thật, phe và chức năng tiếng Việt của toàn bộ nhân vật trong bộ Ultimate Werewolf Deluxe Edition.
        </p>
      </div>

      <div className={styles.controls}>
        <div className={styles.searchField}>
          <Search size={16} className={styles.searchIcon} aria-hidden="true" />
          <input
            type="search"
            className={styles.searchInput}
            placeholder="Tìm theo tên tiếng Việt hoặc tiếng Anh..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            aria-label="Tìm nhân vật trong thư viện"
          />
          {searchQuery && (
            <button
              type="button"
              className={styles.clearBtn}
              onClick={() => setSearchQuery('')}
              aria-label="Xóa từ khóa tìm kiếm"
            >
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className={styles.filters} role="group" aria-label="Lọc theo phiên bản">
          {EDITION_TAG_ORDER.map((tag) => {
            const active = selectedEditions.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                className={`${styles.filterBtn} ${
                  active
                    ? tag === 'ultimate'
                      ? styles.filterActiveUltimate
                      : styles.filterActiveCharacter
                    : ''
                }`}
                aria-pressed={active}
                onClick={() =>
                  setSelectedEditions((prev) => toggleSelection(prev, tag))
                }
              >
                {active && <Check size={13} aria-hidden="true" />}
                <span>{EDITION_TAG_LABELS[tag]}</span>
              </button>
            );
          })}
          {hasActiveFilters && (
            <button
              type="button"
              className={styles.clearFilterBtn}
              onClick={clearFilters}
            >
              <X size={13} aria-hidden="true" />
              <span>Bỏ lọc</span>
            </button>
          )}
        </div>

        <div className={styles.filters} role="group" aria-label="Lọc theo phe">
          {FACTION_ORDER.map((faction) => {
            const active = selectedFactions.includes(faction);
            return (
              <button
                key={faction}
                type="button"
                className={`${styles.filterBtn} ${
                  active ? styles.filterActive : ''
                }`}
                aria-pressed={active}
                onClick={() =>
                  setSelectedFactions((prev) => toggleSelection(prev, faction))
                }
              >
                {active && <Check size={13} aria-hidden="true" />}
                <span>{faction}</span>
              </button>
            );
          })}
        </div>
      </div>

      {filteredRoles.length === 0 ? (
        <div className={styles.emptyState}>
          <p>Không tìm thấy thẻ bài phù hợp.</p>
          <button
            type="button"
            className={styles.resetBtn}
            onClick={() => {
              setSearchQuery('');
              clearFilters();
            }}
          >
            Xem tất cả thẻ bài
          </button>
        </div>
      ) : (
        <div className={styles.grid}>
          {filteredRoles.map((role) => (
            <button
              key={role.id}
              type="button"
              className={styles.cardItem}
              onClick={() => setSelectedRole(role)}
            >
              <div className={styles.artwork}>
                <CardImage
                  src={role.image}
                  alt={role.name}
                  englishName={role.englishName}
                  lazy
                />
              </div>
              <div className={styles.info}>
                <strong className={styles.roleName}>{role.name}</strong>
                <span className={styles.roleEn}>{role.englishName}</span>
                <div className={styles.badgeWrap}>
                  <FactionBadge faction={role.faction} compact />
                  {role.tags.map((tag) => (
                    <EditionTagBadge key={tag} tag={tag} compact />
                  ))}
                </div>
                <p className={styles.desc}>{role.description}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      <RoleDetailModal
        role={selectedRole}
        onClose={() => setSelectedRole(null)}
      />
    </section>
  );
}
