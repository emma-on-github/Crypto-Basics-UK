# Crypto Basics UK

A free, non-commercial, beginner-friendly educational web app teaching everyday UK learners how cryptocurrency works using British English, everyday comparisons, and pounds sterling (`£`).

**Created by Emma Hicks**

> **Educational Notice:** Crypto Basics UK is strictly an informal learning resource—not a trading platform, price-prediction tool, or financial advice service. In the UK, cryptoassets remain largely unregulated, can rise and fall sharply in value, and are not covered by the Financial Services Compensation Scheme (FSCS).

---

## Features

- **6 Self-Paced Guided Lessons** (with browser-saved progress and interactive 3-question Quick Checks in every module):
  1. **What is Cryptocurrency & Blockchain?** — Digital money, decentralisation, an interactive tamper-evident *Shared Digital Receipt Book*, and Quick Check.
  2. **Wallets, Keys & Staying Safe** — Letterbox & brass key analogy, hot wallets vs. cold storage, safe/risky habit practice, and Quick Check.
  3. **Exploring Types of Cryptocurrency & Price Sandbox** — 5 purpose-based categories (*Digital Currencies*, *Smart Contract Platforms*, *Stablecoins*, *Utility & Infrastructure Tokens*, and *Community & Meme Coins*), 20 one-sentence coin summaries, and the **12-Month GBP (`£`) Price Sandbox**.
  4. **Everyday Transfers, Fees & UK Record-Keeping** — Network matching simulator, GBP gas fee traffic comparison, public receipt preview, and HMRC Capital Gains Tax basics with GOV.UK guidance links.
  5. **Understanding Volatility & Market Data** — Why prices swing, an interactive *Coin Price vs. Market Cap* slider comparison, and responsible chart-reading habits.
  6. **Current Risks, Cybersecurity & The Future with AI** — Nested Safety Topics covering irreversible transfers and no FSCS cover, AI threats & *Myth vs. Reality* flip cards, a 3-scenario *Spot the AI Scam* exercise, and official UK reporting links (*FCA ScamSmart*, *Action Fraud*, and *NCSC*).
- **Safe Historical Data Sandbox (`£` GBP)** — Searchable selector across 20 cryptocurrencies backed by an Express backend proxy to CoinGecko's public API, UK date formatting (`DD-MM-YYYY`), 30-day / 90-day / 1-year quick ranges, caching, and rate-limit protection.
- **Jargon Buster Drawer** — Searchable glossary covering core crypto, wallet security, market, and UK safety terms.
- **Informal Knowledge Check & Downloadable Certificate** — A 5-question end-of-course check accessible from the Home page; scoring `4/5` or higher unlocks an on-device **Certificate of Informal Completion** (downloadable as PNG or printable as PDF), clearly marked as informal personal education only.

---

## Privacy & Data Storage

- Learner progress, module check answers, optional certificate names, and best scores stay strictly in your browser (`localStorage` / page memory)—no user accounts or personal data are stored on any server.
- Historical GBP chart data is fetched server-side from [CoinGecko](https://www.coingecko.com/) via `/api/crypto/bounds` and `/api/crypto/history` with in-memory caching.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide Icons
- **Backend:** Express (`server.ts`) running Vite middleware in development and serving static assets in production
- **Market Data:** [CoinGecko API](https://www.coingecko.com/) (GBP historical prices, attribution included)

---

## Running Locally

### Prerequisites

- Node.js 22+ and npm

### Setup & Commands

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (runs on http://localhost:3000)
npm run dev

# 3. Type-check with TypeScript
npm run lint

# 4. Build for production
npm run build

# 5. Start the production server
npm run start
```
