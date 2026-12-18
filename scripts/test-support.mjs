import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { SourceTextModule } from "node:vm";
import path from "node:path";

// Run with Node 22.13+; parses real TypeScript modules without adding a test dependency.
const modules = new Map();
function readModule(filename) {
  if (!modules.has(filename)) modules.set(filename, new SourceTextModule(
    stripTypeScriptTypes(readFileSync(filename, "utf8"), { mode: "transform" }), { identifier: filename }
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
const { summarizeContributions, formatCzk, createPaymentOrderId, tierAvailability, supportPaymentPayload } = await load("src/lib/support.ts");
const { CONFIRMED_CONTRIBUTIONS, RESERVED_TIER_COUNTS, HISTORY_RECONCILED } = await load("src/data/support-ledger.ts");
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
const { paymentQrMatrix } = await load("src/lib/payment-qr.ts");
for (const tierId of Object.keys(SUPPORT_TIER_PRICES_CZK)) {
  const orderId = createPaymentOrderId();
  assert.match(orderId, /^[1-9]\d{9}$/);
  const payment = supportPaymentPayload(tierId, orderId);
  assert(payment.includes("ACC:" + iban + "*"));
  assert(payment.includes("AM:" + SUPPORT_TIER_PRICES_CZK[tierId].toFixed(2) + "*"));
  assert(payment.includes("CC:CZK*X-VS:" + orderId + "*"));
  const matrix = paymentQrMatrix(payment);
  assert(matrix.length >= 21 && matrix.every(row => row.length === matrix.length));
  const state = tierAvailability(tierId, tierCounts, RESERVED_TIER_COUNTS, HISTORY_RECONCILED);
  assert.equal(state.limit, TIER_LIMITS[tierId]);
}
assert.throws(() => supportPaymentPayload("tier1", "1234"));
assert.throws(() => supportPaymentPayload("tier10", "1234567890"));
assert.deepEqual(tierAvailability("tier9", {tier9: 10}, {tier9: 3}, true), {limit:15, remaining:2, soldOut:false, canPayDirect:true});
assert.deepEqual(tierAvailability("tier9", {tier9: 14}, {}, true), {limit:15, remaining:1, soldOut:false, canPayDirect:false});
assert.deepEqual(tierAvailability("tier9", {tier9: 15}, {}, true), {limit:15, remaining:0, soldOut:true, canPayDirect:false});
assert.equal(tierAvailability("tier9", {}, {}, false).canPayDirect, false);
assert.equal(tierAvailability("tier1", {}, {}, false).canPayDirect, true);
assert.throws(() => tierAvailability("tier9", {}, {tier9:-1}, true));
console.log("Support ledger, availability, IBAN, unique-style order IDs and dynamic QR matrices passed.");
