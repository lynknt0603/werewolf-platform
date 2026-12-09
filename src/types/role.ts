export type FactionName = 'Phe Dân Làng' | 'Phe Ma Sói' | 'Đổi Phe' | 'Phe Thứ 3';

export type RoleEditionTag = 'character' | 'ultimate';

export interface Role {
  id: string;
  name: string;
  englishName: string;
  faction: FactionName;
  tags: RoleEditionTag[];
  image: string;
  description: string;
  abilities: string[];
  notes?: string[];
  maxQuantity: number | null;
  quantityStep?: number;
}

export type RoleQuantities = Record<string, number>;

export const FACTION_ORDER: FactionName[] = [
  'Phe Dân Làng',
  'Phe Ma Sói',
  'Đổi Phe',
  'Phe Thứ 3',
];

export const EDITION_TAG_LABELS: Record<RoleEditionTag, string> = {
  character: 'Character',
  ultimate: 'Ultimate',
};

export const EDITION_TAG_ORDER: RoleEditionTag[] = ['character', 'ultimate'];
