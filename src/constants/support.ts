// Public payment instructions. Do not put bank statement data or personal contact data here.
export const SUPPORT_ACCOUNT = {
  recipient: "Petr Vurm",
  accountNumber: "2203531628 / 2010",
  iban: "CZ27 2010 0000 0022 0353 1628",
  bic: "FIOBCZPPXXX",
  currency: "CZK",
  email: "kontakt@petrvurm.cz",
} as const;

export const SUPPORT_TIER_PRICES_CZK = {
  tier1: 150, tier2: 300, tier3: 450, tier4: 750, tier5: 1350,
  tier6: 2250, tier7: 4500, tier8: 9000, tier9: 18000,
} as const;

export type SupportTierId = keyof typeof SUPPORT_TIER_PRICES_CZK;
export const SUPPORT_GOAL_CZK = 7_920_000;
