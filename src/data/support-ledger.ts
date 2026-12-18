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

// Set true only after reconciling all previously received contributions,
// including earlier Stripe payments, and importing them once in this ledger.
export const HISTORY_RECONCILED: boolean = false;
export const CONFIRMED_CONTRIBUTIONS: readonly ConfirmedContribution[] = [
  // Add entries only once the corresponding payment is confirmed in your bank/records.
];
