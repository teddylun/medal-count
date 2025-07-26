export interface MedalData {
  code: string;
  gold: number;
  silver: number;
  bronze: number;
}

export interface MedalResponse {
  medals: MedalData[];
}

export const SORT_TYPE = {
  GOLD: 'gold',
  SILVER: 'silver',
  BRONZE: 'bronze',
  TOTAL: 'total',
} as const;

export type SortType = (typeof SORT_TYPE)[keyof typeof SORT_TYPE];

export interface CountryWithTotal extends MedalData {
  total: number;
}
