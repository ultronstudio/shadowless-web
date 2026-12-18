"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguageContext } from "@/context/LanguageContext";
import { SUPPORT_ACCOUNT, SUPPORT_GOAL_CZK } from "@/constants/support";
import { CONFIRMED_CONTRIBUTIONS, HISTORY_RECONCILED } from "@/data/support-ledger";
import { formatCzk, summarizeContributions } from "@/lib/support";
import type { Content } from "@/types";

const totals = summarizeContributions(CONFIRMED_CONTRIBUTIONS);

export default function Crowdfunding({ content }: { content: Content["crowdfunding"] }) {
  const { lang } = useLanguageContext();
  const copy = content.bank;
  const tiers = content.modal.tiers;
  const [selectedId, setSelectedId] = useState(tiers[0].id);
  const [copyStatus, setCopyStatus] = useState("");
  const money = (amount: number) => formatCzk(amount, lang);
  const tier = tiers.find((item) => item.id === selectedId) ?? tiers[0];
  const sold = totals.tierCounts[tier.id] ?? 0;
  const soldOut = tier.limit !== undefined && sold >= tier.limit;
  const subject = `Shadowless – ${tier.name} (${tier.id})`;
  const body = copy.emailBody
    .replace("{tier}", tier.name + " (" + tier.id + ")")
    .replace("{amount}", money(tier.price));
  const mailto = `mailto:${SUPPORT_ACCOUNT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const progress = Math.min(100, totals.totalCzk / SUPPORT_GOAL_CZK * 100);
  const namedSupport = CONFIRMED_CONTRIBUTIONS.filter((entry) => entry.displayName);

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
            <select id="support-tier" value={tier.id} onChange={(event) => setSelectedId(event.target.value)}
              className="w-full bg-black border border-zinc-700 text-white rounded-sm p-3">
              {tiers.map((item) => (
                <option key={item.id} value={item.id} disabled={item.limit !== undefined && (totals.tierCounts[item.id] ?? 0) >= item.limit}>
                  {item.name} — {money(item.price)}{item.limit !== undefined && (totals.tierCounts[item.id] ?? 0) >= item.limit ? " · " + content.modal.availability.soldOut : ""}
                </option>
              ))}
            </select>
            <div className="border border-zinc-800 bg-black/50 p-5 space-y-3">
              <div className="flex flex-wrap justify-between gap-2 items-baseline">
                <h4 className="text-white font-serif text-lg">{tier.name}</h4>
                <span className="text-white font-bold text-xl">{money(tier.price)}</span>
              </div>
              <ul className="list-disc pl-5 text-zinc-300 text-sm space-y-2">
                {tier.rewards.map((reward, i) => <li key={i}>{reward}</li>)}
              </ul>
              {tier.limit !== undefined && (
                <p className="text-sm text-zinc-400">
                  {soldOut ? content.modal.availability.soldOut : HISTORY_RECONCILED
                    ? content.modal.availability.available.replace("{remaining}", String(Math.max(0, tier.limit - sold))).replace("{total}", String(tier.limit)) + " · " + copy.availabilityNotice
                    : copy.availabilityNotice}
                </p>
              )}
            </div>
            <p className="text-zinc-300 text-sm leading-relaxed">{copy.beforeTransfer}</p>
            {!soldOut && (
              <a href={mailto} className="block text-center bg-blood hover:bg-red-900 text-white font-bold px-5 py-3 uppercase tracking-wider transition-colors">
                {copy.request}
              </a>
            )}
            <p className="text-zinc-400 text-sm break-words">{copy.emailFallback} <a className="underline hover:text-white" href={`mailto:${SUPPORT_ACCOUNT.email}`}>{SUPPORT_ACCOUNT.email}</a></p>
            <p className="text-xs text-zinc-400">
              {copy.readTerms} <Link className="underline hover:text-white" href="/terms">{copy.terms}</Link> / <Link className="underline hover:text-white" href="/privacy">{copy.privacy}</Link>.
            </p>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 p-6 md:p-8 space-y-5">
            <h3 className="font-serif text-2xl text-white">{copy.bankTitle}</h3>
            <p className="text-sm text-zinc-300">{copy.paymentNote}</p>
            <dl className="space-y-4">
              {[
                [copy.recipient, SUPPORT_ACCOUNT.recipient],
                [copy.account, SUPPORT_ACCOUNT.accountNumber],
                ["IBAN", SUPPORT_ACCOUNT.iban],
                ["BIC / SWIFT", SUPPORT_ACCOUNT.bic],
              ].map(([label, value]) => (
                <div key={label} className="border-b border-zinc-800 pb-3">
                  <dt className="text-xs text-zinc-400 uppercase tracking-widest mb-1">{label}</dt>
                  <dd className="flex flex-wrap gap-2 items-center justify-between">
                    <span className="font-mono text-white break-all">{value}</span>
                    <button type="button" className="text-xs text-zinc-300 underline hover:text-white" onClick={() => void copyValue(value)}>{copy.copy}</button>
                  </dd>
                </div>
              ))}
              <div>
                <dt className="text-xs text-zinc-400 uppercase tracking-widest mb-1">{copy.amount}</dt>
                <dd className="font-serif text-xl text-white">{money(tier.price)}</dd>
              </div>
            </dl>
            <p role="status" className="text-sm text-zinc-400 min-h-5">{copyStatus}</p>
            <p className="text-xs text-zinc-400">{copy.referenceNote}</p>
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
        <details className="border border-zinc-800 mt-8 p-6">
          <summary className="cursor-pointer text-white font-serif text-lg">{content.stretchGoalsTitle}</summary>
          <ul className="mt-4 divide-y divide-zinc-800">
            {content.stretchGoals.map((goal) => (
              <li key={goal.amount} className="py-4">
                <p className="text-white font-serif">{goal.title} · {money(goal.amount)}</p>
                <p className="text-sm text-zinc-400 mt-1">{goal.description}</p>
              </li>
            ))}
          </ul>
        </details>
        <p className="mt-8 text-zinc-400 text-sm leading-relaxed">{content.fairWarning}</p>
      </div>
    </section>
  );
}
