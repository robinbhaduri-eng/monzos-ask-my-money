# MonzOS Ask My Money Demo

A self-contained static prototype for a two-minute Product Director demo with Rich Cadman.

**Live demo:** https://robinbhaduri-eng.github.io/monzos-ask-my-money/

## What It Shows

Search evolves from retrieval into an "Ask Anything" co-pilot surface:

1. The customer opens Search from a Monzo-style home screen.
2. They ask: "Can I afford a £1,400 flight in August?"
3. Monzo reasons from hardcoded customer state: balance, expected salary, bills, usual spend, Holiday Pot, connected Amex balance, and comfort buffer.
4. The answer is inspectable through "Why we think this."
5. The action is constrained and reversible: create a Flight Pot plan, with no autonomous money movement.

## Local Test

Open `index.html` directly in a browser, or run:

```bash
python3 -m http.server 5173
```

Then visit:

```text
http://localhost:5173/
```

## Demo Talk Track

Use the `Demo script` button to open the two-minute walkthrough and trade-offs:

- Trust vs automation
- LTV vs CSX
- Data completeness
- Reliability and explainability

## GitHub Pages

This repo is served by GitHub Pages from the `main` branch root. Any change pushed to `main` will redeploy automatically.
