import { useMemo, useState } from 'react';
import { Check, QrCode, Search, Trash2, X } from 'lucide-react';
import { BottomActionBar } from '../../../components/BottomActionBar/BottomActionBar';
import { RoleDetailModal } from '../../../components/RoleDetailModal/RoleDetailModal';
import { RoleListItem } from '../../../components/RoleListItem/RoleListItem';
import { ROLES } from '../../../data/roles';
import {
  EDITION_TAG_LABELS,
  EDITION_TAG_ORDER,
  FACTION_ORDER,
  type FactionName,
  type Role,
  type RoleEditionTag,
  type RoleQuantities,
} from '../../../types/role';
import { normalizeSearchText } from '../../../utils/text';
import { calculateDeckStats } from '../../../utils/validation';
import styles from './SetupScreen.module.css';

interface SetupScreenProps {
  quantities: RoleQuantities;
  offlineQrEnabled: boolean;
  onToggleOfflineQr: (enabled: boolean) => void;
  validationError: string | null;
  onIncrement: (roleId: string) => void;
  onDecrement: (roleId: string) => void;
  onClearSelections: () => void;
  onStartDealing: () => void;
}

function toggleSelection<T>(current: T[], item: T): T[] {
  return current.includes(item)
    ? current.filter((existing) => existing !== item)
    : [...current, item];
}

export function SetupScreen({
  quantities,
  offlineQrEnabled,
  onToggleOfflineQr,
  validationError,
  onIncrement,
  onDecrement,
  onClearSelections,
  onStartDealing,
}: SetupScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFactions, setSelectedFactions] = useState<FactionName[]>([]);
  const [selectedEditions, setSelectedEditions] = useState<RoleEditionTag[]>(
    [],
  );
  const [inspectingRole, setInspectingRole] = useState<Role | null>(null);

  const stats = useMemo(() => calculateDeckStats(quantities, ROLES), [quantities]);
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
    <section className={styles.container} aria-label="Thiết lập bộ bài">
      <div className={styles.hero}>
        <h1 className={styles.title}>Thiết lập bộ bài</h1>
        <p className={styles.lead}>
          Chọn nhân vật và số lượng thẻ bài. Nhấn vào ảnh hoặc tên nhân vật để xem chi tiết chức năng.
        </p>

        <div className={styles.statsGrid}>
          <div className={styles.statBox}>
            <strong className={styles.statNumber}>
              {String(stats.totalCards).padStart(2, '0')}
            </strong>
            <span className={styles.statLabel}>Người chơi</span>
          </div>
          <div className={styles.statBox}>
            <strong className={styles.statNumber}>
              {String(stats.totalCards).padStart(2, '0')}
            </strong>
            <span className={styles.statLabel}>Lá bài đã chọn</span>
          </div>
          <div className={styles.statBox}>
            <strong className={styles.statNumber}>
              {String(stats.selectedRoleTypes).padStart(2, '0')}
            </strong>
            <span className={styles.statLabel}>Loại vai trò</span>
          </div>
        </div>

        <div className={styles.factionRow} aria-label="Số lượng bài theo phe">
          {FACTION_ORDER.map((faction) => (
            <div key={faction} className={styles.factionPill}>
              <span className={styles.factionName}>{faction}</span>
              <strong className={styles.factionCount}>
                {stats.byFaction[faction]}
              </strong>
            </div>
          ))}
        </div>

        <label className={styles.qrOption}>
          <input
            type="checkbox"
            className={styles.qrCheckbox}
            checked={offlineQrEnabled}
            onChange={(event) => onToggleOfflineQr(event.target.checked)}
          />
          <span className={styles.qrOptionText}>
            <span className={styles.qrOptionTitle}>
              <QrCode size={15} aria-hidden="true" />
              <span>Sinh QR offline</span>
            </span>
            <span className={styles.qrOptionDesc}>
              Tạo mã QR riêng cho từng lá bài để người chơi quét và tự xem/ẩn trên điện thoại của mình.
            </span>
          </span>
        </label>
      </div>

      <div className={styles.controls}>
        <div className={styles.searchRow}>
          <div className={styles.searchField}>
            <Search size={16} className={styles.searchIcon} aria-hidden="true" />
            <input
              type="search"
              className={styles.searchInput}
              placeholder="Tìm nhân vật (VD: Tiên Tri, Seer...)"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              aria-label="Tìm kiếm nhân vật"
            />
            {searchQuery && (
              <button
                type="button"
                className={styles.clearInputBtn}
                onClick={() => setSearchQuery('')}
                aria-label="Xóa từ khóa tìm kiếm"
              >
                <X size={15} aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="button"
            className={styles.clearAllBtn}
            disabled={stats.totalCards === 0}
            onClick={onClearSelections}
          >
            <Trash2 size={15} aria-hidden="true" />
            <span>Xóa lựa chọn</span>
          </button>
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

      <div className={styles.listHeader}>
        <h2 className={styles.listTitle}>Danh sách nhân vật ({filteredRoles.length})</h2>
        <span className={styles.listRule}>Dân Làng &amp; Ma Sói không giới hạn</span>
      </div>

      {filteredRoles.length === 0 ? (
        <div className={styles.emptyState}>
          <p>Không tìm thấy nhân vật phù hợp.</p>
          <button
            type="button"
            className={styles.resetFilterBtn}
            onClick={() => {
              setSearchQuery('');
              clearFilters();
            }}
          >
            Hiển thị tất cả nhân vật
          </button>
        </div>
      ) : (
        <div className={styles.rolesList}>
          {filteredRoles.map((role) => (
            <RoleListItem
              key={role.id}
              role={role}
              quantity={quantities[role.id] ?? 0}
              onSelectRole={setInspectingRole}
              onIncrement={onIncrement}
              onDecrement={onDecrement}
            />
          ))}
        </div>
      )}

      <BottomActionBar
        totalCards={stats.totalCards}
        errorMessage={validationError}
        onStartDealing={onStartDealing}
      />

      <RoleDetailModal
        role={inspectingRole}
        onClose={() => setInspectingRole(null)}
      />
    </section>
  );
}
