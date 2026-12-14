export const kpis = [
  { label: "Orders today", value: "12,840", delta: "+6.2%", good: true },
  { label: "p95 checkout", value: "410 ms", delta: "-38 ms", good: true },
  { label: "Failed payments", value: "0.41%", delta: "+0.08%", good: false },
  { label: "Open incidents", value: "2", delta: "P2 and P3", good: false },
];

export const hourlyOrders = [
  { hour: "06", north: 420, south: 310, east: 180 },
  { hour: "08", north: 980, south: 860, east: 540 },
  { hour: "10", north: 760, south: 690, east: 410 },
  { hour: "12", north: 1320, south: 1180, east: 720 },
  { hour: "14", north: 890, south: 810, east: 460 },
  { hour: "16", north: 1010, south: 940, east: 590 },
  { hour: "18", north: 1540, south: 1410, east: 880 },
  { hour: "20", north: 1180, south: 990, east: 640 },
];

export const latency = [
  { hour: "08", p50: 180, p95: 420, p99: 780 },
  { hour: "10", p50: 170, p95: 390, p99: 710 },
  { hour: "12", p50: 210, p95: 510, p99: 940 },
  { hour: "14", p50: 160, p95: 360, p99: 680 },
  { hour: "16", p50: 175, p95: 400, p99: 720 },
  { hour: "18", p50: 230, p95: 560, p99: 1010 },
  { hour: "20", p50: 190, p95: 410, p99: 760 },
];

export const incidents = [
  {
    id: "INC-1842",
    sev: "P2",
    title: "Maya checkout timeouts in NCR South",
    owner: "Sharmine Alquiza",
    age: "46m",
    note: "Payment webhooks delayed. Failover to card-on-file path is up.",
  },
  {
    id: "INC-1841",
    sev: "P3",
    title: "Rider app map tiles stale in Caloocan",
    owner: "Jonah Cruz",
    age: "2h",
    note: "CDN cache purge issued. Waiting on provider ETA.",
  },
  {
    id: "INC-1838",
    sev: "P4",
    title: "Promo banner copy wrong on iOS 17",
    owner: "Rica Santos",
    age: "1d",
    note: "Fix shipped in 4.18.2. Monitoring crash-free session rate.",
  },
];

export const deploys = [
  { service: "checkout-api", version: "2026.12.13-54", env: "prod", by: "Sharmine Alquiza", when: "07:12" },
  { service: "catalog-bff", version: "2026.12.13-18", env: "prod", by: "Jonah Cruz", when: "06:41" },
  { service: "rider-web", version: "4.18.2", env: "prod", by: "Rica Santos", when: "22:05" },
  { service: "orion-catalog", version: "1.0.0", env: "staging", by: "Sharmine Alquiza", when: "21:18" },
];
