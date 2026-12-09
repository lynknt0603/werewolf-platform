import type { Role, RoleQuantities } from './role';

export type GamePhase = 'setup' | 'dealing' | 'completed';

/**
 * Trạng thái xem thẻ bài của người chơi hiện tại:
 * - unrevealed: Chưa xem bài (mặt sau)
 * - revealing: Đang xem bài (mặt trước)
 * - hidden: Đã ẩn bài sau khi xem (mặt sau, cho phép xem lại hoặc chuyển lượt)
 */
export type CardViewState = 'unrevealed' | 'revealing' | 'hidden';

export interface CardInstance {
  instanceId: string;
  roleId: string;
  playerNumber: number;
}

export interface DealingProgress {
  currentIndex: number;
  totalPlayers: number;
  currentPlayerNumber: number;
  cardViewState: CardViewState;
}

export interface GameSessionSnapshot {
  phase: GamePhase;
  quantities: RoleQuantities;
  deck: CardInstance[];
  currentIndex: number;
  cardViewState: CardViewState;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  totalCards: number;
}

export type VisibleCardPayload =
  | {
      visible: false;
      playerNumber: number;
      cardViewState: Exclude<CardViewState, 'revealing'>;
    }
  | {
      visible: true;
      playerNumber: number;
      cardViewState: 'revealing';
      instanceId: string;
      role: Role;
    };
