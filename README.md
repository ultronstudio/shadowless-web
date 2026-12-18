# Shadowless website

Next.js website for Shadowless. Run `npm ci`, `npm run dev`, `npm run lint`, `npm run build` and (Node 22.13+) `npm run test:support`.

## Manual bank-transfer crowdfunding

- Account and canonical prices are configured in `src/constants/support.ts`.
- Supporters choose a tier and generate a QR payment. The browser creates a fresh cryptographically random 10-digit order ID, used as the variable symbol in the Czech SPAYD payment payload. QR encoding and downloadable PNG generation run locally, without a network service. Random IDs have a very small collision probability but no guaranteed uniqueness without shared storage.
- The QR encoder is Project Nayuki's MIT-licensed `src/vendor/qrcodegen.ts` (upstream commit 9a217d443937f60cc56c1458c39a211d7f2d3af5). The copyright and license are preserved.
- After payment the supporter sends an email with the order ID for matching and delivery. A generated code is neither a paid contribution nor a reservation. For the last available limited-tier slot (or unreconciled history), verify availability by email before any payment.
- Record contacts, bank references (including order IDs), reservations, confirmations, refunds and fulfilment in a private ledger outside this public repository.
- After verifying received funds, add a unique unrelated public anonymous entry in `src/data/support-ledger.ts`. Amounts are credited CZK minor units (CZK 450 = 45000). One entry represents one confirmed contribution/tier; avoid double counting. Optional display names require explicit permission. Track unpaid held slots as aggregate `RESERVED_TIER_COUNTS`; remove the reservation once the corresponding confirmed contribution is added. Do not publish private contact details or bank references.
- Commit and deploy after each update. Remaining availability is computed automatically from confirmed entries plus unpaid held slots. A static website has no live payment verification or atomic reservations, so availability may lag bank transfers. Never promise simultaneous reservations; resolve overlaps privately.
- The owner confirmed no prior contributions or reservations. Preserve any historical data independently if later found, and reconcile before updating the ledger. Do not remove historical database records because the website no longer depends on them.
