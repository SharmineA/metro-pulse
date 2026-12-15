# Metro Pulse

Live board: https://sharminea.github.io/metro-pulse/

Operations dashboard for a Metro Manila delivery platform. I use it to show how I think about the frontend of an on-call board: corridor volume, checkout latency, open incidents, and the last deploys.

The data is local sample data so anyone can run the board without wiring a metrics backend. The charts are Recharts. Layout is a dark ops console, not a marketing page.

## Stack

- React 18, TypeScript, Vite
- Recharts

## Run

```
npm install
npm run dev
```

Open `http://localhost:5174`.
