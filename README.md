# Crypto Basics UK

A free, non-commercial learning site written in British English to help UK beginners understand how cryptocurrency works through simple comparisons and examples in pounds sterling (`£`).

> **Important Note:** Crypto Basics UK is an informal educational resource only. It is not a trading platform, a price-prediction tool or financial advice. In the UK, cryptoassets are largely unregulated, can rise and fall sharply in value and are not protected by the Financial Services Compensation Scheme (FSCS).

---

## What Is Included

### Six Guided Modules
Each module saves completion progress in your browser and finishes with a short 3-question Quick Check:

1. **What is Cryptocurrency & Blockchain?** — Explains digital money and decentralisation, with an interactive *Shared Digital Receipt Book* showing how linked blocks prevent quiet tampering.
2. **Wallets, Keys & Staying Safe** — Introduces public addresses and private keys using a letterbox-and-key comparison, compares hot wallets with cold storage, and includes a safe-habit practice activity.
3. **Exploring Types of Cryptocurrency & Price Sandbox** — Groups 20 well-known coins by purpose (*Digital Currencies*, *Smart Contract Platforms*, *Stablecoins*, *Utility & Infrastructure Tokens*, and *Community & Meme Coins*), provides a one-sentence summary for each coin, and includes the **12-Month GBP (`£`) Price Sandbox**.
4. **Everyday Transfers, Fees & UK Record-Keeping** — Demonstrates why matching networks matters, shows how network ("gas") fees change with traffic, previews a public transaction receipt, and outlines HMRC Capital Gains Tax basics with links to GOV.UK.
5. **Understanding Volatility & Market Data** — Explains why crypto prices fluctuate, offers an interactive *Coin Price vs. Market Cap* slider comparison, and shares practical habits for reading charts calmly.
6. **Current Risks, Cybersecurity & The Future with AI** — Covers irreversible transfers and the lack of FSCS protection, explores AI deepfakes alongside interactive *Myth vs. Reality* flip cards, includes a 3-case *Spot the AI Scam* exercise, and links to official UK services (*FCA ScamSmart*, *Action Fraud*, and the *National Cyber Security Centre*).

### Supporting Tools
- **GBP (`£`) Price Sandbox (inside Module 3):** A searchable selector covering 20 cryptocurrencies with UK dates (`DD-MM-YYYY`), quick buttons for 30 days, 90 days, and 1 year, and historical GBP line charts.
- **Jargon Buster:** A searchable glossary covering core concepts, wallet security, market terminology, and UK safety terms.
- **Informal Knowledge Check & Certificate:** A 5-question check on the Home page. Learners who score 4 out of 5 or higher can download a PNG certificate or print a PDF copy for their personal learning records, clearly marked as informal education only.

---

## Privacy & Data

- Your module progress, quiz answers, scores, and optional certificate name remain strictly in your browser (`localStorage` and page memory). Nothing is sent to or stored on a backend database.
- Historical GBP chart prices are fetched server-side from the public [CoinGecko API](https://www.coingecko.com/) through `/api/crypto/bounds` and `/api/crypto/history`, with in-memory caching and rate-limit protection. No API keys or user credentials are needed.

---

## Built With

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide Icons
- **Backend:** Express (`server.ts`) serving Vite in development and static files in production
- **Market Data:** [CoinGecko](https://www.coingecko.com/) (historical GBP prices, attributed in the app)

---

## Running Locally

Requires **Node.js 22+** and **npm**.

```bash
# Install dependencies
npm install

# Start the development server at http://localhost:3000
npm run dev

# Run TypeScript checks
npm run lint

# Build for production
npm run build

# Start the production server
npm run start
```
