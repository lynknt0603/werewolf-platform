import { ROLES } from '../data/roles';
import type { ValidationResult } from '../types/game';
import { FACTION_ORDER, type FactionName, type Role, type RoleQuantities } from '../types/role';

export interface DeckStats {
  totalCards: number;
  selectedRoleTypes: number;
  byFaction: Record<FactionName, number>;
}

/**
 * Returns the maximum allowed quantity for a role based strictly on its maxQuantity property.
 * Only Villager and Werewolf return null (no per-role cap).
 */
export function getRoleMaxQuantity(role: Role): number | null {
  return role.maxQuantity;
}

export function getRoleQuantityStep(role: Role): number {
  return role.quantityStep && role.quantityStep > 1 ? role.quantityStep : 1;
}

/**
 * Clamps a raw numeric input to a valid non-negative integer within the role's limit
 * and step constraints (e.g. Sinh Đôi only allows 0 or 2).
 */
export function clampRoleQuantity(role: Role, rawValue: unknown): number {
  if (typeof rawValue !== 'number' || !Number.isFinite(rawValue)) {
    return 0;
  }
  const integerValue = Math.floor(rawValue);
  const nonNegative = Math.max(0, integerValue);
  const maxQuantity = getRoleMaxQuantity(role);
  const bounded =
    maxQuantity === null ? nonNegative : Math.min(maxQuantity, nonNegative);
  const step = getRoleQuantityStep(role);
  if (step > 1) {
    return Math.floor(bounded / step) * step;
  }
  return bounded;
}

/**
 * Computes the next valid quantity when stepping up or down from the current count.
 */
export function stepRoleQuantity(
  role: Role,
  current: number,
  delta: number,
): number {
  if (delta === 0) {
    return clampRoleQuantity(role, current);
  }
  const step = getRoleQuantityStep(role);
  const effectiveDelta =
    step > 1 ? Math.sign(delta) * Math.max(step, Math.abs(delta)) : delta;
  return clampRoleQuantity(role, current + effectiveDelta);
}

/**
 * Sanitizes an untrusted quantities map (e.g. from LocalStorage) against role rules.
 */
export function sanitizeQuantities(
  raw: unknown,
  roles: readonly Role[] = ROLES,
): RoleQuantities {
  const source =
    raw !== null && typeof raw === 'object' && !Array.isArray(raw)
      ? (raw as Record<string, unknown>)
      : {};

  const sanitized: RoleQuantities = {};
  for (const role of roles) {
    sanitized[role.id] = clampRoleQuantity(role, source[role.id]);
  }
  return sanitized;
}

/**
 * Computes total selected cards, active role count, and breakdown by faction.
 */
export function calculateDeckStats(
  quantities: RoleQuantities,
  roles: readonly Role[] = ROLES,
): DeckStats {
  const byFaction: Record<FactionName, number> = {
    'Phe Dân Làng': 0,
    'Phe Ma Sói': 0,
    'Đổi Phe': 0,
    'Phe Thứ 3': 0,
  };

  let totalCards = 0;
  let selectedRoleTypes = 0;

  for (const role of roles) {
    const count = clampRoleQuantity(role, quantities[role.id] ?? 0);
    if (count > 0) {
      totalCards += count;
      selectedRoleTypes += 1;
      byFaction[role.faction] += count;
    }
  }

  // Ensure all factions exist in deterministic order
  for (const faction of FACTION_ORDER) {
    byFaction[faction] = byFaction[faction] ?? 0;
  }

  return {
    totalCards,
    selectedRoleTypes,
    byFaction,
  };
}

/**
 * Validates deck configuration before shuffling and dealing.
 */
export function validateDeckQuantities(
  quantities: RoleQuantities,
  roles: readonly Role[] = ROLES,
): ValidationResult {
  const errors: string[] = [];
  let totalCards = 0;

  for (const role of roles) {
    const rawCount = quantities[role.id] ?? 0;
    if (typeof rawCount !== 'number' || !Number.isFinite(rawCount) || rawCount < 0) {
      errors.push(`Số lượng của ${role.name} không hợp lệ.`);
      continue;
    }
    if (!Number.isInteger(rawCount)) {
      errors.push(`Số lượng của ${role.name} phải là số nguyên.`);
      continue;
    }
    const maxQuantity = getRoleMaxQuantity(role);
    if (maxQuantity !== null && rawCount > maxQuantity) {
      errors.push(`${role.name} chỉ được chọn tối đa ${maxQuantity} thẻ.`);
      continue;
    }
    const step = getRoleQuantityStep(role);
    if (step > 1 && rawCount % step !== 0) {
      errors.push(`${role.name} phải chọn theo bộ ${step} thẻ.`);
      continue;
    }
    totalCards += rawCount;
  }

  if (totalCards < 1) {
    errors.push('Vui lòng chọn ít nhất 1 lá bài để bắt đầu chia bài.');
  }

  return {
    valid: errors.length === 0,
    errors,
    totalCards,
  };
}
