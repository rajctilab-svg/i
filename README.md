# Vercel Currency Converter (stocks & gold)

This is a minimal Next.js app (for Vercel) that demonstrates how to add live **stock** and **gold** rates to a currency/crypto converter.

## What I added
- `/pages/api/stock?symbol=TSLA` -> Proxies to Finnhub (realtime stock quote)
- `/pages/api/gold` -> Proxies to Metals-API or GoldAPI (spot gold price)
- Simple frontend at `/` to query and show results.

## Required environment variables (set in Vercel or locally)
- `FINNHUB_API_KEY` — for stock prices (https://finnhub.io)
- `METALS_API_KEY` — for metals/gold (https://metals-api.com) OR set `GOLDAPI_KEY` if you prefer goldapi.io; the code checks METALS_API_KEY first.

## How to run locally
1. Copy `.env.local.example` to `.env.local` and fill keys.
2. `npm install`
3. `npm run dev`
4. Open `http://localhost:3000`

## Notes
- These APIs generally require signing up for free API keys.
- The serverless API routes act as simple proxies so your keys are not exposed to the browser.
- You can swap providers (Alpha Vantage, GoldAPI, etc.) — see the inline comments in the API route files.

