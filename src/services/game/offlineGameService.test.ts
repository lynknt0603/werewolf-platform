import { describe, expect, it } from 'vitest';
import { ROLES } from '../../data/roles';
import { fisherYatesShuffle } from '../../utils/shuffle';
import {
  calculateDeckStats,
  clampRoleQuantity,
  sanitizeQuantities,
  validateDeckQuantities,
} from '../../utils/validation';
import { OfflineGameService } from './offlineGameService';

function createEmptyQuantities() {
  return Object.fromEntries(ROLES.map((role) => [role.id, 0]));
}

describe('OfflineGameService & Deck Rules', () => {
  it('cho phép tăng và giảm số lượng Dân Làng không giới hạn riêng', () => {
    const service = new OfflineGameService({
      initialQuantities: createEmptyQuantities(),
    });

    for (let i = 0; i < 12; i += 1) {
      service.adjustRoleQuantity('villager', 1);
    }
    expect(service.getState().quantities.villager).toBe(12);

    service.adjustRoleQuantity('villager', -5);
    expect(service.getState().quantities.villager).toBe(7);
  });

  it('cho phép tăng và giảm số lượng Ma Sói thông thường không giới hạn riêng', () => {
    const service = new OfflineGameService({
      initialQuantities: createEmptyQuantities(),
    });

    for (let i = 0; i < 6; i += 1) {
      service.adjustRoleQuantity('werewolf', 1);
    }
    expect(service.getState().quantities.werewolf).toBe(6);

    service.adjustRoleQuantity('werewolf', -2);
    expect(service.getState().quantities.werewolf).toBe(4);
  });

  it('không cho phép nhân vật đặc biệt giới hạn 1 có số lượng lớn hơn 1 (kể cả biến thể Sói)', () => {
    const service = new OfflineGameService({
      initialQuantities: createEmptyQuantities(),
    });

    const singleCapRoles = ROLES.filter((role) => role.maxQuantity === 1);
    expect(singleCapRoles.length).toBe(ROLES.length - 3);

    for (const role of singleCapRoles) {
      service.adjustRoleQuantity(role.id, 1);
      expect(service.getState().quantities[role.id]).toBe(1);

      // Thử tăng thêm hoặc set trực tiếp lớn hơn 1 đều phải bị chặn ở mức 1
      service.adjustRoleQuantity(role.id, 1);
      expect(service.getState().quantities[role.id]).toBe(1);

      service.setRoleQuantity(role.id, 5);
      expect(service.getState().quantities[role.id]).toBe(1);
    }
  });

  it('Sinh Đôi (mason) chỉ cho chọn cặp 2 lá (0 <-> 2), không thể rút xuống 1', () => {
    const service = new OfflineGameService({
      initialQuantities: createEmptyQuantities(),
    });

    // Tăng từ 0 lên thẳng 2
    service.adjustRoleQuantity('mason', 1);
    expect(service.getState().quantities.mason).toBe(2);

    // Không thể tăng quá 2
    service.adjustRoleQuantity('mason', 1);
    expect(service.getState().quantities.mason).toBe(2);

    // Giảm từ 2 về thẳng 0 (không về 1)
    service.adjustRoleQuantity('mason', -1);
    expect(service.getState().quantities.mason).toBe(0);

    // Set trực tiếp 1 hoặc đọc 1 từ LocalStorage đều bị chặn
    service.setRoleQuantity('mason', 1);
    expect(service.getState().quantities.mason).toBe(0);
    expect(sanitizeQuantities({ mason: 1 }).mason).toBe(0);
    expect(
      validateDeckQuantities({ ...createEmptyQuantities(), mason: 1 }).valid,
    ).toBe(false);
  });

  it('không cho phép số lượng âm qua điều chỉnh state hoặc sanitize LocalStorage', () => {
    const service = new OfflineGameService({
      initialQuantities: createEmptyQuantities(),
    });

    service.adjustRoleQuantity('villager', -1);
    service.setRoleQuantity('werewolf', -10);
    service.setRoleQuantity('seer', -3);

    expect(service.getState().quantities.villager).toBe(0);
    expect(service.getState().quantities.werewolf).toBe(0);
    expect(service.getState().quantities.seer).toBe(0);

    const sanitized = sanitizeQuantities({
      villager: -4,
      werewolf: Number.NaN,
      seer: 9,
      'wolf-cub': -2,
    });
    expect(sanitized.villager).toBe(0);
    expect(sanitized.werewolf).toBe(0);
    expect(sanitized.seer).toBe(1);
    expect(sanitized['wolf-cub']).toBe(0);
  });

  it('tính tổng số bài và số lượng theo từng phe chính xác', () => {
    const quantities = {
      ...createEmptyQuantities(),
      villager: 5,
      seer: 1,
      werewolf: 2,
      'wolf-cub': 1,
      cursed: 1,
      tanner: 1,
    };

    const stats = calculateDeckStats(quantities);
    expect(stats.totalCards).toBe(11);
    expect(stats.selectedRoleTypes).toBe(6);
    expect(stats.byFaction['Phe Dân Làng']).toBe(6);
    expect(stats.byFaction['Phe Ma Sói']).toBe(3);
    expect(stats.byFaction['Đổi Phe']).toBe(1);
    expect(stats.byFaction['Phe Thứ 3']).toBe(1);
  });

  it('không cho phép bắt đầu chia bài khi chưa chọn lá bài nào', () => {
    const service = new OfflineGameService({
      initialQuantities: createEmptyQuantities(),
    });

    const validation = validateDeckQuantities(service.getState().quantities);
    expect(validation.valid).toBe(false);

    const startResult = service.startDealing();
    expect(startResult.valid).toBe(false);
    expect(service.getState().phase).toBe('setup');
  });

  it('xáo bài Fisher-Yates không làm mất hoặc tăng số lượng thẻ', () => {
    const source = ['villager', 'villager', 'werewolf', 'seer', 'witch', 'wolf-cub'];
    const shuffled = fisherYatesShuffle(source, () => 0.42);

    expect(shuffled).toHaveLength(source.length);
    const countMap = (list: string[]) =>
      list.reduce<Record<string, number>>((acc, item) => {
        acc[item] = (acc[item] ?? 0) + 1;
        return acc;
      }, {});
    expect(countMap(shuffled)).toEqual(countMap(source));
  });

  it('mỗi người chơi được cấp đúng một lá bài và không giữ trùng hay thiếu lá', () => {
    const service = new OfflineGameService({
      initialQuantities: {
        ...createEmptyQuantities(),
        villager: 2,
        werewolf: 1,
        seer: 1,
      },
    });

    const result = service.startDealing();
    expect(result.valid).toBe(true);
    expect(service.getState().totalPlayers).toBe(4);

    // Không cho phép sửa bộ bài khi đang chia
    service.adjustRoleQuantity('villager', 1);
    expect(service.getState().quantities.villager).toBe(2);

    const dealtCounts: Record<string, number> = {};
    const seenInstances = new Set<string>();

    for (let i = 0; i < 4; i += 1) {
      expect(service.revealCard()).toBe(true);
      const visible = service.getState().visibleCard;
      expect(visible?.visible).toBe(true);
      if (visible && visible.visible) {
        expect(visible.playerNumber).toBe(i + 1);
        expect(seenInstances.has(visible.instanceId)).toBe(false);
        seenInstances.add(visible.instanceId);
        dealtCounts[visible.role.id] = (dealtCounts[visible.role.id] ?? 0) + 1;
      }
      expect(service.hideCard()).toBe(true);
      expect(service.nextPlayer()).toBe(true);
    }

    expect(dealtCounts).toEqual({
      villager: 2,
      werewolf: 1,
      seer: 1,
    });
  });

  it('xem, ẩn và xem lại không làm thay đổi lá bài của người chơi hiện tại', () => {
    const service = new OfflineGameService({
      initialQuantities: {
        ...createEmptyQuantities(),
        villager: 1,
        werewolf: 1,
        seer: 1,
      },
    });

    service.startDealing();

    // Lần xem đầu tiên
    expect(service.revealCard()).toBe(true);
    const firstReveal = service.getState().visibleCard;
    expect(firstReveal?.visible).toBe(true);

    // Ẩn bài -> không lộ thông tin vai trò trong visibleCard
    expect(service.hideCard()).toBe(true);
    const afterHide = service.getState().visibleCard;
    expect(afterHide?.visible).toBe(false);
    expect(service.getState().cardViewState).toBe('hidden');

    // Xem lại -> phải đúng lá bài ban đầu (cùng instanceId và role.id)
    expect(service.revealCard()).toBe(true);
    const secondReveal = service.getState().visibleCard;
    expect(secondReveal).toEqual(firstReveal);
  });

  it('không được chuyển người khi chưa xem và ẩn bài', () => {
    const service = new OfflineGameService({
      initialQuantities: {
        ...createEmptyQuantities(),
        villager: 2,
      },
    });

    service.startDealing();

    // Đang úp ban đầu -> không thể chuyển người
    expect(service.nextPlayer()).toBe(false);
    expect(service.getState().currentIndex).toBe(0);

    // Đang mở bài (chưa ẩn) -> không thể chuyển người
    expect(service.revealCard()).toBe(true);
    expect(service.nextPlayer()).toBe(false);
    expect(service.getState().currentIndex).toBe(0);

    // Đã ẩn bài -> cho phép chuyển người
    expect(service.hideCard()).toBe(true);
    expect(service.nextPlayer()).toBe(true);
    expect(service.getState().currentIndex).toBe(1);
  });

  it('người chơi tiếp theo luôn nhận bài ở trạng thái úp', () => {
    const service = new OfflineGameService({
      initialQuantities: {
        ...createEmptyQuantities(),
        villager: 2,
        werewolf: 1,
      },
    });

    service.startDealing();
    service.revealCard();
    service.hideCard();
    service.nextPlayer();

    const state = service.getState();
    expect(state.phase).toBe('dealing');
    expect(state.currentIndex).toBe(1);
    expect(state.cardViewState).toBe('unrevealed');
    expect(state.visibleCard).toEqual({
      visible: false,
      playerNumber: 2,
      cardViewState: 'unrevealed',
    });
  });

  it('cho phép quay lại người chơi trước khi bài đang úp và luôn giữ lá bài ở trạng thái úp', () => {
    const service = new OfflineGameService({
      initialQuantities: {
        ...createEmptyQuantities(),
        villager: 1,
        werewolf: 1,
        seer: 1,
      },
    });

    service.startDealing();

    // Người chơi 1 không thể quay lại người trước
    expect(service.getState().canGoPreviousPlayer).toBe(false);
    expect(service.previousPlayer()).toBe(false);

    // Người chơi 1 xem -> ẩn -> chuyển sang người chơi 2
    expect(service.revealCard()).toBe(true);
    const player1Card = service.getState().visibleCard;
    expect(service.hideCard()).toBe(true);
    expect(service.nextPlayer()).toBe(true);

    // Người chơi 2 đang mở bài -> không được quay lại khi chưa ẩn
    expect(service.getState().canGoPreviousPlayer).toBe(true);
    expect(service.revealCard()).toBe(true);
    expect(service.getState().canGoPreviousPlayer).toBe(false);
    expect(service.previousPlayer()).toBe(false);

    // Người chơi 2 ẩn bài -> quay lại người chơi 1 thành công và bài luôn úp
    expect(service.hideCard()).toBe(true);
    expect(service.previousPlayer()).toBe(true);

    const backToPlayer1 = service.getState();
    expect(backToPlayer1.currentIndex).toBe(0);
    expect(backToPlayer1.cardViewState).toBe('unrevealed');
    expect(backToPlayer1.visibleCard).toEqual({
      visible: false,
      playerNumber: 1,
      cardViewState: 'unrevealed',
    });
    expect(backToPlayer1.hasViewedCurrentPlayer).toBe(true);
    expect(backToPlayer1.canAdvancePlayer).toBe(true);

    // Xem lại vẫn đúng lá bài ban đầu của Người chơi 1
    expect(service.revealCard()).toBe(true);
    expect(service.getState().visibleCard).toEqual(player1Card);
    expect(service.hideCard()).toBe(true);

    // Đi tiếp sang người chơi 2 vẫn nhớ người chơi 2 đã xem trước đó
    expect(service.nextPlayer()).toBe(true);
    expect(service.getState().currentIndex).toBe(1);
    expect(service.getState().cardViewState).toBe('unrevealed');
    expect(service.getState().canAdvancePlayer).toBe(true);
  });

  it('kết thúc chia bài khi tất cả người chơi đã nhận bài và xóa dữ liệu phân phối', () => {
    const service = new OfflineGameService({
      initialQuantities: {
        ...createEmptyQuantities(),
        villager: 2,
      },
    });

    service.startDealing();

    for (let i = 0; i < 2; i += 1) {
      service.revealCard();
      service.hideCard();
      service.nextPlayer();
    }

    const completedState = service.getState();
    expect(completedState.phase).toBe('completed');
    expect(completedState.totalPlayers).toBe(2);
    expect(completedState.visibleCard).toBeNull();
  });

  it('reset game state chính xác về màn hình thiết lập', () => {
    const service = new OfflineGameService({
      initialQuantities: {
        ...createEmptyQuantities(),
        villager: 3,
        werewolf: 1,
      },
    });

    service.startDealing();
    service.revealCard();
    service.resetToSetup();

    const state = service.getState();
    expect(state.phase).toBe('setup');
    expect(state.currentIndex).toBe(0);
    expect(state.totalPlayers).toBe(0);
    expect(state.cardViewState).toBe('unrevealed');
    expect(state.visibleCard).toBeNull();
    expect(state.quantities.villager).toBe(3);
    expect(state.quantities.werewolf).toBe(1);

    // Đảm bảo clampRoleQuantity không nhận giá trị thập phân
    const seer = ROLES.find((r) => r.id === 'seer')!;
    expect(clampRoleQuantity(seer, 1.8)).toBe(1);
  });
});
