# Stablecoin Tracker

A web app that aggregates and compares stablecoin yield opportunities across major DeFi lending protocols — Aave V3, Compound V3, and Spark. Data is sourced from the [DeFiLlama Yields API](https://defillama.com/yields).

## Features

- Compare APY rates across protocols and chains in real time
- Filter by stablecoin: USDC, USDT, DAI
- Results sorted by highest APY
- Displays TVL alongside each yield opportunity

## Tech Stack

| Layer    | Technology                  |
|----------|-----------------------------|
| Frontend | React 19, Create React App  |
| Backend  | Node.js, Express 5          |
| Data     | DeFiLlama Yields API        |

## Getting Started

**Prerequisites:** Node.js and npm

### 1. Install dependencies

```bash
cd client && npm install
cd ../server && npm install
```

### 2. Start the backend

```bash
cd server
npm start
# Runs on http://localhost:4000
```

### 3. Start the frontend

```bash
cd client
npm start
# Opens at http://localhost:3000
```

## Project Structure

```
stablecoin-tracker/
├── client/          # React frontend
│   └── src/
│       └── App.js   # Main component — yield table + filtering
└── server/
    └── index.js     # Express API — fetches & filters DeFiLlama data
```

## API

**`GET /api/yields`** — Returns yield opportunities for supported stablecoins and protocols, sorted by APY descending.

```json
[
  {
    "protocol": "Aave V3",
    "symbol": "USDC",
    "chain": "Ethereum",
    "apy": 4.82,
    "tvl": 1200000000
  }
]
```
