import type { SupportTierId } from "../constants/support";

/**
 * PUBLIC data: only manually reconciled, received contributions.
 * Use an opaque ID unrelated to bank references or donor identities.
 * Record net credited CZK in minor units (haléře), not requested amounts.
 * Publish a display name only with explicit permission.
 * NEVER add emails, private names, account numbers, bank references or notes.
 * Keep the actual accounting/fulfilment records privately.
 */
export interface ConfirmedContribution {
  id: string;
  amountCzkMinor: number;
  tierId: SupportTierId;
  displayName?: string;
}

// The project owner confirmed there were no previous payments or reservations.
export const HISTORY_RECONCILED: boolean = true;
export const CONFIRMED_CONTRIBUTIONS: readonly ConfirmedContribution[] = [
  // Add entries only once the corresponding payment is confirmed in your bank/records.
];

// Optional aggregate reservation counts, only for currently held unpaid slots.
export const RESERVED_TIER_COUNTS: Partial<Record<SupportTierId, number>> = {};
