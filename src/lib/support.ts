import { SUPPORT_TIER_PRICES_CZK } from "../constants/support";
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
