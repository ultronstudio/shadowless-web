"use client";

/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import PaymentQr from "@/components/PaymentQr";
import StretchGoalCard from "@/components/StretchGoalCard";
import Link from "next/link";
import { useLanguageContext } from "@/context/LanguageContext";
import { SUPPORT_ACCOUNT, SUPPORT_GOAL_CZK, type SupportTierId } from "@/constants/support";
import { CONFIRMED_CONTRIBUTIONS, HISTORY_RECONCILED, RESERVED_TIER_COUNTS } from "@/data/support-ledger";
import { createPaymentOrderId, formatCzk, summarizeContributions, supportPaymentPayload, tierAvailability } from "@/lib/support";
import type { Content } from "@/types";

const totals = summarizeContributions(CONFIRMED_CONTRIBUTIONS);
const ORDER_STORAGE_KEY = "shadowless-support-order";
const availability = (id: string) => tierAvailability(id as SupportTierId, totals.tierCounts, RESERVED_TIER_COUNTS, HISTORY_RECONCILED);

export default function Crowdfunding({ content }: { content: Content["crowdfunding"] }) {
  const { lang } = useLanguageContext();
  const copy = content.bank;
  const tiers = content.modal.tiers;
  const [selectedId, setSelectedId] = useState(tiers[0].id);
  const [copyStatus, setCopyStatus] = useState("");
  const [orderId, setOrderId] = useState<string | null>(null);
  const money = (amount: number) => formatCzk(amount, lang);
  const tier = tiers.find((item) => item.id === selectedId) ?? tiers[0];
  const status = availability(tier.id);
  const reference = orderId ?? "";
  const availabilityLabel = (id: string) => {
    const current = availability(id);
    if (current.soldOut) return content.modal.availability.soldOut;
    if (current.limit === null) return "";
    if (current.remaining === null) return copy.availabilityNotice;
    return content.modal.availability.available
      .replace("{remaining}", String(current.remaining))
      .replace("{total}", String(current.limit));
  };
  const subject = `Shadowless – ${tier.name} (${reference || tier.id})`;
  const emailBody = (status.canPayDirect ? copy.paidEmailBody : copy.emailBody)
    .replace("{tier}", tier.name)
    .replace("{amount}", money(tier.price))
    .replace("{reference}", reference);
  const mailto = `mailto:${SUPPORT_ACCOUNT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
  const payload = orderId && status.canPayDirect ? supportPaymentPayload(tier.id as SupportTierId, orderId) : null;
  const progress = Math.min(100, totals.totalCzk / SUPPORT_GOAL_CZK * 100);
  const namedSupport = CONFIRMED_CONTRIBUTIONS.filter((entry) => entry.displayName);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(ORDER_STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as { id?: string; tierId?: string; amount?: number };
      const savedTier = tiers.find((item) => item.id === saved.tierId);
      if (savedTier && savedTier.price === saved.amount && typeof saved.id === "string" &&
          /^[1-9]\d{9}$/.test(saved.id) && availability(savedTier.id).canPayDirect) {
        setSelectedId(savedTier.id);
        setOrderId(saved.id);
      }
    } catch { /* Optional storage; payment can still be started. */ }
  // Prices and tier identifiers are canonical across locales.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function startPayment() {
    const id = createPaymentOrderId();
    setOrderId(id);
    try {
      sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify({ id, tierId: tier.id, amount: tier.price }));
    } catch { /* Optional storage. */ }
  }

  function changeTier(id: string) {
    setSelectedId(id);
    setOrderId(null);
    setCopyStatus("");
    try { sessionStorage.removeItem(ORDER_STORAGE_KEY); } catch { /* Optional storage. */ }
  }

  async function copyValue(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(copy.copied);
    } catch {
      setCopyStatus(copy.copyFailed);
    }
  }

  return (
    <section id="crowdfunding" data-scroll-offset="40" className="py-24 bg-void border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-4">
        <header className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-5xl text-white uppercase mb-4">{content.title}</h2>
          <div className="w-24 h-1 bg-blood mx-auto mb-6" />
          <p className="text-zinc-300 max-w-2xl mx-auto text-lg leading-relaxed">{content.intro}</p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2 items-start">
          <div className="bg-zinc-950 border border-zinc-800 p-6 md:p-8 space-y-5">
            <h3 className="font-serif text-2xl text-white">{copy.chooseTier}</h3>
            <p className="text-sm text-zinc-400">{copy.currencyNotice}</p>
            <label htmlFor="support-tier" className="block text-zinc-300 text-sm">{copy.tierLabel}</label>
            <select id="support-tier" value={tier.id} onChange={(event) => changeTier(event.target.value)}
              className="w-full bg-black border border-zinc-700 text-white rounded-sm p-3">
              {tiers.map((item) => (
                <option key={item.id} value={item.id} disabled={availability(item.id).soldOut}>
                  {item.name} — {money(item.price)}{availabilityLabel(item.id) ? " · " + availabilityLabel(item.id) : ""}
                </option>
              ))}
            </select>
            <div className="border border-zinc-800 bg-black/50 p-5 space-y-3">
              <div className="flex flex-wrap justify-between gap-2 items-baseline">
                <h4 className="text-white font-serif text-lg">{tier.name}</h4>
                <span className="text-white font-bold text-xl">{money(tier.price)}</span>
              </div>
              <ul className="list-disc pl-5 text-zinc-300 space-y-2 text-sm">
                {tier.rewards.map((reward, i) => <li key={i}>{reward}</li>)}
              </ul>
              {status.limit !== null && <p className="text-sm text-zinc-300">{availabilityLabel(tier.id)}</p>}
            </div>
            <p className="text-sm text-zinc-400">{copy.readTerms} <Link className="underline hover:text-white" href="/terms">{copy.terms}</Link> {copy.and} <Link className="underline hover:text-white" href="/privacy">{copy.privacy}</Link>.</p>
            {status.limit !== null && <p className="text-xs text-zinc-400">{copy.stockNote}</p>}
          </div>
          <div className="bg-zinc-950 border border-zinc-800 p-6 md:p-8 space-y-5">
            {status.soldOut ? (
              <p className="text-zinc-300">{content.modal.availability.soldOut}</p>
            ) : status.canPayDirect && !payload ? (
              <>
                <h3 className="font-serif text-2xl text-white">{copy.qrTitle}</h3>
                <p className="text-2xl font-semibold text-white">{money(tier.price)}</p>
                <p className="text-sm text-zinc-300">{copy.startNote}</p>
                <button type="button" onClick={startPayment} className="bg-blood hover:bg-red-800 px-4 py-3 text-white font-semibold">{copy.startPayment}</button>
              </>
            ) : status.canPayDirect && payload && orderId ? (
              <>
                <div className="flex flex-col sm:flex-row gap-5 items-start">
                  <PaymentQr payload={payload} orderId={orderId} label={copy.qrTitle + " – " + money(tier.price)} downloadLabel={copy.downloadQr} />
                  <div className="space-y-3">
                    <h3 className="font-serif text-2xl text-white">{copy.qrTitle}</h3>
                    <p className="text-2xl font-semibold text-white">{money(tier.price)}</p>
                    <p className="text-zinc-300 text-sm">{copy.paymentNote}</p>
                    <p className="text-sm text-zinc-300">{copy.reference}: <span className="font-mono text-white">{orderId}</span></p>
                    <button type="button" className="text-sm underline text-zinc-300" onClick={() => void copyValue(orderId)}>{copy.copy}</button>
                    {copyStatus && <p role="status" className="text-xs text-zinc-300">{copyStatus}</p>}
                  </div>
                </div>
                <details className="border-t border-zinc-800 pt-4">
                  <summary className="cursor-pointer text-zinc-200 font-medium">{copy.bankTitle}</summary>
                  <dl className="space-y-3 mt-4">
                    {[
                      [copy.recipient, SUPPORT_ACCOUNT.recipient],
                      [copy.account, SUPPORT_ACCOUNT.accountNumber],
                      ["IBAN", SUPPORT_ACCOUNT.iban],
                      ["BIC / SWIFT", SUPPORT_ACCOUNT.bic],
                      [copy.reference, reference],
                      [copy.amount, money(tier.price)],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <dt className="text-xs text-zinc-400">{label}</dt>
                        <dd className="flex flex-wrap gap-2 items-center justify-between mt-1">
                          <span className="font-mono text-white break-all">{value}</span>
                          <button type="button" className="text-xs text-zinc-300 underline" onClick={() => void copyValue(value)}>{copy.copy}</button>
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="text-sm text-zinc-400 mt-3">{copy.currencyNotice}</p>
                  
                </details>
                <div className="border-t border-zinc-800 pt-4 space-y-3">
                  <p className="text-sm text-zinc-300">{copy.afterTransfer}</p>
                  <div className="flex flex-wrap gap-3 items-center"><a href={mailto} className="inline-block bg-blood hover:bg-red-800 px-4 py-3 text-white font-semibold">{copy.notifyPayment}</a><button type="button" onClick={startPayment} className="text-sm text-zinc-300 underline">{copy.newPayment}</button></div>
                </div>
              </>
            ) : (
              <>
                <h3 className="font-semibold text-lg text-white">{copy.availabilityNotice}</h3>
                <p className="text-zinc-300 text-sm">{copy.beforeTransfer}</p>
                <a href={mailto} className="inline-block bg-blood hover:bg-red-800 text-white px-4 py-3 font-semibold">{copy.request}</a>
              </>
            )}
            {!status.soldOut && <p className="text-xs text-zinc-400 break-words"><a href={`mailto:${SUPPORT_ACCOUNT.email}`} className="underline">{SUPPORT_ACCOUNT.email}</a></p>}
          </div>
        </div>

        <div className="mt-8 border border-zinc-800 p-6 md:p-8 bg-zinc-950">
          <h3 className="font-serif text-xl text-white mb-4">{copy.progressTitle}</h3>
          {HISTORY_RECONCILED ? (
            <>
              <div className="flex flex-wrap justify-between items-end gap-3 mb-3">
                <p className="font-serif text-3xl text-white">{money(totals.totalCzk)} <span className="text-zinc-400 text-sm">/ {money(SUPPORT_GOAL_CZK)}</span></p>
                <p className="text-zinc-400 text-sm">{progress.toFixed(1)}% · {totals.contributionCount} {copy.contributions}</p>
              </div>
              <progress className="w-full h-3 accent-red-800" max={100} value={progress} aria-label={copy.progressTitle} />
            </>
          ) : (
            <p className="text-sm text-zinc-400">{copy.historyPending}{totals.contributionCount > 0 ? " " + copy.recorded + " " + money(totals.totalCzk) : ""}</p>
          )}
          <p className="mt-3 text-xs text-zinc-400">{copy.manualUpdates}</p>
          {namedSupport.length > 0 && (
            <details className="mt-5 border-t border-zinc-800 pt-4">
              <summary className="cursor-pointer text-zinc-300">{content.supporters.title}</summary>
              <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                {namedSupport.map((entry) => <li key={entry.id} className="flex flex-wrap justify-between gap-2"><span>{entry.displayName}</span><span>{money(entry.amountCzkMinor / 100)}</span></li>)}
              </ul>
            </details>
          )}
        </div>

        {/* First Milestone highlight */}
        <div className="mt-8 mb-12 border border-blood/40 bg-blood/5 p-6 md:p-8 relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-blood"></div>
            <div className="pl-4">
                <p className="text-xs uppercase tracking-[0.3em] text-blood mb-2">{content.firstMilestone.title}</p>
                <p className="font-serif text-2xl md:text-3xl text-white mb-3">
                    {money(content.firstMilestone.amount)}
                </p>
                <p className="text-zinc-300 text-sm leading-relaxed mb-2">{content.firstMilestone.description}</p>
                <p className="text-zinc-500 text-xs italic">{content.firstMilestone.note}</p>
            </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 mt-12">
          <div>
            <h3 className="font-serif text-xl text-white mb-4 border-l-4 border-blood pl-4">{content.developerTitle}</h3>
            <p className="text-white font-serif text-lg">{content.developerName}</p>
            <p className="text-zinc-300 text-sm mt-2 leading-relaxed">{content.developerBio}</p>
          </div>
          <div>
            <h3 className="font-serif text-xl text-white mb-4 border-l-4 border-blood pl-4">{content.whereMoneyGoesTitle}</h3>
            <ul className="list-disc pl-5 text-zinc-300 text-sm space-y-2">
              {content.whereMoneyGoesItems.map((item) => <li key={item.label}>{item.label}</li>)}
            </ul>
          </div>
        </div>
        {/* Stretch Goals */}
        <div className="mt-12 mb-24">
            <h3 className="font-serif text-3xl text-white mb-10 text-center uppercase tracking-widest">{content.stretchGoalsTitle}</h3>
            <div className="grid gap-6">
                {content.stretchGoals.map((goal) => {
                    const isUnlocked = HISTORY_RECONCILED && totals.totalCzk >= goal.amount;
                    return (
                        <StretchGoalCard
                            key={goal.amount}
                            goal={goal}
                            isUnlocked={isUnlocked}
                        />
                    );
                })}
            </div>
        </div>
        <p className="mt-8 text-zinc-400 text-sm leading-relaxed">{content.fairWarning}</p>
      </div>
    </section>
  );
}
