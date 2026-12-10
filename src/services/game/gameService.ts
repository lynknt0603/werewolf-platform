import type {
  CardViewState,
  GamePhase,
  ValidationResult,
  VisibleCardPayload,
} from '../../types/game';
import type { RoleQuantities } from '../../types/role';

export interface GamePublicState {
  phase: GamePhase;
  quantities: RoleQuantities;
  currentIndex: number;
  totalPlayers: number;
  cardViewState: CardViewState;
  visibleCard: VisibleCardPayload | null;
  isQrOpen: boolean;
  canGoPreviousPlayer: boolean;
  canAdvancePlayer: boolean;
  hasViewedCurrentPlayer: boolean;
  currentQrToken: string | null;
}

/**
 * Abstract game service contract shared by offline pass-and-play mode
 * and future online room services (e.g. Supabase).
 */
export interface GameService {
  getState(): GamePublicState;
  setRoleQuantity(roleId: string, quantity: number): void;
  adjustRoleQuantity(roleId: string, delta: number): void;
  clearSelections(): void;
  validateSetup(): ValidationResult;
  startDealing(): ValidationResult;
  revealCard(): boolean;
  hideCard(): boolean;
  openQr(): boolean;
  closeQr(): boolean;
  previousPlayer(): boolean;
  nextPlayer(): boolean;
  resetToSetup(): void;
  startNewDeal(): ValidationResult;
}
