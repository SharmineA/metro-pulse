import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { deploys, hourlyOrders, incidents, kpis, latency } from "./data";

export default function App() {
  return (
    <div className="app">
      <header>
        <div>
          <p className="kicker">Metro Manila · live board</p>
          <h1>Metro Pulse</h1>
        </div>
        <p className="clock">14 Dec 2026 · NCR evening peak</p>
      </header>

      <section className="kpis">
        {kpis.map((kpi) => (
          <article key={kpi.label}>
            <span>{kpi.label}</span>
            <strong>{kpi.value}</strong>
            <em className={kpi.good ? "up" : "down"}>{kpi.delta}</em>
          </article>
        ))}
      </section>

      <section className="charts">
        <article>
          <h2>Orders by corridor</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={hourlyOrders}>
              <CartesianGrid stroke="#24312e" vertical={false} />
              <XAxis dataKey="hour" stroke="#8aa39b" />
              <YAxis stroke="#8aa39b" />
              <Tooltip contentStyle={tooltip} />
              <Legend />
              <Bar dataKey="north" fill="#7bd4c0" radius={[4, 4, 0, 0]} />
              <Bar dataKey="south" fill="#e8c37a" radius={[4, 4, 0, 0]} />
              <Bar dataKey="east" fill="#d9784f" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </article>
        <article>
          <h2>Checkout latency (ms)</h2>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={latency}>
              <CartesianGrid stroke="#24312e" vertical={false} />
              <XAxis dataKey="hour" stroke="#8aa39b" />
              <YAxis stroke="#8aa39b" />
              <Tooltip contentStyle={tooltip} />
              <Area type="monotone" dataKey="p50" stroke="#7bd4c0" fill="#7bd4c033" />
              <Area type="monotone" dataKey="p95" stroke="#e8c37a" fill="#e8c37a22" />
              <Area type="monotone" dataKey="p99" stroke="#d9784f" fill="#d9784f18" />
            </AreaChart>
          </ResponsiveContainer>
        </article>
      </section>

      <section className="tables">
        <article>
          <h2>Incidents</h2>
          <ul>
            {incidents.map((item) => (
              <li key={item.id}>
                <div className="row-head">
                  <span className={`sev ${item.sev}`}>{item.sev}</span>
                  <strong>{item.title}</strong>
                  <em>{item.age}</em>
                </div>
                <p>
                  {item.id} · {item.owner}
                </p>
                <p className="note">{item.note}</p>
              </li>
            ))}
          </ul>
        </article>
        <article>
          <h2>Recent deploys</h2>
          <table>
            <thead>
              <tr>
                <th>Service</th>
                <th>Version</th>
                <th>Env</th>
                <th>By</th>
                <th>When</th>
              </tr>
            </thead>
            <tbody>
              {deploys.map((row) => (
                <tr key={row.service + row.version}>
                  <td>{row.service}</td>
                  <td className="mono">{row.version}</td>
                  <td>{row.env}</td>
                  <td>{row.by}</td>
                  <td>{row.when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>
      </section>
    </div>
  );
}

const tooltip = {
  background: "#101816",
  border: "1px solid #2c3c38",
  color: "#e8f0ed",
};
