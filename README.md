# Labs by hu7ein

An independent, frontend-only collection of interactive educational experiments.

## Run locally

Use Node.js 20+ for the model tests and Python 3 for local hosting:

```sh
npm test
npm run dev
```

Open http://localhost:8080. No frontend dependencies, accounts, API keys, or backend are required.

## Experiments

- **Swarm intelligence:** local separation, cohesion and alignment; a wrapped 2D world.
- **Fourier drawing:** discrete complex Fourier coefficients and rotating vectors.
- **Video buffering:** simulated segments, bandwidth, latency, buffer and adaptive selection.
- **Phantom traffic jams:** a delayed car-following model on a closed circuit.
- **Concurrency:** deterministic interleaving and conditional database updates.

Each experiment includes model assumptions and further reading. These simulations teach mechanisms; they are not calibrated engineering predictors or a live streaming/CDN/database implementation.

## Deploy

Import this repository as a separate Vercel project. The framework preset is **Other**, root is the repository root, output directory is `public`, and no build or install command is required. See `vercel.json`. No environment variables. Existing Vercel projects and DNS remain independent.

## Files

- `public/`: static application; no prototype archives.
- `tests/`: repeatable model regression tests.
- `public/fonts/`: subsetted open-font assets with original license texts. Labs Sans is a renamed subset of Carlito to respect its reserved font name.

Credit: [Labs by hu7ein](https://github.com/Hu7ein).
