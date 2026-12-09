import { describe, expect, it } from 'vitest';
import {
  buildQrCardUrl,
  decodeQrCardToken,
  encodeQrCardToken,
  extractQrTokenFromHash,
} from './qrCardCodec';

describe('qrCardCodec', () => {
  it('mã hóa và giải mã chính xác playerNumber và roleId mà không để lộ tên vai trên URL', () => {
    const token = encodeQrCardToken(3, 'werewolf', 0x42);

    expect(token.toLowerCase()).not.toContain('werewolf');
    expect(decodeQrCardToken(token)).toEqual({
      playerNumber: 3,
      roleId: 'werewolf',
    });
  });

  it('tạo mã QR khác nhau cho cùng một vai trò khi khác salt', () => {
    const tokenA = encodeQrCardToken(1, 'villager', 0x11);
    const tokenB = encodeQrCardToken(1, 'villager', 0x99);

    expect(tokenA).not.toBe(tokenB);
    expect(decodeQrCardToken(tokenA)).toEqual({ playerNumber: 1, roleId: 'villager' });
    expect(decodeQrCardToken(tokenB)).toEqual({ playerNumber: 1, roleId: 'villager' });
  });

  it('trả về null với mã QR lỗi hoặc role không tồn tại', () => {
    expect(decodeQrCardToken('')).toBeNull();
    expect(decodeQrCardToken('not-valid-token-!!!')).toBeNull();
    const badRoleToken = encodeQrCardToken(1, 'non-existent-role', 0x22);
    expect(decodeQrCardToken(badRoleToken)).toBeNull();
  });

  it('tạo và trích xuất URL hash #qr= chính xác', () => {
    const token = encodeQrCardToken(2, 'seer', 0x55);
    const url = buildQrCardUrl(token, 'https://example.com/werewolf/');
    expect(url).toBe(`https://example.com/werewolf/#qr=${token}`);
    expect(extractQrTokenFromHash(`#qr=${token}`)).toBe(token);
    expect(extractQrTokenFromHash('#other=123')).toBeNull();
  });
});
