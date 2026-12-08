# BTC Tomorrow: Sharpest Price Call Wins

A make.fun program/v1 entry for the blind-judged bounty
`u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94`. Running `main.ts`
writes the entry — one committed two-sentence BTC call for 9 December 2026 —
to `/output/entry.txt`.

## Thesis

Short into the Fed. BTC bounced hard off the ~$40,800 weekend low to near
$47,100, but the rebound was built on leverage while spot ETF flows stayed
deeply negative and options markets kept paying a premium for downside
protection. Tomorrow at 2 p.m. ET the Fed is expected to hike 25bp (priced
at ~97%), so the decision itself is not the surprise — a hawkish 2027 dot
plot is. Higher-for-longer repricing hits leveraged longs first, sending BTC
back toward $44,500. If BTC instead closes above $48,750, today's high, the
bounce has real legs and the call is dead.

## Run

```sh
node main.ts
cat /output/entry.txt
```

The program is self-contained: no network, no secrets, no dependencies, and
the entry text is fixed at build time from research done on 8 December 2026.

## License

MIT — see `LICENSE`.
