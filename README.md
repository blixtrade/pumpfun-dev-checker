<p align="center">
  <img src="assets/hero.png" alt="pump.fun Dev Checker" width="100%">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/solana.png" alt="solana" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/pumpfun.png" alt="pumpfun" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/blix.png" alt="blix" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/nodejs.svg" alt="nodejs" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/discord.svg" alt="discord" height="26">
</p>

<p align="center">
  <a href="https://github.com/blixtrade/pumpfun-dev-checker/stargazers"><img src="https://img.shields.io/github/stars/blixtrade/pumpfun-dev-checker?style=for-the-badge&logo=github&color=14f195&labelColor=0b101b" alt="Stars"></a>
  <a href="https://github.com/blixtrade/pumpfun-dev-checker/actions"><img src="https://img.shields.io/github/actions/workflow/status/blixtrade/pumpfun-dev-checker/test.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=CI&labelColor=0b101b" alt="CI"></a>
  <img src="https://img.shields.io/badge/Dependencies-0-14f195?style=for-the-badge&labelColor=0b101b" alt="0 Dependencies">
  <img src="https://img.shields.io/badge/Node-%E2%89%A518-5FA04E?style=for-the-badge&logo=node.js&logoColor=white&labelColor=0b101b" alt="Node">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-38bdf8?style=for-the-badge&labelColor=0b101b" alt="MIT"></a>
</p>

<p align="center">
  <b><a href="https://blixtrade.github.io">🌐 Live Web Scanner</a></b> ·
  <b><a href="https://github.com/blixtrade">🛠️ All 45+ Blix Trade Tools</a></b> ·
  <b><a href="https://blixvip.com/?utm_source=github&utm_medium=pumpfun-dev-checker">⚡ Open BLIX (0% Fees)</a></b> ·
  <b><a href="https://github.com/blixtrade/pumpfun-dev-checker/issues">🤝 Good First Issues</a></b>
</p>

---

Check the dev behind any pump.fun coin: how many coins they launched and graduated before, and whether they sold. Did the dev dump? CLI and Node library.

[![CI](https://github.com/blixtrade/pumpfun-dev-checker/actions/workflows/test.yml/badge.svg)](https://github.com/blixtrade/pumpfun-dev-checker/actions/workflows/test.yml) [![GitHub stars](https://img.shields.io/github/stars/blixtrade/pumpfun-dev-checker?style=flat&color=14f195)](https://github.com/blixtrade/pumpfun-dev-checker/stargazers) [![Good first issues](https://img.shields.io/github/issues/blixtrade/pumpfun-dev-checker/good%20first%20issue?label=good%20first%20issues&color=7c3aed)](https://github.com/blixtrade/pumpfun-dev-checker/labels/good%20first%20issue) ![Node 18+](https://img.shields.io/badge/node-%E2%89%A518-5FA04E) ![Dependencies: 0](https://img.shields.io/badge/dependencies-0-2ea44f) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

<p align="center">
  <img src="assets/demo.svg" alt="pumpfun-dev-checker demo" width="820">
</p>

<p>
  <a href="https://memecoinapi.com"><b>Powered by memecoinapi.com</b></a>: one API for pump.fun and every memecoin launchpad.
  &nbsp;<a href="https://memecoinapi.com/keys"><b>Get an API key &rarr;</b></a>
</p>

[![npm version](https://img.shields.io/npm/v/pumpfun-dev-checker?color=14f195)](https://www.npmjs.com/package/pumpfun-dev-checker) [![npm downloads](https://img.shields.io/npm/dm/pumpfun-dev-checker)](https://www.npmjs.com/package/pumpfun-dev-checker) ![license](https://img.shields.io/badge/license-MIT-green) ![node](https://img.shields.io/badge/node-%3E%3D18-blue) ![deps](https://img.shields.io/badge/dependencies-0-brightgreen)

## Try it in 5 seconds (no API key)

```bash
npx github:blixtrade/pumpfun-dev-checker --demo
```

Runs against bundled mainnet sample data with zero signup. Add `--json` for machine output or `--no-color` for plain text.

## Quick start

```bash
export MEMECOINAPI_KEY=c2a_your_key        # PowerShell: $env:MEMECOINAPI_KEY="c2a_your_key"
npx pumpfun-dev-checker --help
```

Make the key at [memecoinapi.com/keys](https://memecoinapi.com/keys). Each call costs a fraction of a cent from your credit; see [pricing](https://memecoinapi.com/pricing).

## Use it from the terminal

```bash
npx pumpfun-dev-checker 8o9YbJHdhhpJgyPoWDRZBqvJkKCiKZYuVkW6Qpccpump
```

Add `--json` to any command for the raw answer.

```text
$ pumpfun-dev-checker 8o9YbJHdhhpJgyPoWDRZBqvJkKCiKZYuVkW6Qpccpump
Dev:        AEjQP2gxyVrrtJqUw5dCoNLgfjXhoTreJY8sTKar6dPv  (pump.fun)
Track:      1 coins launched, 1 graduated (100%)
This coin:  bought 0.615 SOL, sold 1.37 SOL
Dev sold:   YES, 100% of what they bought

WHEN     SIDE  SOL    TOKENS
-------  ----  -----  ----------
13d ago  buy   0.615  20,784,504
13d ago  sell  1.37   20,784,504
```

## Use it from Node

```bash
npm install pumpfun-dev-checker
```

```js
import { devCheck } from 'pumpfun-dev-checker';

const { creator, trades } = await devCheck('8o9YbJHdhhpJgyPoWDRZBqvJkKCiKZYuVkW6Qpccpump');
console.log(creator.launches, 'launches,', creator.graduations, 'graduated; dev sold:', trades.creator_sold);
```

Node 18 or newer, no dependencies. The key is read from `MEMECOINAPI_KEY`, or pass `{ key }` to any function.

## What it calls

| Endpoint | Docs |
| --- | --- |
| `GET /v1/memecoin/token/:mint/creator` | [memecoinapi.com/endpoints/coin-creator/](https://memecoinapi.com/endpoints/coin-creator/) |
| `GET /v1/memecoin/token/:mint/creator-trades` | [memecoinapi.com/endpoints/creator-trades/](https://memecoinapi.com/endpoints/creator-trades/) |

memecoinapi.com has 60+ memecoin endpoints (launches, curves, holders, bundles, dev history, safety, wallets) on Solana and the other big chains, plus an [MCP server](https://memecoinapi.com/mcp/) for Claude and Cursor. Want all of them from Node? Use the full SDK: [memecoin-api](https://github.com/blixtrade/memecoin-api).

## More free tools

- [pumpfun-new-tokens](https://github.com/blixtrade/pumpfun-new-tokens): pump.fun New Tokens
- [pumpfun-graduation-tracker](https://github.com/blixtrade/pumpfun-graduation-tracker): pump.fun Graduation Tracker
- [pumpfun-bonding-curve](https://github.com/blixtrade/pumpfun-bonding-curve): pump.fun Bonding Curve Progress
- [memecoin-bundle-checker](https://github.com/blixtrade/memecoin-bundle-checker): Memecoin Bundle Checker
- [pumpfun-sniper-checker](https://github.com/blixtrade/pumpfun-sniper-checker): pump.fun Sniper Checker
- [memecoin-holders](https://github.com/blixtrade/memecoin-holders): Memecoin Top Holders
- [memecoin-safety-score](https://github.com/blixtrade/memecoin-safety-score): Memecoin Safety Score
- [memecoin-honeypot-checker](https://github.com/blixtrade/memecoin-honeypot-checker): Memecoin Honeypot Checker
- [pumpfun-creator-fees](https://github.com/blixtrade/pumpfun-creator-fees): pump.fun Creator Fees Checker
- [memecoin-wallet-pnl](https://github.com/blixtrade/memecoin-wallet-pnl): Memecoin Wallet PnL
- [pumpfun-stream](https://github.com/blixtrade/pumpfun-stream): pump.fun Live Stream
- [memecoin-trending](https://github.com/blixtrade/memecoin-trending): Trending Memecoins
- [memecoin-price](https://github.com/blixtrade/memecoin-price): Memecoin Price API
- [memecoin-launchpad-tracker](https://github.com/blixtrade/memecoin-launchpad-tracker): Memecoin Launchpad Tracker
- [pumpfun-api](https://github.com/blixtrade/pumpfun-api): pump.fun API for JavaScript
- [memecoin-api-python](https://github.com/blixtrade/memecoin-api-python): Memecoin API for Python
- [memecoin-scanner](https://github.com/blixtrade/memecoin-scanner): Memecoin Scanner
- [smart-money-tracker](https://github.com/blixtrade/smart-money-tracker): Smart Money Tracker
- [pumpfun-sniper-alerts](https://github.com/blixtrade/pumpfun-sniper-alerts): pump.fun Sniper Alerts
- [memecoin-telegram-bot](https://github.com/blixtrade/memecoin-telegram-bot): Memecoin Telegram Bot
- [pumpfun-discord-alerts](https://github.com/blixtrade/pumpfun-discord-alerts): pump.fun Discord Alerts
- [memecoin-mcp-server](https://github.com/blixtrade/memecoin-mcp-server): Memecoin MCP Server
- [memecoin-portfolio-tracker](https://github.com/blixtrade/memecoin-portfolio-tracker): Memecoin Portfolio Tracker
- [memecoin-copycat-checker](https://github.com/blixtrade/memecoin-copycat-checker): Memecoin Copycat Checker

## Contributing

Issues and pull requests are welcome. If this saved you time, a star helps other people find it.

Not affiliated with pump.fun or any launchpad named here. Nothing here is financial advice.


## Multi-Chain Rug Checkers from Blix Trade

Free, zero-dependency, zero-API-key rug pull & honeypot scanners across major chains:

| Tool | Chains & Checks |
|---|---|
| [**multichain-rug-checker**](https://github.com/blixtrade/multichain-rug-checker) | Universal 15+ chain scanner (ETH, BNB, Base, Arbitrum, Optimism, Polygon, Avalanche, Robinhood Chain, Solana, Sui, TON) |
| [**bnb-rug-checker**](https://github.com/blixtrade/bnb-rug-checker) | BNB Smart Chain (BSC / BEP-20) & Four.meme honeypot simulation, buy/sell taxes, mint, proxy & LP lock |
| [**robinhood-rug-checker**](https://github.com/blixtrade/robinhood-rug-checker) | Robinhood Chain (Mainnet 4663 & Testnet 46630) direct RPC bytecode disassembly, EIP-1967 proxy & holders |
| [**solana-rug-checker**](https://github.com/blixtrade/solana-rug-checker) | Solana & pump.fun authorities, Token-2022 traps, holders, liquidity, `--batch-file` & `--csv` |
| [**base-rug-checker**](https://github.com/blixtrade/base-rug-checker) | Base (Chain ID 8453) Clanker, Virtuals, Aerodrome & Uniswap honeypot & rug scanner |
| [**eth-rug-checker**](https://github.com/blixtrade/eth-rug-checker) | Ethereum Mainnet (ERC-20) & Uniswap honeypot simulation, taxes & LP lock scanner |

## License

MIT
