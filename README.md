# NLYield — Institutional-Grade Financial Computation Workstation

[![Production Live](https://img.shields.io/badge/Production-Live%20on%20Vercel-10b981?style=flat-square)](https://nlyield-web.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)
[![Architecture: Zero-Knowledge](https://img.shields.io/badge/Privacy-100%25%20Client--Side-purple?style=flat-square)](#)

> **Built by Nghi Ly (NLY)** — Microelectronics & FinTech Computation Engineer.  
> An institutional-grade, zero-slop financial modeling and investment simulation suite. 100% private, client-side execution with offline PWA performance.

Live Terminal: **[https://nlyield-web.vercel.app](https://nlyield-web.vercel.app)**

---

## ⚡ Workstation Modules

1. **Compound Interest & Purchasing Power Reality (`tab-compound`)**
   - High-precision continuous and discrete exponential compounding.
   - Fisher Equation inflation discount: separates nominal balance from real purchasing power.
   - ±20% Empirical Volatility Bands & Capital Gains Tax Drag Schedule.
   - Milestone Achievement Tracker ($100k, $500k, $1M+ nest egg).

2. **Asset Arena: Head-to-Head Benchmark (`tab-arena`)**
   - Direct comparison between baseline (e.g. S&P 500) and contender strategies (Bitcoin, Nasdaq, Gold, Real Estate, Custom Portfolios).
   - Dynamic real-time alpha spread and terminal net worth gap.

3. **Crypto DCA Accumulation Simulator (`tab-dca`)**
   - Historical and forward Dollar Cost Averaging modeling with CoinGecko & Binance live price feeds.
   - Target price scenarios, total satoshis/units accumulated, and average cost basis.

4. **FIRE Freedom Retirement Planner (`tab-fire`)**
   - Trinity Study 4% Safe Withdrawal Rate (SWR) modeling.
   - Lean FIRE, Standard FIRE, and Fat FIRE milestone runways.
   - Years to Financial Independence countdown.

5. **Position Sizing & Risk Management (`tab-risk`)**
   - Institutional trading risk calculator: Max $ risk, Risk:Reward ratio, position unit sizing, break-even win rate required.

6. **Real Estate ROI & Mortgage Amortization (`tab-realestate`)** *(New in v3.5)*
   - Full monthly annuity principal & interest (P&I) loan breakdown.
   - Net rental cash flow, Gross Rental Yield, Cap Rate, and Cash-on-Cash Return.
   - **Buy vs. Rent & Invest S&P 500 Arbitrage**: 30-year wealth comparison between homeownership and investing the down payment into index funds.

7. **Dividend Snowball & DRIP Simulator (`tab-dividend`)** *(New in v3.5)*
   - Dividend Reinvestment Plan (DRIP) vs. Cash Payout comparison.
   - Dividend growth rate compounding, effective Yield-on-Cost (YoY) projection.
   - Passive income runway milestones: $100/mo, $500/mo, $1,000/mo, $3,000/mo, $5,000/mo.

8. **Debt Payoff vs. Investing Arbitrage Tool (`Modal`)**
   - Mathematical opportunity cost evaluation: Aggressive loan payoff vs. minimum payment + investing difference in index funds.

---

## 🛠️ Institutional Architecture

- **Privacy-First (Zero-Knowledge):** All mathematical algorithms run 100% inside your browser via vanilla JavaScript. No financial inputs or portfolio values are ever stored or transmitted to external servers.
- **Live Market Data:** Auto-syncs live forex rates across 24 global currencies via `open.er-api.com` (USD base) and live crypto benchmarks via CoinGecko/Binance public APIs every 60s.
- **PWA v4 Offline Ready:** Service worker caching allows full computational functionality even during complete internet outages.
- **Command Palette (`Ctrl+K`):** Global fuzzy-search launcher across all tools, presets, currencies, and features.
- **Executive PDF Printout:** Clean `@media print` CSS generating 1-page boardroom executive summaries.
- **Multi-Language (i18n):** English, Tiếng Việt, Español, Deutsch, Français, 日本語, 简体中文.

---

## 🚀 Hotkeys

- `1`: Compound Workstation
- `2`: Asset Arena
- `3`: Crypto DCA
- `4`: FIRE Freedom
- `5`: Risk Sizing
- `6`: Real Estate & Mortgage
- `7`: Dividend Snowball
- `Ctrl + K`: Command Palette
- `Ctrl + P`: Executive PDF Export

---

## 📜 Legal & Compliance

- [Privacy Policy](privacy.html) — 100% client-side privacy disclosure, GDPR & CCPA compliant.
- [Terms of Service & Disclaimer](terms.html) — Computational simulation disclosures (Not financial advice).

© 2026 Nghi Ly (NLY). Open-source under the [MIT License](LICENSE).
