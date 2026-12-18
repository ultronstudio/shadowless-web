# Shadowless website

Next.js website for Shadowless. Run `npm ci`, `npm run dev`, `npm run lint` and `npm run build`. With Node 22.13+, use `npm run test:support` to validate the ledger, localized tier configuration and IBAN.

## Manual bank-transfer crowdfunding

- The public payment destination is configured in `src/constants/support.ts`. All tiers use the same CZK prices across localizations.
- Supporters select a tier and send an email request. Verify availability (including existing reservations), agree the exact amount, reward, transfer reference and terms, and reply with payment instructions. Do not promise limited rewards until availability is confirmed.
- Record contact information, private transfer references, reservations, payment confirmation, refunds and reward fulfilment in a **private** ledger outside this public repository.
- After verifying received funds, add a unique anonymous entry in `src/data/support-ledger.ts`. Amounts use credited CZK minor units (e.g. CZK 450 = 45000). If refunded, adjust/remove the entry and reconcile the private ledger. Optional display names require explicit permission. Never include contact info, bank details, private references, or other identifying metadata.
- Commit and deploy the update to publish the confirmed totals. No payment API, live banking integration, database or automatic payment confirmation is used.
- Reconcile historical Stripe/Supabase contributions before setting `HISTORY_RECONCILED` to true. Preserve previous records securely and avoid double counting. Until then, the site does not show a complete campaign balance or promise limited-tier availability.
- Before going live, review the revised terms/privacy copy, preserve historical records, and separately disable the old payment integration and any externally deployed payment functions. This repository change does not delete or alter the database or past payments.
