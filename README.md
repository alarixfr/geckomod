# GeckoMod

![GeckoMod Logo](./public/logo.svg)

Web based custom crypto trading terminal build on top of CoinGecko API using Next.js

Made for Hackclub Phantom
by @alarixfr

https://geckomodalarixfr.vercel.app/

## What is CoinGecko?

GeckoMod is an advanced high-performance crypto analytics dashboard built with Next.js 16, TailwindCSS v4, and shadcn/ui.

GeckoMod able to deliver real-time market intelligence via CounGecko's API and WebSockets

GeckoMod features interactive TradingView candlestick charts to visualize OHLCV data with high precision.

## Tech Stack

- Next.js
- TypeScript
- TailwindCSS
- shadcn/ui
- CoinGecko API
- TradingView

## Features

- Home Dashboard
- Token Discovery Page
- Detailed Token Overview
- Interactive Candlestick Chart
- Real-Time Trades & Orderbook
- Currency Converter
- Exchange & Trading Pairs
- Search Token

## Quick Start

1. Prequisites:
   - Git
   - Node.js
   - npm
2. Clone Repo:
   ```
   git clone https://github.com/alarixfr/geckomod.git
   cd geckomod
   ```
3. Install Dependencies:
   ```
   npm Install
   ```
4. Set Environment Variables:
   ```
   COINGECKO_BASE_URL=https://api.coingecko.com/api/v3
   COINGECKO_API_KEY=KEY

   NEXT_PUBLIC_COINGECKO_WEBSOCKET_URL=wss://stream.coingecko.com/v1
   NEXT_PUBLIC_COINGECKO_API_KEY=KEY
   ```
5. Run:
   ```
   npm run dev
   ```
6. Open:
   https://localhost:3000
