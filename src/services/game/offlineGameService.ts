import { ROLES, createDefaultQuantities } from '../../data/roles';
import type {
  CardInstance,
  CardViewState,
  GamePhase,
  ValidationResult,
  VisibleCardPayload,
} from '../../types/game';
import type { Role, RoleQuantities } from '../../types/role';
import { encodeQrCardToken } from '../../utils/qrCardCodec';
import { fisherYatesShuffle } from '../../utils/shuffle';
import {
  clampRoleQuantity,
  sanitizeQuantities,
  stepRoleQuantity,
  validateDeckQuantities,
} from '../../utils/validation';
import type { GamePublicState, GameService } from './gameService';

export interface OfflineGameServiceOptions {
  roles?: readonly Role[];
  initialQuantities?: RoleQuantities;
  randomFn?: () => number;
}

function createInstanceId(index: number, roleId: string): string {
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    return `${roleId}-${index}-${globalThis.crypto.randomUUID()}`;
  }
  return `${roleId}-${index}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Offline pass-and-play implementation of GameService.
 * Dealt card data lives strictly in memory and is wiped on completion or reset.
 */
export class OfflineGameService implements GameService {
  private readonly roles: readonly Role[];
  private readonly roleMap: Map<string, Role>;
  private readonly randomFn?: () => number;

  private phase: GamePhase = 'setup';
  private quantities: RoleQuantities;
  private deck: CardInstance[] = [];
  private currentIndex = 0;
  private totalPlayers = 0;
  private cardViewState: CardViewState = 'unrevealed';
  private isQrOpen = false;
  private qrOpenedForCurrentPlayer = false;
  private currentQrTokenCache: string | null = null;
  private viewedPlayerIndices = new Set<number>();

  constructor(options: OfflineGameServiceOptions = {}) {
    this.roles = options.roles ?? ROLES;
    this.roleMap = new Map(this.roles.map((role) => [role.id, role]));
    this.randomFn = options.randomFn;
    this.quantities = sanitizeQuantities(
      options.initialQuantities ?? createDefaultQuantities(),
      this.roles,
    );
  }

  getState(): GamePublicState {
    const hasViewedCurrentPlayer =
      this.phase === 'dealing' && this.viewedPlayerIndices.has(this.currentIndex);
    const canGoPreviousPlayer =
      this.phase === 'dealing' &&
      this.currentIndex > 0 &&
      this.cardViewState !== 'revealing';
    const canAdvancePlayer =
      this.phase === 'dealing' &&
      this.cardViewState !== 'revealing' &&
      (this.cardViewState === 'hidden' ||
        this.qrOpenedForCurrentPlayer ||
        hasViewedCurrentPlayer);

    return {
      phase: this.phase,
      quantities: { ...this.quantities },
      currentIndex: this.currentIndex,
      totalPlayers: this.totalPlayers,
      cardViewState: this.cardViewState,
      visibleCard: this.buildVisibleCardPayload(),
      isQrOpen: this.isQrOpen,
      canGoPreviousPlayer,
      canAdvancePlayer,
      hasViewedCurrentPlayer,
      currentQrToken: this.isQrOpen ? this.currentQrTokenCache : null,
    };
  }

  setRoleQuantity(roleId: string, quantity: number): void {
    if (this.phase === 'dealing') {
      return;
    }
    const role = this.roleMap.get(roleId);
    if (!role) {
      return;
    }
    this.quantities = {
      ...this.quantities,
      [roleId]: clampRoleQuantity(role, quantity),
    };
  }

  adjustRoleQuantity(roleId: string, delta: number): void {
    if (this.phase === 'dealing') {
      return;
    }
    const role = this.roleMap.get(roleId);
    if (!role) {
      return;
    }
    const current = this.quantities[roleId] ?? 0;
    this.setRoleQuantity(roleId, stepRoleQuantity(role, current, delta));
  }

  clearSelections(): void {
    if (this.phase === 'dealing') {
      return;
    }
    const cleared: RoleQuantities = {};
    for (const role of this.roles) {
      cleared[role.id] = 0;
    }
    this.quantities = cleared;
  }

  validateSetup(): ValidationResult {
    return validateDeckQuantities(this.quantities, this.roles);
  }

  startDealing(): ValidationResult {
    const validation = this.validateSetup();
    if (!validation.valid) {
      return validation;
    }

    const rawCards: string[] = [];
    for (const role of this.roles) {
      const count = clampRoleQuantity(role, this.quantities[role.id] ?? 0);
      for (let i = 0; i < count; i += 1) {
        rawCards.push(role.id);
      }
    }

    const shuffledRoleIds = fisherYatesShuffle(rawCards, this.randomFn);

    this.deck = shuffledRoleIds.map((roleId, index) => ({
      instanceId: createInstanceId(index + 1, roleId),
      roleId,
      playerNumber: index + 1,
    }));
    this.totalPlayers = this.deck.length;
    this.currentIndex = 0;
    this.cardViewState = 'unrevealed';
    this.isQrOpen = false;
    this.qrOpenedForCurrentPlayer = false;
    this.currentQrTokenCache = null;
    this.viewedPlayerIndices.clear();
    this.phase = 'dealing';

    return validation;
  }

  revealCard(): boolean {
    if (this.phase !== 'dealing') {
      return false;
    }
    if (this.cardViewState === 'revealing') {
      return false;
    }
    if (!this.deck[this.currentIndex]) {
      return false;
    }
    this.isQrOpen = false;
    this.cardViewState = 'revealing';
    return true;
  }

  hideCard(): boolean {
    if (this.phase !== 'dealing' || this.cardViewState !== 'revealing') {
      return false;
    }
    this.cardViewState = 'hidden';
    this.viewedPlayerIndices.add(this.currentIndex);
    return true;
  }

  openQr(): boolean {
    if (this.phase !== 'dealing') {
      return false;
    }
    const card = this.deck[this.currentIndex];
    if (!card) {
      return false;
    }
    if (this.cardViewState === 'revealing') {
      this.cardViewState = 'hidden';
    }
    if (!this.currentQrTokenCache) {
      this.currentQrTokenCache = encodeQrCardToken(card.playerNumber, card.roleId);
    }
    this.isQrOpen = true;
    this.qrOpenedForCurrentPlayer = true;
    this.viewedPlayerIndices.add(this.currentIndex);
    return true;
  }

  closeQr(): boolean {
    if (this.phase !== 'dealing' || !this.isQrOpen) {
      return false;
    }
    this.isQrOpen = false;
    return true;
  }

  previousPlayer(): boolean {
    if (
      this.phase !== 'dealing' ||
      this.currentIndex <= 0 ||
      this.cardViewState === 'revealing'
    ) {
      return false;
    }

    this.currentIndex -= 1;
    this.cardViewState = 'unrevealed';
    this.isQrOpen = false;
    this.qrOpenedForCurrentPlayer = false;
    this.currentQrTokenCache = null;
    return true;
  }

  nextPlayer(): boolean {
    // Allowed once the current player has viewed & hidden their card OR opened their personal QR.
    const canAdvance =
      this.cardViewState !== 'revealing' &&
      (this.cardViewState === 'hidden' ||
        this.qrOpenedForCurrentPlayer ||
        this.viewedPlayerIndices.has(this.currentIndex));
    if (this.phase !== 'dealing' || !canAdvance) {
      return false;
    }

    const nextIndex = this.currentIndex + 1;
    if (nextIndex >= this.deck.length) {
      this.phase = 'completed';
      this.currentIndex = this.totalPlayers;
      this.cardViewState = 'unrevealed';
      this.isQrOpen = false;
      this.qrOpenedForCurrentPlayer = false;
      this.currentQrTokenCache = null;
      this.viewedPlayerIndices.clear();
      // Wipe dealt role assignments from memory once dealing completes.
      this.deck = [];
      return true;
    }

    this.currentIndex = nextIndex;
    this.cardViewState = 'unrevealed';
    this.isQrOpen = false;
    this.qrOpenedForCurrentPlayer = false;
    this.currentQrTokenCache = null;
    return true;
  }

  resetToSetup(): void {
    this.phase = 'setup';
    this.deck = [];
    this.currentIndex = 0;
    this.totalPlayers = 0;
    this.cardViewState = 'unrevealed';
    this.isQrOpen = false;
    this.qrOpenedForCurrentPlayer = false;
    this.currentQrTokenCache = null;
    this.viewedPlayerIndices.clear();
  }

  startNewDeal(): ValidationResult {
    this.deck = [];
    this.currentIndex = 0;
    this.cardViewState = 'unrevealed';
    this.isQrOpen = false;
    this.qrOpenedForCurrentPlayer = false;
    this.currentQrTokenCache = null;
    this.viewedPlayerIndices.clear();
    return this.startDealing();
  }

  private buildVisibleCardPayload(): VisibleCardPayload | null {
    if (this.phase !== 'dealing') {
      return null;
    }
    const card = this.deck[this.currentIndex];
    if (!card) {
      return null;
    }
    if (this.cardViewState !== 'revealing') {
      return {
        visible: false,
        playerNumber: card.playerNumber,
        cardViewState: this.cardViewState,
      };
    }
    const role = this.roleMap.get(card.roleId);
    if (!role) {
      return null;
    }
    return {
      visible: true,
      playerNumber: card.playerNumber,
      cardViewState: 'revealing',
      instanceId: card.instanceId,
      role,
    };
  }
}
