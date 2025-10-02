# DIA Oracle Price Feed dApp

A simple decentralized application that fetches and displays real-time cryptocurrency prices from DIA Oracle on Aurora Testnet.

## Aurora Bootcamp Week 4-5 Submission

**Task:** Write a simple dApp which will use DIA price feeds on Aurora Testnet (75 XP)

## Features

- ✅ 100% Real DIA Oracle Data (No mocks or fallbacks)
- ✅ 8 Cryptocurrency price feeds (BTC, ETH, USDC, DIA, USDT, DAI, NEAR, AURORA)
- ✅ Stale data warnings with exact timestamps
- ✅ Visual freshness indicators
- ✅ Direct blockchain integration via ethers.js
- ✅ Responsive design

## Contract Addresses

- **DIAPriceReader Contract:** `0x3D8De2448d10223505d1eB15dB234ecc3AAC2ac5`
- **DIA Oracle (V2):** `0xf4e9C0697c6B35fbDe5a17DB93196Afd7aDFe84f`
- **Network:** Aurora Testnet

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- ethers.js v6
- DIA Oracle V2

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How It Works

1. Connects to Aurora Testnet via RPC
2. Queries the DIAPriceReader smart contract
3. Contract fetches prices from DIA Oracle
4. Displays prices with freshness indicators
5. Shows stale data warnings for outdated feeds

## Price Data

All prices are fetched directly from DIA Oracle with 8 decimal precision. Some testnet feeds may be stale as this is a demo oracle.

**Fresh Feeds (Updated regularly):**
- BTC/USD
- USDC/USD
- DIA/USD

**Stale Feeds (Limited testnet updates):**
- ETH/USD (~761 days old)
- USDT/USD (~762 days old)
- DAI/USD (~762 days old)
- NEAR/USD (~761 days old)
- AURORA/USD (~762 days old)

## Smart Contract

The DIAPriceReader contract implements:
- `getPrice(string key)` - Get raw price and timestamp
- `getFormattedPrice(string key)` - Get formatted USD price
- `isPriceFresh(string key)` - Check if data is less than 24h old

## Deployment

Deployed on Vercel: [Your deployment URL will appear here]

## Links

- [Contract on Aurora Testnet Explorer](https://testnet.aurorascan.dev/address/0x3D8De2448d10223505d1eB15dB234ecc3AAC2ac5)
- [DIA Oracle Contract](https://testnet.aurorascan.dev/address/0xf4e9C0697c6B35fbDe5a17DB93196Afd7aDFe84f)
- [DIA Documentation](https://docs.diadata.org/)

## Author

Aurora Bootcamp Participant - Week 4-5 Submission
