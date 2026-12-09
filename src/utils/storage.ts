import { ROLES, createDefaultQuantities } from '../data/roles';
import type { Role, RoleQuantities } from '../types/role';
import { sanitizeQuantities } from './validation';

const STORAGE_KEY = 'werewolf.deluxe.deck-setup.v1';
const QR_OPTION_STORAGE_KEY = 'werewolf.deluxe.offline-qr.v1';

/**
 * Loads the last saved deck quantities from LocalStorage.
 * Never stores dealt cards or active game sessions.
 */
export function loadSavedQuantities(roles: readonly Role[] = ROLES): RoleQuantities {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return createDefaultQuantities();
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createDefaultQuantities();
    }
    const parsed: unknown = JSON.parse(raw);
    return sanitizeQuantities(parsed, roles);
  } catch {
    return createDefaultQuantities();
  }
}

/**
 * Persists only the host's deck configuration quantities to LocalStorage.
 */
export function saveQuantities(
  quantities: RoleQuantities,
  roles: readonly Role[] = ROLES,
): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    const sanitized = sanitizeQuantities(quantities, roles);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitized));
  } catch {
    // Ignore quota/storage errors in private browsing modes
  }
}

export function loadOfflineQrEnabled(): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false;
    }
    return window.localStorage.getItem(QR_OPTION_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function saveOfflineQrEnabled(enabled: boolean): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    window.localStorage.setItem(QR_OPTION_STORAGE_KEY, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage errors
  }
}
