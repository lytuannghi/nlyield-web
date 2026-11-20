# NLYield — Precision Financial Modeling, Inflation Reality & Wealth Simulation Suite

An institutional-grade, zero-dependency financial computation workstation. Built by **Lý Tuấn Nghi (NLY)**. Designed for global investors, featuring real purchasing power modeling, live crypto & forex rates, portfolio allocation donut charts, multi-asset head-to-head comparison, and FIRE retirement milestones.

---

## 🚀 Key Modules & Capabilities

1. **Compound & Inflation Reality Engine:**
   - Multi-period compound growth (Daily 365x, Monthly 12x, Quarterly 4x, Annually 1x).
   - Real purchasing power curve discounted by compounding CPI inflation.
   - Capital gains tax drag estimator (0% Roth, 15% LTCG, 20% High-bracket, 30% Short-term).
   - Rule of 72 doubling heuristic indicator.
   - Market Volatility Bands (Bull Case +20% / Bear Case -20% scenario spread).
   - Dual Charting: Interactive Trajectory Line Chart & Asset Allocation Donut Chart.
   - Amortization breakdown table with 1-click **CSV Export**.

2. **Asset Arena (Head-to-Head Comparison):**
   - Race two strategies side-by-side (e.g. S&P 500 vs Bitcoin DCA vs Gold vs Cash).
   - **Custom Asset Builder:** Allows defining your own asset/portfolio with custom APY and custom label.
   - Real-time lead margin indicator and comparative wealth acceleration curves.

3. **Crypto DCA Simulator:**
   - Real-time price loading for Bitcoin (BTC), Ethereum (ETH), and Solana (SOL) via public APIs.
   - Dollar-cost averaging vs Day-1 Lump-Sum investing comparison.
   - Average cost basis tracking and unit accumulation waves.

4. **FIRE Freedom Retirement Planner:**
   - Safe Withdrawal Rate (SWR 4% Trinity rule) calculation.
   - Lean FIRE, Standard FIRE, and Fat FIRE milestones.
   - Animated progress bar and exact calendar target year projection.

5. **Position Sizing & Risk Management Terminal:**
   - Capital preservation sizing: Max risk percentage vs Stop-Loss distance.
   - Mathematical Break-Even win-rate requirement and Risk-to-Reward ratio.

6. **Debt vs. Invest Arbitrage Calculator:**
   - Solves the debt payoff vs investing debate: Pay mortgage/student/credit card debt early vs invest surplus cashflow in index funds.

7. **Global Usability & Personalization:**
   - **24+ Global Currencies:** Custom modal with live search and real-time forex rates via `open.er-api.com`.
   - **Global Languages:** English (default), Spanish, German, French, Japanese, Chinese.
   - **Executive PDF Print View:** High-contrast 1-page financial report (`window.print()` / `Ctrl+P`).
   - **Export Social Card (PNG):** 1200x630 branded graphic card ready for Twitter/Reddit sharing.
   - **Scenario Persistence:** 3 saved slots in `localStorage` + JSON backup & restore.
   - **PWA v3:** Installable as a standalone app with offline caching.

---

## 🛠️ How to Run Locally

### Option 1: Direct Browser Open
Double-click `index.html` in your file explorer.

### Option 2: Local Python Server
```bash
python -m http.server 3000
```
Navigate to `http://localhost:3000` in your browser.

---

## 🌐 Deploy Globally for Free ($0 Server Cost)

1. Sign up for a free account at [Cloudflare Pages](https://pages.cloudflare.com) or [Vercel](https://vercel.com).
2. Connect your repository or drag-and-drop the `fincalc-hub` folder directly.
3. Your workstation is live worldwide on a global CDN with SSL!

---

© 2026 **NLYield**. Created by Lý Tuấn Nghi (NLY). All calculations run 100% client-side.
