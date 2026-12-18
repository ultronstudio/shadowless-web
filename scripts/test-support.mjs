import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { SourceTextModule } from "node:vm";
import path from "node:path";

// Run with Node 22.13+; parses real TypeScript modules without adding a test dependency.
const modules = new Map();
function readModule(filename) {
  if (!modules.has(filename)) modules.set(filename, new SourceTextModule(
    stripTypeScriptTypes(readFileSync(filename, "utf8")), { identifier: filename }
  ));
  return modules.get(filename);
}
function resolve(specifier, referencingModule) {
  const name = specifier.startsWith("@/")
    ? "src/" + specifier.slice(2)
    : path.posix.normalize(path.posix.join(path.posix.dirname(referencingModule.identifier), specifier));
  return readModule(name + ".ts");
}
async function load(filename) {
  const module = readModule(filename);
  if (module.status === "unlinked") await module.link(resolve);
  if (module.status !== "evaluated") await module.evaluate();
  return module.namespace;
}
const { summarizeContributions, formatCzk } = await load("src/lib/support.ts");
const { CONFIRMED_CONTRIBUTIONS } = await load("src/data/support-ledger.ts");
const { SUPPORT_ACCOUNT, SUPPORT_TIER_PRICES_CZK } = await load("src/constants/support.ts");
const { TIER_LIMITS } = await load("src/constants/tiers.ts");
const { tierCounts } = summarizeContributions(CONFIRMED_CONTRIBUTIONS);
for (const [id, count] of Object.entries(tierCounts)) {
  if (TIER_LIMITS[id] !== null) assert(count <= TIER_LIMITS[id], "Confirmed entries exceed tier availability");
}
const entries = [
  { id: "test-a", amountCzkMinor: 45000, tierId: "tier3" },
  { id: "test-b", amountCzkMinor: 15025, tierId: "tier1" }
];
assert.equal(summarizeContributions(entries).totalCzk, 600.25);
assert.equal(summarizeContributions(entries).contributionCount, 2);
assert.equal(summarizeContributions(entries).tierCounts.tier3, 1);
assert.throws(() => summarizeContributions([entries[0], entries[0]]));
assert.throws(() => summarizeContributions([{ ...entries[0], amountCzkMinor: -1 }]));
assert.throws(() => summarizeContributions([{ ...entries[0], tierId: "bad" }]));
assert.match(formatCzk(450, "en"), /CZK/);
for (const lang of ["cs", "en", "de"]) {
  const ns = await load("src/translations/" + lang + ".ts");
  const content = ns[lang + "Content"].crowdfunding;
  assert.equal(content.modal.tiers.length, 9);
  for (const tier of content.modal.tiers) {
    assert.equal(tier.price, SUPPORT_TIER_PRICES_CZK[tier.id]);
    assert.equal(tier.limit ?? null, TIER_LIMITS[tier.id]);
  }
  assert(content.bank.emailBody.includes("{tier}") && content.bank.emailBody.includes("{amount}"));
  assert.deepEqual(content.stretchGoals.map((goal) => goal.amount), [60000,250000,600000,1200000,2400000,4800000,9600000]);
}
const iban = SUPPORT_ACCOUNT.iban.replace(/\s/g, "");
assert.equal(BigInt((iban.slice(4) + iban.slice(0, 4)).replace(/[A-Z]/g, c => String(c.charCodeAt(0) - 55))) % 97n, 1n);
console.log("Support ledger, localization, tier, currency and IBAN checks passed.");
