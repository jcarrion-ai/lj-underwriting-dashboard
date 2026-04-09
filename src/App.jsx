import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, PieChart, Pie, Cell, ScatterChart, Scatter, ZAxis } from "recharts";

const NAVY = "#1a2744";
const BLUE = "#2c5f8a";
const TEAL = "#2a8c7a";
const GOLD = "#c5973e";
const RED = "#c44e4e";
const GREEN = "#3a9e5c";
const LIGHT = "#f7f8fa";

const deals = [
  { id: 1, name: "Baldwin Park", city: "Staunton", state: "VA", care: "IL/AL", units: null, status: "Live", occEntry: null, occCurrent: null, noiCurrent: null, noiStab: null, payroll: null, capex: null, laborTier: 2, score: null },
  { id: 2, name: "Merrillville", city: "Merrillville", state: "IN", care: "MC", units: null, status: "Stabilized", occEntry: 0.47, occCurrent: 1.0, noiCurrent: null, noiStab: null, payroll: null, capex: 1000000, laborTier: 1, score: null },
  { id: 3, name: "CCH (Woburn)", city: "Woburn", state: "MA", care: "AL/MC", units: null, status: "Challenged", occEntry: null, occCurrent: 0.915, noiCurrent: null, noiStab: null, payroll: 0.47, capex: null, laborTier: 3, score: null },
  { id: 4, name: "Granbury", city: "Granbury", state: "TX", care: null, units: null, status: "Live", occEntry: null, occCurrent: null, noiCurrent: null, noiStab: null, payroll: null, capex: null, laborTier: 1, score: null },
  { id: 5, name: "The Hills", city: "Canton", state: "OH", care: null, units: null, status: "Distressed", occEntry: null, occCurrent: null, noiCurrent: 390000, noiStab: null, payroll: null, capex: null, laborTier: 2, score: null },
  { id: 6, name: "Glendale", city: "Toledo", state: "OH", care: "MC", units: null, status: "Turnaround", occEntry: null, occCurrent: null, noiCurrent: null, noiStab: null, payroll: null, capex: null, laborTier: 2, score: null },
  { id: 7, name: "Valparaiso", city: "Valparaiso", state: "IN", care: null, units: null, status: "Live", occEntry: null, occCurrent: null, noiCurrent: null, noiStab: null, payroll: null, capex: null, laborTier: 1, score: null },
  { id: 8, name: "West Hartford", city: "West Hartford", state: "CT", care: null, units: null, status: "Challenged", occEntry: null, occCurrent: null, noiCurrent: null, noiStab: null, payroll: null, capex: null, laborTier: 3, score: null },
  { id: 9, name: "Maybelle Carter", city: "Madison", state: "TN", care: "IL/AL/MC", units: 133, status: "Stabilized", occEntry: 0.61, occCurrent: 0.97, noiCurrent: null, noiStab: null, payroll: null, capex: 5000000, laborTier: 1, score: null },
  { id: 10, name: "Port St. Lucie", city: "Port St. Lucie", state: "FL", care: "IL", units: 159, status: "Lease-Up", occEntry: 0.0, occCurrent: null, noiCurrent: null, noiStab: 4000000, payroll: null, capex: null, laborTier: 2, score: null },
  { id: 11, name: "Ft Worth AA", city: "Fort Worth", state: "TX", care: "Active Adult", units: null, status: "Live", occEntry: null, occCurrent: null, noiCurrent: null, noiStab: null, payroll: null, capex: null, laborTier: 1, score: null },
  { id: 12, name: "River Bend", city: "Rochester", state: "MN", care: null, units: null, status: "Recovering", occEntry: null, occCurrent: null, noiCurrent: null, noiStab: null, payroll: null, capex: null, laborTier: 2, score: null },
  { id: 13, name: "Woodlands", city: "Lincoln", state: "NE", care: "AL/MC", units: 89, status: "Stabilized", occEntry: 0.93, occCurrent: 0.96, noiCurrent: null, noiStab: null, payroll: null, capex: null, laborTier: 2, score: null },
  { id: "P1", name: "Winnwood", city: "Marietta", state: "GA", care: "IL/AL/MC", units: 202, status: "Pipeline", occEntry: 0.88, occCurrent: 0.88, noiCurrent: 2750000, noiStab: 3500000, payroll: 0.30, capex: null, laborTier: 1, score: 89 },
  { id: "P2", name: "Greer", city: "Greer", state: "SC", care: "AL/MC", units: null, status: "Pipeline", occEntry: 0.935, occCurrent: 0.935, noiCurrent: null, noiStab: null, payroll: 0.30, capex: null, laborTier: 1, score: 76 },
];

const laborData = [
  { state: "SC", tier: "Tier 1", minWage: 7.25, cnaAvg: 15.0, payroll: 30, assets: 1 },
  { state: "TX", tier: "Tier 1", minWage: 7.25, cnaAvg: 15.5, payroll: 30, assets: 3 },
  { state: "IN", tier: "Tier 1", minWage: 7.25, cnaAvg: 15.5, payroll: 32, assets: 2 },
  { state: "GA", tier: "Tier 1", minWage: 7.25, cnaAvg: 15.5, payroll: 32, assets: 1 },
  { state: "TN", tier: "Tier 1", minWage: 7.25, cnaAvg: 15.5, payroll: 32, assets: 1 },
  { state: "OH", tier: "Tier 2", minWage: 10.45, cnaAvg: 17.0, payroll: 36, assets: 2 },
  { state: "NE", tier: "Tier 2", minWage: 12.0, cnaAvg: 16.5, payroll: 34, assets: 1 },
  { state: "VA", tier: "Tier 2", minWage: 12.41, cnaAvg: 17.0, payroll: 35, assets: 1 },
  { state: "FL", tier: "Tier 2", minWage: 13.0, cnaAvg: 17.0, payroll: 34, assets: 1 },
  { state: "MN", tier: "Tier 2", minWage: 10.85, cnaAvg: 18.0, payroll: 36, assets: 1 },
  { state: "CT", tier: "Tier 3", minWage: 16.35, cnaAvg: 22.0, payroll: 44, assets: 1 },
  { state: "MA", tier: "Tier 3", minWage: 15.0, cnaAvg: 20.0, payroll: 47, assets: 1 },
];

const occTrajectory = [
  { name: "Merrillville", entry: 47, current: 100, gain: 53, months: 24, status: "Outperformed" },
  { name: "Maybelle Carter", entry: 61, current: 97, gain: 36, months: 36, status: "Outperformed" },
  { name: "Woodlands", entry: 93, current: 96, gain: 3, months: 12, status: "On Plan" },
  { name: "CCH Woburn", entry: 85, current: 91.5, gain: 6.5, months: 36, status: "Underperforming" },
  { name: "Winnwood*", entry: 88, current: 88, gain: 0, months: 0, status: "Pipeline" },
  { name: "Greer*", entry: 93.5, current: 93.5, gain: 0, months: 0, status: "Pipeline" },
];

const dealScoreFeatures = [
  { feature: "Rent Gap", weight: 25, winnwood: 9, greer: 7 },
  { feature: "Labor Cost", weight: 20, winnwood: 10, greer: 10 },
  { feature: "Supply Risk", weight: 15, winnwood: 10, greer: 9 },
  { feature: "Conversion", weight: 15, winnwood: 10, greer: 5 },
  { feature: "Demographics", weight: 10, winnwood: 9, greer: 8 },
  { feature: "Vintage", weight: 5, winnwood: 6, greer: 9 },
  { feature: "Competition", weight: 5, winnwood: 4, greer: 8 },
  { feature: "Leadership", weight: 5, winnwood: 5, greer: 2 },
];

const radarData = dealScoreFeatures.map(f => ({
  feature: f.feature,
  Winnwood: f.winnwood,
  Greer: f.greer,
}));

const lessons = [
  { id: 1, title: "Heavy upfront capex destroys occupancy", rule: "Cap Year 1 at $10K/unit, phase rest over 24 months", confidence: "HIGH", icon: "🏗" },
  { id: 2, title: "Non-growth markets have structural ceilings", rule: "Avoid or require 40%+ discount to replacement cost", confidence: "HIGH", icon: "📉" },
  { id: 3, title: "ED stability is the #1 operational predictor", rule: "Require ED confirmed pre-close. Budget $25K/turnover", confidence: "HIGH", icon: "👤" },
  { id: 4, title: "Agency staffing = leading distress indicator", rule: "If >10% agency for 3+ months → structural dependency", confidence: "MOD", icon: "🚨" },
  { id: 5, title: "Care-type conversion is Aviva's best play", rule: "Prioritize multi-building layouts for IL→AL→MC", confidence: "HIGH", icon: "🔄" },
  { id: 6, title: "Below-market rents = best deal signal", rule: "Mandatory screen: Rent Gap ≥15% to PMA", confidence: "HIGH", icon: "💰" },
  { id: 7, title: "Year 1 NOI is 15-25% optimistic", rule: "Apply 20% haircut + 6-month lag to all conversions", confidence: "MOD", icon: "📊" },
  { id: 8, title: "Debt structure makes or breaks thin deals", rule: "Require 1.25x DSCR at Year 1 NOI (not stabilized)", confidence: "HIGH", icon: "🏦" },
  { id: 9, title: "Institutional exits = opportunistic pricing", rule: "20-30% discount achievable on forced sellers", confidence: "MOD", icon: "🎯" },
  { id: 10, title: "Acquisitions beat development on basis", rule: "Target PPU ≤50% of replacement cost (~$400K/unit)", confidence: "HIGH", icon: "📐" },
];

const macroCards = [
  { label: "10Y Treasury", value: "4.31–4.34%", signal: "headwind", note: "Elevated; compresses leveraged returns" },
  { label: "SOFR", value: "3.65%", signal: "neutral", note: "Stable; floating rate debt ~6.0-6.5% all-in" },
  { label: "NIC Occupancy (AL)", value: "87.2%", signal: "tailwind", note: "17 straight quarters of net absorption > openings" },
  { label: "Cap Rates", value: "6.0–6.8%", signal: "tailwind", note: "Down 17bps H2 2025. 83% expect more compression" },
  { label: "CMS Mandate", value: "REPEALED", signal: "tailwind", note: "Effective Feb 2, 2026. Removes $43B cost overhang" },
  { label: "80+ Population", value: "+28% by 2030", signal: "tailwind", note: "600K unit supply gap projected by 2030" },
];

const cadenceData = [
  { year: "2022", deals: 5, label: "Heavy" },
  { year: "2023", deals: 2, label: "Selective" },
  { year: "2024", deals: 1, label: "PSL only" },
  { year: "2025", deals: 0, label: "Pipeline" },
  { year: "2026 YTD", deals: 0, label: "2 under LOI" },
  { year: "2026 Target", deals: 8, label: "8-12 goal" },
];

const tierPayrollPie = [
  { name: "Tier 1 (Low)", value: 7, payroll: 31 },
  { name: "Tier 2 (Mod)", value: 5, payroll: 35 },
  { name: "Tier 3 (High)", value: 2, payroll: 45.5 },
];
const PIE_COLORS = [GREEN, GOLD, RED];

function StatusBadge({ status }) {
  const colors = {
    Stabilized: { bg: "#d4edda", text: "#155724" },
    Live: { bg: "#d1ecf1", text: "#0c5460" },
    Pipeline: { bg: "#cce5ff", text: "#004085" },
    Challenged: { bg: "#fff3cd", text: "#856404" },
    Distressed: { bg: "#f8d7da", text: "#721c24" },
    Turnaround: { bg: "#f8d7da", text: "#721c24" },
    Recovering: { bg: "#fff3cd", text: "#856404" },
    "Lease-Up": { bg: "#d1ecf1", text: "#0c5460" },
  };
  const c = colors[status] || { bg: "#e2e8f0", text: "#4a5568" };
  return <span style={{ background: c.bg, color: c.text, padding: "2px 10px", borderRadius: 12, fontSize: 11, fontWeight: 700 }}>{status}</span>;
}

function Card({ children, style }) {
  return <div style={{ background: "#fff", border: "1px solid #dce0e6", borderRadius: 10, padding: 20, ...style }}>{children}</div>;
}

function MetricCard({ label, value, sub, color }) {
  return (
    <div style={{ background: LIGHT, border: "1px solid #dce0e6", borderRadius: 10, padding: "16px 20px", textAlign: "center", minWidth: 140 }}>
      <div style={{ fontSize: 11, color: "#6b7280", textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 700 }}>{label}</div>
      <div style={{ fontSize: 26, fontWeight: 800, color: color || NAVY, margin: "4px 0" }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: "#6b7280" }}>{sub}</div>}
    </div>
  );
}

export default function Dashboard() {
  const [tab, setTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Portfolio Overview" },
    { id: "labor", label: "Labor Intelligence" },
    { id: "occupancy", label: "Occupancy Trends" },
    { id: "scoring", label: "Deal Scoring" },
    { id: "lessons", label: "Lessons & Predictions" },
    { id: "macro", label: "Macro Signals" },
  ];

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#f0f2f5", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ background: NAVY, color: "#fff", padding: "28px 32px 20px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ fontSize: 22, fontWeight: 800 }}>Lloyd Jones / Aviva Senior Living</div>
          <div style={{ fontSize: 14, color: "#8899b0", marginTop: 2 }}>Underwriting Intelligence Dashboard — All Past Deals</div>
          <div style={{ display: "flex", gap: 16, marginTop: 14, flexWrap: "wrap" }}>
            {[`April 8, 2026`, `13 Live Assets + 2 Pipeline`, `4+ Years of Deal Data`].map(t => (
              <span key={t} style={{ background: "rgba(255,255,255,0.08)", padding: "4px 12px", borderRadius: 4, fontSize: 12, color: "#a8b8cc" }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Nav */}
      <div style={{ background: "#fff", borderBottom: "1px solid #dce0e6", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", gap: 4, padding: "8px 32px", flexWrap: "wrap" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: "8px 16px", borderRadius: 6, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600,
              background: tab === t.id ? BLUE : "transparent", color: tab === t.id ? "#fff" : BLUE,
            }}>{t.label}</button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 32px" }}>

        {/* ======== OVERVIEW ======== */}
        {tab === "overview" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 14, marginBottom: 24 }}>
              <MetricCard label="Total Assets" value="15" sub="13 live + 2 pipeline" />
              <MetricCard label="States" value="12" sub="across 3 labor tiers" />
              <MetricCard label="Stabilized" value="3" sub="Merrillville, Maybelle, Woodlands" color={GREEN} />
              <MetricCard label="Challenged" value="4" sub="CCH, Hills, Glendale, W.Hartford" color={RED} />
              <MetricCard label="Pipeline Score" value="89 / 76" sub="Winnwood / Greer" color={BLUE} />
              <MetricCard label="2026 Target" value="8-12" sub="deals this year" color={GOLD} />
            </div>

            <Card>
              <div style={{ fontSize: 15, fontWeight: 700, color: NAVY, marginBottom: 12 }}>Acquisition Cadence</div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={cadenceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e8eaee" />
                  <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(v) => [`${v} deals`]} />
                  <Bar dataKey="deals" fill={BLUE} radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            <Card style={{ marginTop: 16 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: NAVY, marginBottom: 12 }}>Full Deal Matrix</div>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                  <thead>
                    <tr style={{ background: NAVY, color: "#fff" }}>
                      {["#", "Community", "Location", "Care", "Units", "Status", "Occ (Entry)", "Occ (Now)", "Payroll %", "Labor Tier", "Score"].map(h => (
                        <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 600, fontSize: 11 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {deals.map((d, i) => (
                      <tr key={d.id} style={{ background: i % 2 === 0 ? LIGHT : "#fff", borderBottom: "1px solid #e8eaee" }}>
                        <td style={{ padding: "7px 10px", fontWeight: 600 }}>{d.id}</td>
                        <td style={{ padding: "7px 10px", fontWeight: 600 }}>{d.name}</td>
                        <td style={{ padding: "7px 10px" }}>{d.city}, {d.state}</td>
                        <td style={{ padding: "7px 10px" }}>{d.care || <span style={{ color: "#c44e4e", fontStyle: "italic" }}>Missing</span>}</td>
                        <td style={{ padding: "7px 10px" }}>{d.units || "—"}</td>
                        <td style={{ padding: "7px 10px" }}><StatusBadge status={d.status} /></td>
                        <td style={{ padding: "7px 10px" }}>{d.occEntry != null ? `${(d.occEntry*100).toFixed(1)}%` : "—"}</td>
                        <td style={{ padding: "7px 10px" }}>{d.occCurrent != null ? `${(d.occCurrent*100).toFixed(1)}%` : "—"}</td>
                        <td style={{ padding: "7px 10px" }}>{d.payroll != null ? `${(d.payroll*100).toFixed(0)}%` : "—"}</td>
                        <td style={{ padding: "7px 10px" }}>
                          <span style={{ background: d.laborTier === 1 ? "#d4edda" : d.laborTier === 2 ? "#fff3cd" : "#f8d7da", color: d.laborTier === 1 ? "#155724" : d.laborTier === 2 ? "#856404" : "#721c24", padding: "2px 8px", borderRadius: 8, fontSize: 10, fontWeight: 700 }}>
                            {d.laborTier === 1 ? "Low" : d.laborTier === 2 ? "Mod" : "High"}
                          </span>
                        </td>
                        <td style={{ padding: "7px 10px", fontWeight: 700, color: d.score >= 80 ? GREEN : d.score >= 70 ? GOLD : d.score ? RED : "#999" }}>{d.score || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}

        {/* ======== LABOR ======== */}
        {tab === "labor" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14, marginBottom: 24 }}>
              <MetricCard label="Tier 1 Payroll" value="31%" sub="SC, TX, IN, GA, TN" color={GREEN} />
              <MetricCard label="Tier 2 Payroll" value="35%" sub="OH, NE, VA, FL, MN" color={GOLD} />
              <MetricCard label="Tier 3 Payroll" value="45.5%" sub="CT, MA" color={RED} />
              <MetricCard label="Spread" value="16 ppts" sub="Largest NOI margin driver" color={RED} />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
              <Card>
                <div style={{ fontSize: 15, fontWeight: 700, color: NAVY, marginBottom: 12 }}>CNA Avg Wage & Payroll % by State</div>
                <ResponsiveContainer width="100%" height={320}>
                  <BarChart data={laborData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#e8eaee" />
                    <XAxis type="number" tick={{ fontSize: 11 }} />
                    <YAxis type="category" dataKey="state" tick={{ fontSize: 11 }} width={30} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="cnaAvg" fill={BLUE} name="CNA Avg $/hr" radius={[0,4,4,0]} />
                    <Bar dataKey="payroll" fill={GOLD} name="Payroll % Rev" radius={[0,4,4,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              <Card>
                <div style={{ fontSize: 15, fontWeight: 700, color: NAVY, marginBottom: 12 }}>Assets by Labor Tier</div>
                <ResponsiveContainer width="100%" height={320}>
                  <PieChart>
                    <Pie data={tierPayrollPie} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label={({ name, value, payroll }) => `${name}: ${value} assets (${payroll}%)`}>
                      {tierPayrollPie.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                    </Pie>
                    <Tooltip formatter={(v, n, p) => [`${v} assets, Payroll: ${p.payload.payroll}%`]} />
                  </PieChart>
                </ResponsiveContainer>
              </Card>
            </div>

            <Card>
              <div style={{ fontSize: 15, fontWeight: 700, color: NAVY, marginBottom: 8 }}>Predictive Rule</div>
              <div style={{ background: "#fdf0f0", border: "1px solid #e8c4c4", borderRadius: 8, padding: 16 }}>
                <div style={{ fontWeight: 700, color: RED, fontSize: 14 }}>If Payroll % {">"} 38% → NOI margin will structurally underperform</div>
                <div style={{ color: "#555", fontSize: 13, marginTop: 6 }}>Screen for Tier 1 states (SC, TX, IN, GA, TN) to maximize margin predictability. The 16 ppt payroll spread is the single largest NOI margin driver across the entire portfolio.</div>
              </div>
            </Card>
          </div>
        )}

        {/* ======== OCCUPANCY ======== */}
        {tab === "occupancy" && (
          <div>
            <Card style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: NAVY, marginBottom: 12 }}>Occupancy Trajectory: Entry vs. Current</div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={occTrajectory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e8eaee" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} tickFormatter={v => `${v}%`} />
                  <Tooltip formatter={v => `${v}%`} />
                  <Legend />
                  <Bar dataKey="entry" fill="#94a3b8" name="Occupancy at Entry" radius={[4,4,0,0]} />
                  <Bar dataKey="current" fill={TEAL} name="Current Occupancy" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
              <Card>
                <div style={{ fontSize: 15, fontWeight: 700, color: NAVY, marginBottom: 12 }}>Occ Gain vs. Months to Stabilize</div>
                <ResponsiveContainer width="100%" height={260}>
                  <ScatterChart>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="months" name="Months" tick={{ fontSize: 11 }} label={{ value: "Months to Stabilize", position: "bottom", fontSize: 11 }} />
                    <YAxis dataKey="gain" name="Occ Gain" tick={{ fontSize: 11 }} label={{ value: "Occ Gain (ppts)", angle: -90, position: "insideLeft", fontSize: 11 }} />
                    <ZAxis dataKey="name" />
                    <Tooltip cursor={{ strokeDasharray: "3 3" }} content={({ payload }) => {
                      if (!payload || !payload.length) return null;
                      const d = payload[0].payload;
                      return <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 6, padding: 10, fontSize: 12 }}>
                        <div style={{ fontWeight: 700 }}>{d.name}</div>
                        <div>Gain: +{d.gain} ppts</div>
                        <div>Time: {d.months} months</div>
                        <div>Status: {d.status}</div>
                      </div>;
                    }} />
                    <Scatter data={occTrajectory.filter(d => d.months > 0)} fill={BLUE} />
                  </ScatterChart>
                </ResponsiveContainer>
              </Card>
              <Card>
                <div style={{ fontSize: 15, fontWeight: 700, color: NAVY, marginBottom: 12 }}>Key Patterns</div>
                {[
                  { label: "Care-type conversions", text: "+36 to +53 ppts but 24-36 months", color: GREEN },
                  { label: "Operational optimization", text: "+3 ppts in ~12 months (Woodlands)", color: TEAL },
                  { label: "Heavy upfront capex", text: "Disrupts ops — phase over 24 months", color: RED },
                  { label: "Non-growth markets", text: "Lower recovery ceiling regardless of effort", color: RED },
                  { label: "Bias correction", text: "Add 6 months to all UW ramp timelines", color: GOLD },
                ].map(p => (
                  <div key={p.label} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 8, height: 8, borderRadius: 4, background: p.color, marginTop: 5, flexShrink: 0 }} />
                    <div><span style={{ fontWeight: 700, fontSize: 13 }}>{p.label}:</span> <span style={{ fontSize: 13, color: "#555" }}>{p.text}</span></div>
                  </div>
                ))}
              </Card>
            </div>
          </div>
        )}

        {/* ======== DEAL SCORING ======== */}
        {tab === "scoring" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 24 }}>
              <div style={{ background: "#eefaf3", border: "2px solid " + GREEN, borderRadius: 12, padding: 20, textAlign: "center" }}>
                <div style={{ fontSize: 12, color: GREEN, fontWeight: 700, textTransform: "uppercase" }}>Winnwood (Marietta, GA)</div>
                <div style={{ fontSize: 48, fontWeight: 900, color: GREEN }}>89</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: GREEN }}>STRONG BUY</div>
                <div style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>Confidence band: 82–94</div>
              </div>
              <div style={{ background: "#fff8ee", border: "2px solid " + GOLD, borderRadius: 12, padding: 20, textAlign: "center" }}>
                <div style={{ fontSize: 12, color: GOLD, fontWeight: 700, textTransform: "uppercase" }}>Greer (SC)</div>
                <div style={{ fontSize: 48, fontWeight: 900, color: GOLD }}>76</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: GOLD }}>BUY — Conditional on ED</div>
                <div style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>Confidence band: 68–84</div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <Card>
                <div style={{ fontSize: 15, fontWeight: 700, color: NAVY, marginBottom: 12 }}>Radar: Winnwood vs Greer</div>
                <ResponsiveContainer width="100%" height={320}>
                  <RadarChart data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="feature" tick={{ fontSize: 11 }} />
                    <PolarRadiusAxis domain={[0, 10]} tick={{ fontSize: 10 }} />
                    <Radar name="Winnwood" dataKey="Winnwood" stroke={GREEN} fill={GREEN} fillOpacity={0.2} />
                    <Radar name="Greer" dataKey="Greer" stroke={GOLD} fill={GOLD} fillOpacity={0.2} />
                    <Legend />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </Card>

              <Card>
                <div style={{ fontSize: 15, fontWeight: 700, color: NAVY, marginBottom: 12 }}>Feature Weights & Scores</div>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                  <thead>
                    <tr style={{ background: NAVY, color: "#fff" }}>
                      {["Feature", "Weight", "Winnwood", "Greer"].map(h => (
                        <th key={h} style={{ padding: "7px 10px", textAlign: "left", fontSize: 11 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {dealScoreFeatures.map((f, i) => (
                      <tr key={f.feature} style={{ background: i % 2 === 0 ? LIGHT : "#fff" }}>
                        <td style={{ padding: "6px 10px", fontWeight: 600 }}>{f.feature}</td>
                        <td style={{ padding: "6px 10px" }}>{f.weight}%</td>
                        <td style={{ padding: "6px 10px", fontWeight: 700, color: f.winnwood >= 8 ? GREEN : f.winnwood >= 5 ? GOLD : RED }}>{f.winnwood}/10</td>
                        <td style={{ padding: "6px 10px", fontWeight: 700, color: f.greer >= 8 ? GREEN : f.greer >= 5 ? GOLD : RED }}>{f.greer}/10</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </div>
          </div>
        )}

        {/* ======== LESSONS ======== */}
        {tab === "lessons" && (
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: NAVY, marginBottom: 16 }}>10 Codified Rules from 4+ Years of Deal Data</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {lessons.map(l => (
                <Card key={l.id} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <div style={{ fontSize: 28, flexShrink: 0 }}>{l.icon}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: NAVY, marginBottom: 4 }}>#{l.id}: {l.title}</div>
                    <div style={{ fontSize: 12, color: "#555", marginBottom: 6 }}>{l.rule}</div>
                    <span style={{
                      fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 8,
                      background: l.confidence === "HIGH" ? "#d4edda" : "#fff3cd",
                      color: l.confidence === "HIGH" ? "#155724" : "#856404",
                    }}>{l.confidence} confidence</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* ======== MACRO ======== */}
        {tab === "macro" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 14, marginBottom: 24 }}>
              {macroCards.map(m => (
                <Card key={m.label}>
                  <div style={{ fontSize: 11, color: "#6b7280", textTransform: "uppercase", fontWeight: 700, letterSpacing: 0.5 }}>{m.label}</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: NAVY, margin: "4px 0" }}>{m.value}</div>
                  <span style={{
                    fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 8,
                    background: m.signal === "tailwind" ? "#d4edda" : m.signal === "headwind" ? "#f8d7da" : "#fff3cd",
                    color: m.signal === "tailwind" ? "#155724" : m.signal === "headwind" ? "#721c24" : "#856404",
                  }}>{m.signal.toUpperCase()}</span>
                  <div style={{ fontSize: 12, color: "#555", marginTop: 8 }}>{m.note}</div>
                </Card>
              ))}
            </div>

            <Card>
              <div style={{ fontSize: 15, fontWeight: 700, color: NAVY, marginBottom: 8 }}>Net Assessment</div>
              <div style={{ background: "#eefaf3", border: "1px solid #b7e4c7", borderRadius: 8, padding: 16 }}>
                <div style={{ fontWeight: 700, color: GREEN, fontSize: 14 }}>4 of 6 macro signals are TAILWINDS — strongest alignment since 2022</div>
                <div style={{ color: "#555", fontSize: 13, marginTop: 6 }}>
                  The combination of record occupancy, compressed cap rates, repealed staffing mandates, and accelerating 80+ population growth creates the most favorable acquisition environment since LJ's heavy 2022 vintage. The primary headwind is the elevated rate environment (10Y at 4.3%), which requires disciplined capital structuring — fixed-rate or capped floating — on every deal.
                </div>
              </div>
            </Card>
          </div>
        )}

      </div>

      {/* Footer */}
      <div style={{ background: LIGHT, borderTop: "1px solid #dce0e6", padding: 20, textAlign: "center", fontSize: 11, color: "#6b7280", marginTop: 32 }}>
        Lloyd Jones LLC / Aviva Senior Living — Confidential | Underwriting Intelligence Dashboard | April 8, 2026
      </div>
    </div>
  );
}
