import { SUPPORT_ACCOUNT, SUPPORT_TIER_PRICES_CZK, type SupportTierId } from "../constants/support";
import { TIER_LIMITS } from "../constants/tiers";
import type { ConfirmedContribution } from "../data/support-ledger";

export function summarizeContributions(entries: readonly ConfirmedContribution[]) {
  const ids = new Set<string>();
  const tierCounts: Record<string, number> = {};
  let totalCzkMinor = 0;
  for (const entry of entries) {
    if (!entry.id.trim() || ids.has(entry.id)) throw new Error("Missing or duplicate public contribution ID");
    if (!Number.isSafeInteger(entry.amountCzkMinor) || entry.amountCzkMinor <= 0) throw new Error("Invalid contribution amount");
    if (!Object.prototype.hasOwnProperty.call(SUPPORT_TIER_PRICES_CZK, entry.tierId)) throw new Error("Invalid support tier");
    ids.add(entry.id);
    totalCzkMinor += entry.amountCzkMinor;
    if (!Number.isSafeInteger(totalCzkMinor)) throw new Error("Invalid contribution total");
    tierCounts[entry.tierId] = (tierCounts[entry.tierId] ?? 0) + 1;
  }
  return { totalCzk: totalCzkMinor / 100, contributionCount: ids.size, tierCounts };
}

export function formatCzk(amount: number, language: "cs" | "en" | "de") {
  return new Intl.NumberFormat({ cs: "cs-CZ", en: "en-US", de: "de-DE" }[language], {
    style: "currency", currency: "CZK", currencyDisplay: language === "cs" ? "symbol" : "code",
    maximumFractionDigits: 2, minimumFractionDigits: 0,
  }).format(amount);
}

export function createPaymentOrderId(): string {
  // 10 numeric digits, first nonzero. Reject out-of-range bytes instead of using Math.random.
  const digits: string[] = [];
  while (digits.length < 10) {
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    for (const byte of bytes) {
      if (byte >= 250) continue;
      const digit = byte % 10;
      if (digits.length === 0 && digit === 0) continue;
      digits.push(String(digit));
      if (digits.length === 10) break;
    }
  }
  return digits.join("");
}

export function supportPaymentPayload(tierId: SupportTierId, orderId: string): string {
  if (!Object.prototype.hasOwnProperty.call(SUPPORT_TIER_PRICES_CZK, tierId)) throw new Error("Invalid support tier");
  if (!/^[1-9]\d{9}$/.test(orderId)) throw new Error("Invalid order ID");
  const account = SUPPORT_ACCOUNT.iban.replace(/\s/g, "");
  const amount = SUPPORT_TIER_PRICES_CZK[tierId].toFixed(2);
  return `SPD*1.0*ACC:${account}*AM:${amount}*CC:CZK*X-VS:${orderId}*MSG:SHADOWLESS ${tierId.toUpperCase()}`;
}

export function tierAvailability(
  tierId: SupportTierId,
  confirmedCounts: Readonly<Record<string, number>>,
  reservedCounts: Readonly<Partial<Record<SupportTierId, number>>>,
  reconciled: boolean,
) {
  const limit = TIER_LIMITS[tierId] ?? null;
  const confirmed = confirmedCounts[tierId] ?? 0;
  const reserved = reservedCounts[tierId] ?? 0;
  if (![confirmed, reserved].every((n) => Number.isSafeInteger(n) && n >= 0)) throw new Error("Invalid tier count");
  if (limit === null) return { limit, remaining: null, soldOut: false, canPayDirect: true };
  const remaining = Math.max(0, limit - confirmed - reserved);
  return {
    limit,
    remaining: reconciled ? remaining : null,
    soldOut: remaining === 0,
    // Keep the final slot for email confirmation. A static site cannot lock it against concurrent transfers.
    canPayDirect: reconciled && remaining > 1,
  };
}
