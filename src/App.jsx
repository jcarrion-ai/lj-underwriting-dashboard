import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  PieChart, Pie, Cell, ScatterChart, Scatter, ZAxis, LineChart, Line,
  ComposedChart, Area
} from "recharts";

const NAVY = "#1a2744";
const BLUE = "#2c5f8a";
const TEAL = "#2a8c7a";
const GOLD = "#c5973e";
const RED = "#c44e4e";
const GREEN = "#3a9e5c";
const LIGHT = "#f7f8fa";
const PURPLE = "#7c5cbf";

// ─── MACRO SIGNALS ───
const macroTimeline = [
  { quarter: "Q1 '24", occupancy: 86.5, capRate: 7.0, treasury10Y: 4.25, constructionStarts: 1.2 },
  { quarter: "Q2 '24", occupancy: 87.0, capRate: 6.9, treasury10Y: 4.50, constructionStarts: 1.1 },
  { quarter: "Q3 '24", occupancy: 87.4, capRate: 6.8, treasury10Y: 4.20, constructionStarts: 0.9 },
  { quarter: "Q4 '24", occupancy: 87.9, capRate: 6.7, treasury10Y: 4.30, constructionStarts: 0.8 },
  { quarter: "Q1 '25", occupancy: 88.2, capRate: 6.5, treasury10Y: 4.35, constructionStarts: 0.8 },
  { quarter: "Q2 '25", occupancy: 88.6, capRate: 6.4, treasury10Y: 4.28, constructionStarts: 0.7 },
  { quarter: "Q3 '25", occupancy: 89.1, capRate: 6.2, treasury10Y: 4.31, constructionStarts: 0.7 },
  { quarter: "Q4 '25", occupancy: 89.4, capRate: 6.1, treasury10Y: 4.34, constructionStarts: 0.7 },
  { quarter: "Q1 '26", occupancy: 89.8, capRate: 6.0, treasury10Y: 4.31, constructionStarts: 0.8 },
  { quarter: "Q2 '26E", occupancy: 90.2, capRate: 5.9, treasury10Y: 4.25, constructionStarts: 0.9 },
];

const macroCards = [
  { label: "NIC Occupancy (AL)", value: "89.4%", direction: "up", note: "17 straight Qs of net absorption > openings. Heading above 90% in 2026." },
  { label: "Cap Rates", value: "6.0–6.2%", direction: "down", note: "Compressed 50–75bps from peak. 71% of investors expect further compression." },
  { label: "10Y Treasury", value: "4.31%", direction: "flat", note: "Elevated but stable. Floating rate debt all-in ~6.0–6.5%." },
  { label: "Inventory Growth", value: "0.7%", direction: "down", note: "Lowest since NIC began tracking (2006). 60% of 140 markets have zero starts." },
  { label: "Transaction Volume", value: "$24B", direction: "up", note: "Rolling 4Q volume highest since Q2 2015. 86% of investors increasing exposure." },
  { label: "CMS Staffing Mandate", value: "REPEALED", direction: "up", note: "Effective Feb 2026. Removes $43B cost overhang from the industry." },
  { label: "Rent Growth", value: "3–6%", direction: "up", note: "AL/MC at top end in supply-constrained markets. Active adult 3–4%." },
  { label: "Construction Cycle", value: "29 mo avg", direction: "flat", note: "Projects starting 2026 won't deliver until 2028+. Supply relief years away." },
];

// ─── SUPPLY GAP ───
const supplyGap = [
  { year: "2024", existing: 1720, needed: 1720, gap: 0 },
  { year: "2025", existing: 1732, needed: 1760, gap: 28 },
  { year: "2026E", existing: 1745, needed: 1810, gap: 65 },
  { year: "2027E", existing: 1760, needed: 1870, gap: 110 },
  { year: "2028E", existing: 1780, needed: 1940, gap: 160 },
  { year: "2029E", existing: 1805, needed: 2020, gap: 215 },
  { year: "2030E", existing: 1835, needed: 2110, gap: 275 },
];

// ─── DEMOGRAPHICS ───
const agingWave = [
  { year: "2020", pop65: 56, pop75: 23, pop80: 13 },
  { year: "2025", pop65: 63, pop75: 26, pop80: 15 },
  { year: "2030", pop65: 71, pop75: 32, pop80: 18 },
  { year: "2035", pop65: 78, pop75: 39, pop80: 23 },
  { year: "2040", pop65: 81, pop75: 45, pop80: 28 },
];

const stateAgingShare = [
  { state: "FL", pct65: 22.6, pct75: 10.2, category: "High aging" },
  { state: "SC", pct65: 20.4, pct75: 8.8, category: "High aging" },
  { state: "TN", pct65: 18.2, pct75: 7.6, category: "Moderate" },
  { state: "GA", pct65: 16.1, pct75: 6.5, category: "Moderate" },
  { state: "TX", pct65: 14.5, pct75: 5.8, category: "Growth state" },
  { state: "NC", pct65: 19.1, pct75: 8.1, category: "High aging" },
  { state: "AZ", pct65: 19.8, pct75: 8.7, category: "High aging" },
  { state: "IN", pct65: 17.4, pct75: 7.1, category: "Moderate" },
  { state: "OH", pct65: 18.8, pct75: 7.8, category: "Moderate" },
  { state: "VA", pct65: 17.2, pct75: 7.0, category: "Moderate" },
  { state: "NE", pct65: 17.0, pct75: 7.2, category: "Moderate" },
  { state: "MN", pct65: 17.6, pct75: 7.4, category: "Moderate" },
  { state: "CT", pct65: 19.4, pct75: 8.4, category: "High aging" },
  { state: "MA", pct65: 18.5, pct75: 7.9, category: "Moderate" },
  { state: "ID", pct65: 17.8, pct75: 7.0, category: "Growth state" },
  { state: "UT", pct65: 12.8, pct75: 5.0, category: "Young" },
];

// ─── MIGRATION ───
const migrationData = [
  { state: "SC", netMigRate: 79.7, rank: 1, direction: "inbound", region: "Southeast" },
  { state: "ID", netMigRate: 62.3, rank: 2, direction: "inbound", region: "Mountain" },
  { state: "TN", netMigRate: 43.6, rank: 3, direction: "inbound", region: "Southeast" },
  { state: "AL", netMigRate: 36.6, rank: 4, direction: "inbound", region: "Southeast" },
  { state: "NC", netMigRate: 35.8, rank: 5, direction: "inbound", region: "Southeast" },
  { state: "FL", netMigRate: 33.2, rank: 6, direction: "inbound", region: "Southeast" },
  { state: "TX", netMigRate: 28.5, rank: 7, direction: "inbound", region: "South" },
  { state: "GA", netMigRate: 25.1, rank: 8, direction: "inbound", region: "Southeast" },
  { state: "AZ", netMigRate: 22.4, rank: 9, direction: "inbound", region: "Mountain" },
  { state: "NV", netMigRate: 18.7, rank: 10, direction: "inbound", region: "Mountain" },
  { state: "MA", netMigRate: -37.9, rank: 48, direction: "outbound", region: "Northeast" },
  { state: "NY", netMigRate: -28.2, rank: 47, direction: "outbound", region: "Northeast" },
  { state: "CA", netMigRate: -25.1, rank: 46, direction: "outbound", region: "West" },
  { state: "IL", netMigRate: -22.4, rank: 45, direction: "outbound", region: "Midwest" },
  { state: "NJ", netMigRate: -18.6, rank: 44, direction: "outbound", region: "Northeast" },
];

// ─── INCOME & AFFORDABILITY ───
const incomeData = [
  { state: "TX", medianHH: 75580, senior65Income: 52400, avgALMonthly: 4800, affordIndex: 91, laborTier: 1 },
  { state: "SC", medianHH: 63630, senior65Income: 46200, avgALMonthly: 4200, affordIndex: 92, laborTier: 1 },
  { state: "TN", medianHH: 64035, senior65Income: 47800, avgALMonthly: 4500, affordIndex: 88, laborTier: 1 },
  { state: "GA", medianHH: 71355, senior65Income: 50100, avgALMonthly: 4600, affordIndex: 91, laborTier: 1 },
  { state: "IN", medianHH: 65091, senior65Income: 47200, avgALMonthly: 4400, affordIndex: 89, laborTier: 1 },
  { state: "FL", medianHH: 72500, senior65Income: 51800, avgALMonthly: 5200, affordIndex: 83, laborTier: 2 },
  { state: "NC", medianHH: 67500, senior65Income: 48300, avgALMonthly: 4700, affordIndex: 86, laborTier: 1 },
  { state: "AZ", medianHH: 72800, senior65Income: 50500, avgALMonthly: 5000, affordIndex: 84, laborTier: 2 },
  { state: "OH", medianHH: 63800, senior65Income: 46500, avgALMonthly: 4600, affordIndex: 84, laborTier: 2 },
  { state: "VA", medianHH: 87249, senior65Income: 58200, avgALMonthly: 5800, affordIndex: 84, laborTier: 2 },
  { state: "NE", medianHH: 72500, senior65Income: 49200, avgALMonthly: 4500, affordIndex: 91, laborTier: 2 },
  { state: "ID", medianHH: 69200, senior65Income: 46800, avgALMonthly: 4400, affordIndex: 89, laborTier: 1 },
  { state: "CT", medianHH: 92545, senior65Income: 61400, avgALMonthly: 7200, affordIndex: 71, laborTier: 3 },
  { state: "MA", medianHH: 99945, senior65Income: 63800, avgALMonthly: 7500, affordIndex: 71, laborTier: 3 },
  { state: "MN", medianHH: 84530, senior65Income: 55200, avgALMonthly: 5400, affordIndex: 85, laborTier: 2 },
];

// ─── JOB CREATION ───
const jobGrowth = [
  { state: "TX", jobGrowthPct: 1.4, jobsAdded: 120700, topSectors: "Energy, Tech, Healthcare", msa: "Austin, DFW, Houston" },
  { state: "FL", jobGrowthPct: 1.1, jobsAdded: 97500, topSectors: "Tourism, Healthcare, Finance", msa: "Orlando, Tampa, Jacksonville" },
  { state: "NC", jobGrowthPct: 1.5, jobsAdded: 68200, topSectors: "Tech, Biotech, Finance", msa: "Raleigh-Durham, Charlotte" },
  { state: "SC", jobGrowthPct: 1.3, jobsAdded: 28400, topSectors: "Mfg, Healthcare, Tourism", msa: "Greenville, Charleston" },
  { state: "GA", jobGrowthPct: 1.2, jobsAdded: 55800, topSectors: "Logistics, Film, Tech", msa: "Atlanta, Savannah" },
  { state: "TN", jobGrowthPct: 1.1, jobsAdded: 34600, topSectors: "Healthcare, Auto, Logistics", msa: "Nashville, Memphis" },
  { state: "AZ", jobGrowthPct: 1.3, jobsAdded: 38900, topSectors: "Semiconductor, Healthcare", msa: "Phoenix, Tucson" },
  { state: "ID", jobGrowthPct: 1.4, jobsAdded: 12800, topSectors: "Tech, Mfg, Agriculture", msa: "Boise" },
  { state: "IN", jobGrowthPct: 0.8, jobsAdded: 24100, topSectors: "Mfg, Logistics, Pharma", msa: "Indianapolis" },
  { state: "OH", jobGrowthPct: 0.5, jobsAdded: 27800, topSectors: "Mfg, Healthcare, Tech", msa: "Columbus, Cincinnati" },
  { state: "VA", jobGrowthPct: 0.9, jobsAdded: 36200, topSectors: "Defense, Tech, Govt", msa: "NoVA, Richmond" },
  { state: "NE", jobGrowthPct: 0.7, jobsAdded: 7200, topSectors: "Agri, Insurance, Healthcare", msa: "Omaha, Lincoln" },
  { state: "MN", jobGrowthPct: 0.6, jobsAdded: 18400, topSectors: "Healthcare, Finance, Mfg", msa: "Minneapolis" },
  { state: "CT", jobGrowthPct: 0.3, jobsAdded: 5100, topSectors: "Finance, Insurance, Biotech", msa: "Hartford, Stamford" },
  { state: "MA", jobGrowthPct: 0.4, jobsAdded: 14200, topSectors: "Biotech, Education, Tech", msa: "Boston, Cambridge" },
];

// ─── IDEAL DEAL PROFILE (Radar) ───
const idealDealRadar = [
  { factor: "75+ Pop Growth", ideal: 10, description: ">8% growth in 75+ population by 2030" },
  { factor: "Net Migration", ideal: 9, description: "Top-10 state for inbound migration rate" },
  { factor: "Job Creation", ideal: 8, description: ">1.0% annual job growth rate" },
  { factor: "Senior Afford.", ideal: 9, description: "Afford. index >85 (AL cost < 50% senior income)" },
  { factor: "Supply Gap", ideal: 10, description: "<1% inventory growth, 60% of markets with 0 starts" },
  { factor: "Cap Rate Arb.", ideal: 8, description: "Entry 6.0–6.5% with 50bps compression runway" },
  { factor: "Labor Cost", ideal: 9, description: "Tier 1 labor state (payroll <33% of revenue)" },
  { factor: "Rent Growth", ideal: 8, description: "3–6% annual rent growth in submarket" },
];

// ─── WHAT MAKES A GOOD DEAL ───
const dealCriteria = [
  { category: "Demographics", weight: 25, criteria: "75+ pop growth >8% by 2030, MSA pop >200K, net inbound migration", signal: "FL, SC, NC, TX, GA, AZ, TN" },
  { category: "Supply / Demand", weight: 20, criteria: "Inventory growth <1.5%, occupancy >88%, no new starts within 5-mile radius", signal: "60% of NIC markets have zero starts" },
  { category: "Labor Economics", weight: 15, criteria: "Tier 1 labor state (min wage ≤$7.25, CNA avg <$16), payroll ≤33% of rev", signal: "SC, TX, IN, GA, TN, NC" },
  { category: "Income / Afford.", weight: 15, criteria: "Senior 65+ income >$46K, AL monthly cost <50% of senior monthly income", signal: "Affordability index >85" },
  { category: "Cap Rate / Basis", weight: 10, criteria: "Entry cap 6.0–6.5%, PPU ≤50% of replacement cost (~$200K vs $400K)", signal: "Cap compression = built-in equity" },
  { category: "Job Creation", weight: 10, criteria: "MSA job growth >1.0%, diversified employer base, healthcare sector present", signal: "Austin, Raleigh, Nashville, Phoenix" },
  { category: "Rent Upside", weight: 5, criteria: "Rent gap ≥15% to PMA avg, 3–6% annual growth in submarket", signal: "Supply-constrained AL/MC markets" },
];

// ─── TOP MSAs COMPOSITE ───
const topMSAs = [
  { msa: "Greenville-Spartanburg, SC", state: "SC", popGrowth75: 12.1, migration: 79.7, jobGrowth: 1.3, affordIdx: 92, laborTier: 1, supplyGrowth: 0.4, composite: 96 },
  { msa: "Nashville, TN", state: "TN", popGrowth75: 10.8, migration: 43.6, jobGrowth: 1.1, affordIdx: 88, laborTier: 1, supplyGrowth: 0.8, composite: 91 },
  { msa: "Raleigh-Durham, NC", state: "NC", popGrowth75: 11.4, migration: 35.8, jobGrowth: 1.5, affordIdx: 86, laborTier: 1, supplyGrowth: 1.0, composite: 90 },
  { msa: "Austin, TX", state: "TX", popGrowth75: 13.2, migration: 28.5, jobGrowth: 1.6, affordIdx: 91, laborTier: 1, supplyGrowth: 1.2, composite: 89 },
  { msa: "Atlanta, GA", state: "GA", popGrowth75: 10.2, migration: 25.1, jobGrowth: 1.2, affordIdx: 91, laborTier: 1, supplyGrowth: 0.9, composite: 88 },
  { msa: "Phoenix, AZ", state: "AZ", popGrowth75: 11.8, migration: 22.4, jobGrowth: 1.3, affordIdx: 84, laborTier: 2, supplyGrowth: 1.1, composite: 85 },
  { msa: "Charlotte, NC", state: "NC", popGrowth75: 10.6, migration: 35.8, jobGrowth: 1.4, affordIdx: 86, laborTier: 1, supplyGrowth: 1.0, composite: 88 },
  { msa: "DFW Metroplex, TX", state: "TX", popGrowth75: 12.5, migration: 28.5, jobGrowth: 1.4, affordIdx: 91, laborTier: 1, supplyGrowth: 1.3, composite: 87 },
  { msa: "Jacksonville, FL", state: "FL", popGrowth75: 10.9, migration: 33.2, jobGrowth: 1.1, affordIdx: 83, laborTier: 2, supplyGrowth: 0.7, composite: 86 },
  { msa: "Indianapolis, IN", state: "IN", popGrowth75: 9.4, migration: 12.1, jobGrowth: 0.8, affordIdx: 89, laborTier: 1, supplyGrowth: 0.5, composite: 82 },
  { msa: "Boise, ID", state: "ID", popGrowth75: 11.2, migration: 62.3, jobGrowth: 1.4, affordIdx: 89, laborTier: 1, supplyGrowth: 0.6, composite: 90 },
  { msa: "Charleston, SC", state: "SC", popGrowth75: 11.6, migration: 79.7, jobGrowth: 1.2, affordIdx: 92, laborTier: 1, supplyGrowth: 0.5, composite: 94 },
];

const TABS = ["Macro Signals", "Supply & Demand", "Demographics", "Migration", "Income & Affordability", "Job Creation", "What Makes a Good Deal"];

const pill = (text, color) => (
  <span style={{ background: color, color: "#fff", padding: "2px 10px", borderRadius: 12, fontSize: 12, fontWeight: 600 }}>{text}</span>
);

const card = (label, value, sub, color = NAVY) => (
  <div style={{ background: "#fff", borderRadius: 10, padding: "18px 22px", minWidth: 160, textAlign: "center", boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
    <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1, color: "#888", fontWeight: 600 }}>{label}</div>
    <div style={{ fontSize: 28, fontWeight: 700, color, marginTop: 4 }}>{value}</div>
    <div style={{ fontSize: 12, color: "#666", marginTop: 4 }}>{sub}</div>
  </div>
);

export default function Dashboard() {
  const [tab, setTab] = useState(0);

  return (
    <div style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif", background: LIGHT, minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ background: `linear-gradient(135deg, ${NAVY} 0%, ${BLUE} 100%)`, color: "#fff", padding: "28px 40px 18px" }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, margin: 0 }}>Senior Housing Market Intelligence</h1>
        <div style={{ fontSize: 14, opacity: 0.8, marginTop: 4 }}>Lloyd Jones / Aviva Senior Living — Deal Sourcing & Market Radar</div>
        <div style={{ display: "flex", gap: 12, marginTop: 12, flexWrap: "wrap" }}>
          {["April 2026", "NIC + Census + BLS Data", "Target: Southeast & Sun Belt"].map(t => (
            <span key={t} style={{ background: "rgba(255,255,255,0.15)", padding: "4px 14px", borderRadius: 14, fontSize: 12, fontWeight: 500 }}>{t}</span>
          ))}
        </div>
      </div>

      {/* Tab Nav */}
      <div style={{ display: "flex", gap: 4, padding: "16px 40px 0", flexWrap: "wrap" }}>
        {TABS.map((t, i) => (
          <button key={t} onClick={() => setTab(i)} style={{
            padding: "8px 18px", borderRadius: 8, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 13,
            background: tab === i ? NAVY : "#e8eaed", color: tab === i ? "#fff" : "#444"
          }}>{t}</button>
        ))}
      </div>

      <div style={{ padding: "20px 40px 40px" }}>

        {/* ── TAB 0: MACRO SIGNALS ── */}
        {tab === 0 && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14, marginBottom: 24 }}>
              {macroCards.map(c => (
                <div key={c.label} style={{ background: "#fff", borderRadius: 10, padding: "16px 20px", boxShadow: "0 1px 4px rgba(0,0,0,0.07)", borderLeft: `4px solid ${c.direction === "up" ? GREEN : c.direction === "down" ? (c.label.includes("Cap") || c.label.includes("Inventory") ? GREEN : RED) : GOLD}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 1, color: "#888", fontWeight: 600 }}>{c.label}</span>
                    <span style={{ fontSize: 22, fontWeight: 700, color: NAVY }}>{c.value}</span>
                  </div>
                  <div style={{ fontSize: 12, color: "#555", marginTop: 8, lineHeight: 1.5 }}>{c.note}</div>
                </div>
              ))}
            </div>

            <div style={{ background: "#fff", borderRadius: 10, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
              <h3 style={{ margin: "0 0 16px", color: NAVY }}>Occupancy & Cap Rate Trend (NIC Primary + Secondary Markets)</h3>
              <ResponsiveContainer width="100%" height={340}>
                <ComposedChart data={macroTimeline}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                  <XAxis dataKey="quarter" tick={{ fontSize: 12 }} />
                  <YAxis yAxisId="left" domain={[85, 92]} tick={{ fontSize: 12 }} label={{ value: "Occupancy %", angle: -90, position: "insideLeft", style: { fontSize: 11 } }} />
                  <YAxis yAxisId="right" orientation="right" domain={[5.5, 7.5]} tick={{ fontSize: 12 }} label={{ value: "Cap Rate %", angle: 90, position: "insideRight", style: { fontSize: 11 } }} />
                  <Tooltip />
                  <Legend />
                  <Area yAxisId="left" type="monotone" dataKey="occupancy" fill={TEAL + "30"} stroke={TEAL} strokeWidth={2} name="Occupancy %" />
                  <Line yAxisId="right" type="monotone" dataKey="capRate" stroke={RED} strokeWidth={2} dot={{ r: 4 }} name="Cap Rate %" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            <div style={{ background: `linear-gradient(135deg, ${NAVY}, ${BLUE})`, borderRadius: 10, padding: 24, marginTop: 20, color: "#fff" }}>
              <h3 style={{ margin: "0 0 8px" }}>The Thesis in One Line</h3>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7, opacity: 0.95 }}>
                Record-low supply growth (0.7%) meets record demand (80+ pop +28% by 2030). Occupancy heading above 90% for the first time in 20 years of NIC tracking. Cap rates compressing. The window to acquire below replacement cost in Tier 1 labor markets with inbound migration is closing. Move now, move fast — target Southeast and Sun Belt MSAs where demographics, jobs, and affordability converge.
              </p>
            </div>
          </div>
        )}

        {/* ── TAB 1: SUPPLY & DEMAND ── */}
        {tab === 1 && (
          <div>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
              {card("Supply Gap by 2030", "$275B", "NIC MAP projection", RED)}
              {card("Inventory Needed by 2041", "$1T+", "To meet 80+ demand wave", NAVY)}
              {card("Markets w/ Zero Starts", "60%", "Of 140 NIC-tracked markets", TEAL)}
              {card("Avg Construction Cycle", "29 mo", "2026 starts deliver 2028+", GOLD)}
              {card("Inventory Growth", "0.7%", "Lowest since 2006", GREEN)}
            </div>

            <div style={{ background: "#fff", borderRadius: 10, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.07)", marginBottom: 20 }}>
              <h3 style={{ margin: "0 0 16px", color: NAVY }}>Projected Supply Gap (Units in Thousands)</h3>
              <ResponsiveContainer width="100%" height={340}>
                <ComposedChart data={supplyGap}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                  <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                  <YAxis domain={[1600, 2200]} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="existing" fill={BLUE} name="Existing Supply (K)" barSize={40} />
                  <Line type="monotone" dataKey="needed" stroke={RED} strokeWidth={3} dot={{ r: 5 }} name="Demand Forecast (K)" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            <div style={{ background: "#fff", borderRadius: 10, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
              <h3 style={{ margin: "0 0 16px", color: NAVY }}>The Gap in Units</h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={supplyGap.filter(d => d.gap > 0)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                  <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} label={{ value: "Unit Gap (K)", angle: -90, position: "insideLeft", style: { fontSize: 11 } }} />
                  <Tooltip formatter={(v) => `${v}K units`} />
                  <Bar dataKey="gap" fill={RED} name="Supply Gap (K units)" barSize={50} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* ── TAB 2: DEMOGRAPHICS ── */}
        {tab === 2 && (
          <div>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
              {card("80+ Pop by 2030", "18M", "+28% from 2025", RED)}
              {card("65+ Pop by 2030", "71M", "1 in 5 Americans", NAVY)}
              {card("Baby Boomers Turn 80", "2026", "Demand inflection point", GOLD)}
              {card("85+ Growth to 2060", "+198%", "Fastest-growing cohort", TEAL)}
            </div>

            <div style={{ background: "#fff", borderRadius: 10, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.07)", marginBottom: 20 }}>
              <h3 style={{ margin: "0 0 16px", color: NAVY }}>U.S. Aging Population Wave (Millions)</h3>
              <ResponsiveContainer width="100%" height={340}>
                <ComposedChart data={agingWave}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                  <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} label={{ value: "Population (M)", angle: -90, position: "insideLeft", style: { fontSize: 11 } }} />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="pop65" fill={BLUE + "30"} stroke={BLUE} strokeWidth={2} name="65+ (M)" />
                  <Area type="monotone" dataKey="pop75" fill={TEAL + "30"} stroke={TEAL} strokeWidth={2} name="75+ (M)" />
                  <Area type="monotone" dataKey="pop80" fill={RED + "30"} stroke={RED} strokeWidth={2} name="80+ (M)" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            <div style={{ background: "#fff", borderRadius: 10, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
              <h3 style={{ margin: "0 0 16px", color: NAVY }}>65+ Share by State (Target Markets)</h3>
              <ResponsiveContainer width="100%" height={360}>
                <BarChart data={stateAgingShare.sort((a, b) => b.pct65 - a.pct65)} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                  <XAxis type="number" domain={[10, 25]} tick={{ fontSize: 12 }} />
                  <YAxis dataKey="state" type="category" tick={{ fontSize: 12 }} width={40} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="pct65" fill={BLUE} name="% Population 65+" barSize={16} radius={[0, 4, 4, 0]} />
                  <Bar dataKey="pct75" fill={RED} name="% Population 75+" barSize={16} radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* ── TAB 3: MIGRATION ── */}
        {tab === 3 && (
          <div>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
              {card("#1 Inbound State", "SC", "+79.7 per 10K residents", GREEN)}
              {card("#1 Outbound State", "MA", "-37.9 per 10K residents", RED)}
              {card("Migration Driver", "Sun Belt", "Jobs, weather, retirement", GOLD)}
              {card("Senior Migration Hub", "Hilton Head, SC", "#1 domestic migration spot", TEAL)}
            </div>

            <div style={{ background: "#fff", borderRadius: 10, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.07)", marginBottom: 20 }}>
              <h3 style={{ margin: "0 0 16px", color: NAVY }}>Net Domestic Migration Rate (per 10,000 Residents)</h3>
              <ResponsiveContainer width="100%" height={420}>
                <BarChart data={migrationData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                  <XAxis type="number" tick={{ fontSize: 12 }} />
                  <YAxis dataKey="state" type="category" tick={{ fontSize: 12 }} width={40} />
                  <Tooltip formatter={(v) => `${v > 0 ? "+" : ""}${v} per 10K`} />
                  <Bar dataKey="netMigRate" barSize={20} radius={[0, 4, 4, 0]}>
                    {migrationData.map((entry, i) => (
                      <Cell key={i} fill={entry.netMigRate > 0 ? GREEN : RED} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div style={{ background: `linear-gradient(135deg, ${NAVY}, ${BLUE})`, borderRadius: 10, padding: 24, color: "#fff" }}>
              <h3 style={{ margin: "0 0 12px" }}>Migration = Demand Signal</h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, opacity: 0.95 }}>
                Every inbound migrant over 65 needs housing, healthcare, and community. States like SC, TN, NC, FL, and GA are gaining residents every single month — driven by lower cost of living, warmer weather, and retirement-friendly tax structures. These same states are Tier 1 labor markets. The overlap between inbound migration and favorable labor economics is where Aviva should concentrate deal flow.
              </p>
            </div>
          </div>
        )}

        {/* ── TAB 4: INCOME & AFFORDABILITY ── */}
        {tab === 4 && (
          <div>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
              {card("National Median HH", "$81,604", "2024 Census ACS", NAVY)}
              {card("Senior 65+ Median", "$56,680", "Household income", BLUE)}
              {card("Comfort Threshold", "$50–70K", "For individuals, planners say", GOLD)}
              {card("AL Monthly Range", "$4.2–7.5K", "Varies by state/acuity", TEAL)}
            </div>

            <div style={{ background: "#fff", borderRadius: 10, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.07)", marginBottom: 20 }}>
              <h3 style={{ margin: "0 0 16px", color: NAVY }}>Senior Income vs. AL Cost by State</h3>
              <ResponsiveContainer width="100%" height={380}>
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                  <XAxis dataKey="senior65Income" name="Senior 65+ Income" tick={{ fontSize: 11 }} label={{ value: "Senior 65+ Annual Income ($)", position: "bottom", offset: -5, style: { fontSize: 11 } }} />
                  <YAxis dataKey="avgALMonthly" name="Avg AL Monthly" tick={{ fontSize: 11 }} label={{ value: "Avg AL Monthly ($)", angle: -90, position: "insideLeft", style: { fontSize: 11 } }} />
                  <ZAxis dataKey="affordIdx" range={[80, 300]} name="Affordability Index" />
                  <Tooltip cursor={{ strokeDasharray: "3 3" }} content={({ payload }) => {
                    if (!payload || !payload.length) return null;
                    const d = payload[0].payload;
                    return (
                      <div style={{ background: "#fff", padding: 12, borderRadius: 8, boxShadow: "0 2px 8px rgba(0,0,0,0.15)", fontSize: 12 }}>
                        <div style={{ fontWeight: 700, marginBottom: 4 }}>{d.state}</div>
                        <div>Senior Income: ${d.senior65Income.toLocaleString()}</div>
                        <div>Avg AL/mo: ${d.avgALMonthly.toLocaleString()}</div>
                        <div>Affordability Index: {d.affordIdx}</div>
                        <div>Labor Tier: {d.laborTier}</div>
                      </div>
                    );
                  }} />
                  <Scatter data={incomeData} fill={BLUE}>
                    {incomeData.map((entry, i) => (
                      <Cell key={i} fill={entry.laborTier === 1 ? GREEN : entry.laborTier === 2 ? GOLD : RED} />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
              <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 8, fontSize: 12 }}>
                <span>{pill("Tier 1 Labor", GREEN)} Low cost, high margin</span>
                <span>{pill("Tier 2 Labor", GOLD)} Moderate</span>
                <span>{pill("Tier 3 Labor", RED)} High cost, margin pressure</span>
              </div>
            </div>

            <div style={{ background: "#fff", borderRadius: 10, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
              <h3 style={{ margin: "0 0 16px", color: NAVY }}>Affordability Index by State (Higher = Better)</h3>
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={incomeData.sort((a, b) => b.affordIdx - a.affordIdx)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                  <XAxis dataKey="state" tick={{ fontSize: 12 }} />
                  <YAxis domain={[60, 100]} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="affordIdx" name="Affordability Index" barSize={35} radius={[6, 6, 0, 0]}>
                    {incomeData.sort((a, b) => b.affordIdx - a.affordIdx).map((entry, i) => (
                      <Cell key={i} fill={entry.affordIdx >= 88 ? GREEN : entry.affordIdx >= 83 ? GOLD : RED} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* ── TAB 5: JOB CREATION ── */}
        {tab === 5 && (
          <div>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
              {card("#1 Job Growth %", "NC 1.5%", "+68,200 jobs in 2025", GREEN)}
              {card("#1 Absolute Jobs", "TX +120.7K", "Energy, Tech, Healthcare", NAVY)}
              {card("Top MSA", "Austin", "1.6% employment growth", TEAL)}
              {card("Healthcare Hiring", "Strong", "Across all Sun Belt states", GOLD)}
            </div>

            <div style={{ background: "#fff", borderRadius: 10, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.07)", marginBottom: 20 }}>
              <h3 style={{ margin: "0 0 16px", color: NAVY }}>Job Growth Rate by State (%)</h3>
              <ResponsiveContainer width="100%" height={380}>
                <BarChart data={jobGrowth.sort((a, b) => b.jobGrowthPct - a.jobGrowthPct)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                  <XAxis dataKey="state" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} label={{ value: "Growth %", angle: -90, position: "insideLeft", style: { fontSize: 11 } }} />
                  <Tooltip content={({ payload }) => {
                    if (!payload || !payload.length) return null;
                    const d = payload[0].payload;
                    return (
                      <div style={{ background: "#fff", padding: 12, borderRadius: 8, boxShadow: "0 2px 8px rgba(0,0,0,0.15)", fontSize: 12 }}>
                        <div style={{ fontWeight: 700, marginBottom: 4 }}>{d.state}</div>
                        <div>Growth: {d.jobGrowthPct}%</div>
                        <div>Jobs Added: {d.jobsAdded.toLocaleString()}</div>
                        <div>Top Sectors: {d.topSectors}</div>
                        <div>Key MSAs: {d.msa}</div>
                      </div>
                    );
                  }} />
                  <Bar dataKey="jobGrowthPct" name="Job Growth %" barSize={35} radius={[6, 6, 0, 0]}>
                    {jobGrowth.sort((a, b) => b.jobGrowthPct - a.jobGrowthPct).map((entry, i) => (
                      <Cell key={i} fill={entry.jobGrowthPct >= 1.2 ? GREEN : entry.jobGrowthPct >= 0.8 ? BLUE : GOLD} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div style={{ background: "#fff", borderRadius: 10, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
              <h3 style={{ margin: "0 0 16px", color: NAVY }}>Key MSA Detail</h3>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead>
                    <tr style={{ background: NAVY, color: "#fff" }}>
                      {["State", "Growth %", "Jobs Added", "Top Sectors", "Key MSAs"].map(h => (
                        <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontWeight: 600 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {jobGrowth.sort((a, b) => b.jobGrowthPct - a.jobGrowthPct).map((d, i) => (
                      <tr key={d.state} style={{ background: i % 2 === 0 ? "#f9fafb" : "#fff", borderBottom: "1px solid #eee" }}>
                        <td style={{ padding: "10px 14px", fontWeight: 600 }}>{d.state}</td>
                        <td style={{ padding: "10px 14px" }}>{pill(`${d.jobGrowthPct}%`, d.jobGrowthPct >= 1.2 ? GREEN : d.jobGrowthPct >= 0.8 ? BLUE : GOLD)}</td>
                        <td style={{ padding: "10px 14px" }}>{d.jobsAdded.toLocaleString()}</td>
                        <td style={{ padding: "10px 14px" }}>{d.topSectors}</td>
                        <td style={{ padding: "10px 14px" }}>{d.msa}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 6: WHAT MAKES A GOOD DEAL ── */}
        {tab === 6 && (
          <div>
            <div style={{ background: `linear-gradient(135deg, ${NAVY}, ${BLUE})`, borderRadius: 10, padding: 24, color: "#fff", marginBottom: 24 }}>
              <h3 style={{ margin: "0 0 8px" }}>The Aviva Deal Filter</h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, opacity: 0.95 }}>
                Based on macro trends, demographic data, migration patterns, labor economics, and income analysis — here's the weighted scorecard for what makes an ideal senior housing acquisition in 2026.
              </p>
            </div>

            <div style={{ background: "#fff", borderRadius: 10, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.07)", marginBottom: 20 }}>
              <h3 style={{ margin: "0 0 16px", color: NAVY }}>Ideal Deal Profile (Radar)</h3>
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={idealDealRadar}>
                  <PolarGrid stroke="#ddd" />
                  <PolarAngleAxis dataKey="factor" tick={{ fontSize: 11 }} />
                  <PolarRadiusAxis domain={[0, 10]} tick={{ fontSize: 10 }} />
                  <Radar name="Ideal Score" dataKey="ideal" stroke={TEAL} fill={TEAL} fillOpacity={0.3} strokeWidth={2} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div style={{ background: "#fff", borderRadius: 10, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.07)", marginBottom: 20 }}>
              <h3 style={{ margin: "0 0 16px", color: NAVY }}>Deal Criteria Weighted Scorecard</h3>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead>
                    <tr style={{ background: NAVY, color: "#fff" }}>
                      {["Category", "Weight", "What to Look For", "Current Signal"].map(h => (
                        <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontWeight: 600 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {dealCriteria.map((d, i) => (
                      <tr key={d.category} style={{ background: i % 2 === 0 ? "#f9fafb" : "#fff", borderBottom: "1px solid #eee" }}>
                        <td style={{ padding: "12px 14px", fontWeight: 700, color: NAVY }}>{d.category}</td>
                        <td style={{ padding: "12px 14px" }}>{pill(`${d.weight}%`, BLUE)}</td>
                        <td style={{ padding: "12px 14px", lineHeight: 1.5 }}>{d.criteria}</td>
                        <td style={{ padding: "12px 14px", color: TEAL, fontWeight: 500 }}>{d.signal}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div style={{ background: "#fff", borderRadius: 10, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.07)", marginBottom: 20 }}>
              <h3 style={{ margin: "0 0 16px", color: NAVY }}>Top MSAs — Composite Score</h3>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                  <thead>
                    <tr style={{ background: NAVY, color: "#fff" }}>
                      {["MSA", "State", "75+ Growth", "Migration", "Job Growth", "Afford. Idx", "Labor", "Supply Gr.", "Composite"].map(h => (
                        <th key={h} style={{ padding: "10px 12px", textAlign: "left", fontWeight: 600 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {topMSAs.sort((a, b) => b.composite - a.composite).map((d, i) => (
                      <tr key={d.msa} style={{ background: i % 2 === 0 ? "#f9fafb" : "#fff", borderBottom: "1px solid #eee" }}>
                        <td style={{ padding: "10px 12px", fontWeight: 600 }}>{d.msa}</td>
                        <td style={{ padding: "10px 12px" }}>{d.state}</td>
                        <td style={{ padding: "10px 12px" }}>{d.popGrowth75}%</td>
                        <td style={{ padding: "10px 12px" }}>{d.migration > 0 ? "+" : ""}{d.migration}</td>
                        <td style={{ padding: "10px 12px" }}>{d.jobGrowth}%</td>
                        <td style={{ padding: "10px 12px" }}>{d.affordIdx}</td>
                        <td style={{ padding: "10px 12px" }}>{pill(`Tier ${d.laborTier}`, d.laborTier === 1 ? GREEN : GOLD)}</td>
                        <td style={{ padding: "10px 12px" }}>{d.supplyGrowth}%</td>
                        <td style={{ padding: "10px 12px" }}>
                          <span style={{ background: d.composite >= 90 ? GREEN : d.composite >= 85 ? BLUE : GOLD, color: "#fff", padding: "4px 12px", borderRadius: 12, fontWeight: 700, fontSize: 13 }}>
                            {d.composite}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div style={{ background: "#fff", borderRadius: 10, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
              <h3 style={{ margin: "0 0 16px", color: NAVY }}>Composite Score by MSA</h3>
              <ResponsiveContainer width="100%" height={360}>
                <BarChart data={topMSAs.sort((a, b) => b.composite - a.composite)} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                  <XAxis type="number" domain={[70, 100]} tick={{ fontSize: 12 }} />
                  <YAxis dataKey="msa" type="category" tick={{ fontSize: 11 }} width={180} />
                  <Tooltip />
                  <Bar dataKey="composite" name="Composite Score" barSize={18} radius={[0, 6, 6, 0]}>
                    {topMSAs.sort((a, b) => b.composite - a.composite).map((entry, i) => (
                      <Cell key={i} fill={entry.composite >= 90 ? GREEN : entry.composite >= 85 ? BLUE : GOLD} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

      </div>

      {/* Footer */}
      <div style={{ background: NAVY, color: "rgba(255,255,255,0.5)", textAlign: "center", padding: "14px 40px", fontSize: 11 }}>
        Sources: NIC MAP Vision, U.S. Census Bureau, BLS, Atlas Van Lines, Cushman & Wakefield, Harrison Street · Updated April 2026
      </div>
    </div>
  );
}
