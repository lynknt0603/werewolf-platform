import { ROLE_BY_ID } from '../data/roles';

export interface DecodedQrCard {
  playerNumber: number;
  roleId: string;
}

const QR_HASH_PREFIX = '#qr=';
const OBFUSCATION_SEED = [
  0x5a, 0xa7, 0x3c, 0x91, 0xe4, 0x19, 0x72, 0xc8, 0x4f, 0xb3, 0x26, 0x8d,
];

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(encoded: string): Uint8Array | null {
  try {
    const normalized = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const padLength = (4 - (normalized.length % 4)) % 4;
    const padded = normalized + '='.repeat(padLength);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

function randomSaltByte(): number {
  if (typeof globalThis.crypto?.getRandomValues === 'function') {
    const buf = new Uint8Array(1);
    globalThis.crypto.getRandomValues(buf);
    return buf[0];
  }
  return Math.floor(Math.random() * 256);
}

/**
 * Encodes a player's card into a short opaque URL-safe token so scanning camera
 * previews never expose the role name and identical roles produce distinct QR codes.
 */
export function encodeQrCardToken(
  playerNumber: number,
  roleId: string,
  saltByte: number = randomSaltByte(),
): string {
  const payload = JSON.stringify({ v: 1, p: playerNumber, r: roleId });
  const rawBytes = new TextEncoder().encode(payload);
  const masked = new Uint8Array(rawBytes.length + 1);
  masked[0] = saltByte & 0xff;

  for (let i = 0; i < rawBytes.length; i += 1) {
    const mask =
      (OBFUSCATION_SEED[i % OBFUSCATION_SEED.length] ^
        ((saltByte + i * 31) & 0xff)) &
      0xff;
    masked[i + 1] = rawBytes[i] ^ mask;
  }

  return toBase64Url(masked);
}

/**
 * Decodes and validates an opaque QR token back into playerNumber and roleId.
 */
export function decodeQrCardToken(token: string): DecodedQrCard | null {
  if (!token || typeof token !== 'string') {
    return null;
  }

  const masked = fromBase64Url(token.trim());
  if (!masked || masked.length < 2) {
    return null;
  }

  const saltByte = masked[0];
  const rawBytes = new Uint8Array(masked.length - 1);
  for (let i = 0; i < rawBytes.length; i += 1) {
    const mask =
      (OBFUSCATION_SEED[i % OBFUSCATION_SEED.length] ^
        ((saltByte + i * 31) & 0xff)) &
      0xff;
    rawBytes[i] = masked[i + 1] ^ mask;
  }

  try {
    const json = new TextDecoder().decode(rawBytes);
    const parsed: unknown = JSON.parse(json);
    if (!parsed || typeof parsed !== 'object') {
      return null;
    }
    const candidate = parsed as { v?: unknown; p?: unknown; r?: unknown };
    if (candidate.v !== 1) {
      return null;
    }
    if (
      typeof candidate.p !== 'number' ||
      !Number.isInteger(candidate.p) ||
      candidate.p < 1
    ) {
      return null;
    }
    if (typeof candidate.r !== 'string' || !ROLE_BY_ID[candidate.r]) {
      return null;
    }
    return {
      playerNumber: candidate.p,
      roleId: candidate.r,
    };
  } catch {
    return null;
  }
}

export function buildQrCardUrl(token: string, baseHref?: string): string {
  const href =
    baseHref ??
    (typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://werewolf.local/');
  const cleanBase = href.split('#')[0].split('?')[0];
  return `${cleanBase}${QR_HASH_PREFIX}${token}`;
}

export function extractQrTokenFromHash(hash: string): string | null {
  if (!hash || !hash.startsWith(QR_HASH_PREFIX)) {
    return null;
  }
  const token = hash.slice(QR_HASH_PREFIX.length).trim();
  return token.length > 0 ? token : null;
}

export function isLocalOnlyHost(hostname?: string): boolean {
  const host =
    hostname ?? (typeof window !== 'undefined' ? window.location.hostname : '');
  return host === 'localhost' || host === '127.0.0.1' || host === '::1';
}
