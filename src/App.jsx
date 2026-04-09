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

/* ════════════════════════════════════════════
   STATE DATA — Granular MSA-level intelligence
   ════════════════════════════════════════════ */

const STATES = {
  TX: {
    name: "Texas", abbr: "TX", color: "#c44e4e",
    stats: { pop65: "4.3M", pop65pct: "14.5%", pop75growth: "+12.8% by 2030", netMigration: "+28.5 per 10K", jobGrowth: "1.4%", jobsAdded: "120,700", medianHH: "$75,580", senior65Income: "$52,400", minWage: "$7.25", cnaAvg: "$15.50", laborTier: 1, avgALmonthly: "$4,800", inventoryGrowth: "1.0%", occupancy: "88.5%", rentGrowth: "4.2%" },
    thesis: "Largest absolute job creator in the U.S. with 120K+ jobs added in 2025. Tier 1 labor economics ($7.25 min wage), massive 75+ population growth, and declining construction starts in Austin and DFW create a widening supply gap. Active adult and IL are the sweet spot — TX seniors have income to pay but demand affordable options vs. coastal alternatives.",
    msas: [
      { name: "DFW Metroplex", pop: "7.9M", pop65: "980K", pop75growth: 12.5, occ: 88.2, supplyGrowth: 1.3, alCost: 4900, seniorIncome: 54200, jobGrowth: 1.4, newStarts: 8, composite: 87, topSectors: "Tech, Finance, Healthcare, Defense" },
      { name: "Austin-Round Rock", pop: "2.4M", pop65: "260K", pop75growth: 13.2, occ: 87.8, supplyGrowth: 1.2, alCost: 5200, seniorIncome: 56800, jobGrowth: 1.6, newStarts: 5, composite: 89, topSectors: "Tech, Govt, Healthcare, Education" },
      { name: "Houston-Woodlands", pop: "7.3M", pop65: "870K", pop75growth: 11.8, occ: 87.5, supplyGrowth: 1.1, alCost: 4700, seniorIncome: 51600, jobGrowth: 1.2, newStarts: 7, composite: 85, topSectors: "Energy, Healthcare, Mfg, Logistics" },
      { name: "San Antonio", pop: "2.6M", pop65: "350K", pop75growth: 12.0, occ: 89.1, supplyGrowth: 0.8, alCost: 4400, seniorIncome: 48500, jobGrowth: 1.1, newStarts: 3, composite: 88, topSectors: "Military, Healthcare, Tourism, Cybersec" },
      { name: "Fort Worth (standalone)", pop: "1.0M", pop65: "120K", pop75growth: 13.5, occ: 89.4, supplyGrowth: 0.7, alCost: 4500, seniorIncome: 50200, jobGrowth: 1.3, newStarts: 2, composite: 90, topSectors: "Defense, Logistics, Manufacturing" },
    ],
    laborDetail: [
      { role: "CNA", avgWage: 15.50, range: "13.50–17.50" },
      { role: "LPN", avgWage: 24.00, range: "21.00–27.00" },
      { role: "RN", avgWage: 36.50, range: "32.00–42.00" },
      { role: "Med Tech", avgWage: 16.50, range: "14.50–18.50" },
      { role: "Dietary", avgWage: 13.00, range: "11.50–15.00" },
      { role: "Maintenance", avgWage: 17.00, range: "14.00–20.00" },
    ],
    demographics: [
      { cohort: "65–74", pct: 58, count: "2.49M" },
      { cohort: "75–84", pct: 30, count: "1.29M" },
      { cohort: "85+", pct: 12, count: "0.52M" },
    ],
  },
  FL: {
    name: "Florida", abbr: "FL", color: "#2a8c7a",
    stats: { pop65: "5.0M", pop65pct: "22.6%", pop75growth: "+10.4% by 2030", netMigration: "+33.2 per 10K", jobGrowth: "1.1%", jobsAdded: "97,500", medianHH: "$72,500", senior65Income: "$51,800", minWage: "$13.00", cnaAvg: "$17.00", laborTier: 2, avgALmonthly: "$5,200", inventoryGrowth: "0.8%", occupancy: "89.8%", rentGrowth: "4.5%" },
    thesis: "Highest 65+ population share in the nation (22.6%) with relentless inbound migration. Occupancy near 90% with very limited new starts. The 'half-back' phenomenon sends FL retirees to GA/TN/NC, but FL remains the demand epicenter. Tier 2 labor ($13 min wage) requires careful underwriting on payroll — target IL and active adult where labor intensity is lower. Jacksonville and Tampa suburbs are underserved.",
    msas: [
      { name: "Tampa-St. Pete", pop: "3.3M", pop65: "680K", pop75growth: 10.8, occ: 89.7, supplyGrowth: 0.7, alCost: 5100, seniorIncome: 50800, jobGrowth: 1.0, newStarts: 4, composite: 87, topSectors: "Healthcare, Finance, Tourism, Tech" },
      { name: "Orlando-Kissimmee", pop: "2.8M", pop65: "420K", pop75growth: 11.2, occ: 90.2, supplyGrowth: 0.9, alCost: 5000, seniorIncome: 49200, jobGrowth: 1.2, newStarts: 5, composite: 86, topSectors: "Tourism, Healthcare, Tech, Defense" },
      { name: "Jacksonville", pop: "1.7M", pop65: "290K", pop75growth: 10.9, occ: 90.5, supplyGrowth: 0.5, alCost: 4800, seniorIncome: 50100, jobGrowth: 1.1, newStarts: 2, composite: 90, topSectors: "Finance, Healthcare, Logistics, Military" },
      { name: "Port St. Lucie-Vero", pop: "520K", pop65: "135K", pop75growth: 9.8, occ: 91.2, supplyGrowth: 0.3, alCost: 5400, seniorIncome: 52600, jobGrowth: 0.7, newStarts: 1, composite: 88, topSectors: "Healthcare, Retail, Services" },
      { name: "Sarasota-Bradenton", pop: "870K", pop65: "245K", pop75growth: 9.5, occ: 91.8, supplyGrowth: 0.4, alCost: 5600, seniorIncome: 56200, jobGrowth: 0.8, newStarts: 2, composite: 86, topSectors: "Healthcare, Wealth Mgmt, Tourism" },
    ],
    laborDetail: [
      { role: "CNA", avgWage: 17.00, range: "14.50–19.50" },
      { role: "LPN", avgWage: 26.00, range: "23.00–29.00" },
      { role: "RN", avgWage: 38.00, range: "33.00–44.00" },
      { role: "Med Tech", avgWage: 17.50, range: "15.00–20.00" },
      { role: "Dietary", avgWage: 14.50, range: "13.00–16.00" },
      { role: "Maintenance", avgWage: 18.00, range: "15.00–21.00" },
    ],
    demographics: [
      { cohort: "65–74", pct: 52, count: "2.60M" },
      { cohort: "75–84", pct: 32, count: "1.60M" },
      { cohort: "85+", pct: 16, count: "0.80M" },
    ],
  },
  GA: {
    name: "Georgia", abbr: "GA", color: "#c5973e",
    stats: { pop65: "1.8M", pop65pct: "16.1%", pop75growth: "+10.2% by 2030", netMigration: "+25.1 per 10K", jobGrowth: "1.2%", jobsAdded: "55,800", medianHH: "$71,355", senior65Income: "$50,100", minWage: "$7.25", cnaAvg: "$15.50", laborTier: 1, avgALmonthly: "$3,535", inventoryGrowth: "0.9%", occupancy: "88.9%", rentGrowth: "4.8%" },
    thesis: "Atlanta is a Tier 1 acquisition market — massive metro (6.2M), Tier 1 labor, strong job creation in logistics/film/tech, and rising 75+ population. GA has the lowest average AL cost in our target states ($3,535/mo) which means strong affordability but also signals rent upside potential. Secondary markets like Savannah and Augusta offer even lower basis. The half-back phenomenon from FL feeds GA directly.",
    msas: [
      { name: "Atlanta-Sandy Springs", pop: "6.2M", pop65: "780K", pop75growth: 10.2, occ: 88.4, supplyGrowth: 0.9, alCost: 3800, seniorIncome: 52400, jobGrowth: 1.2, newStarts: 6, composite: 88, topSectors: "Logistics, Film/Media, Tech, Healthcare" },
      { name: "Marietta-Kennesaw", pop: "820K", pop65: "110K", pop75growth: 10.8, occ: 89.2, supplyGrowth: 0.6, alCost: 3600, seniorIncome: 49800, jobGrowth: 1.1, newStarts: 2, composite: 91, topSectors: "Defense (Lockheed), Healthcare, Retail" },
      { name: "Savannah", pop: "410K", pop65: "68K", pop75growth: 11.4, occ: 90.1, supplyGrowth: 0.4, alCost: 3400, seniorIncome: 45200, jobGrowth: 1.0, newStarts: 1, composite: 89, topSectors: "Port/Logistics, Tourism, Military, Mfg" },
      { name: "Augusta", pop: "620K", pop65: "95K", pop75growth: 9.8, occ: 89.8, supplyGrowth: 0.3, alCost: 3200, seniorIncome: 43800, jobGrowth: 0.8, newStarts: 0, composite: 87, topSectors: "Military (Ft. Eisenhower), Healthcare, Cyber" },
    ],
    laborDetail: [
      { role: "CNA", avgWage: 15.50, range: "13.00–18.00" },
      { role: "LPN", avgWage: 24.50, range: "21.00–28.00" },
      { role: "RN", avgWage: 35.50, range: "30.00–41.00" },
      { role: "Med Tech", avgWage: 16.00, range: "14.00–18.00" },
      { role: "Dietary", avgWage: 12.50, range: "11.00–14.50" },
      { role: "Maintenance", avgWage: 16.50, range: "14.00–19.00" },
    ],
    demographics: [
      { cohort: "65–74", pct: 56, count: "1.01M" },
      { cohort: "75–84", pct: 30, count: "0.54M" },
      { cohort: "85+", pct: 14, count: "0.25M" },
    ],
  },
  TN: {
    name: "Tennessee", abbr: "TN", color: "#2c5f8a",
    stats: { pop65: "1.3M", pop65pct: "18.2%", pop75growth: "+10.8% by 2030", netMigration: "+43.6 per 10K", jobGrowth: "1.1%", jobsAdded: "34,600", medianHH: "$64,035", senior65Income: "$47,800", minWage: "$7.25", cnaAvg: "$15.50", laborTier: 1, avgALmonthly: "$4,500", inventoryGrowth: "0.7%", occupancy: "89.2%", rentGrowth: "4.6%" },
    thesis: "Nashville is a top-5 U.S. growth market — healthcare capital with HCA, Vanderbilt, and 500+ health companies. Third-highest net migration rate in our target states (+43.6). No state income tax. Tier 1 labor with 0.7% inventory growth means acute supply shortage. Knoxville and Chattanooga offer secondary market plays with even lower basis. The half-back phenomenon from FL feeds TN directly — seniors seeking culture + affordability.",
    msas: [
      { name: "Nashville-Davidson", pop: "2.0M", pop65: "260K", pop75growth: 10.8, occ: 89.5, supplyGrowth: 0.8, alCost: 4800, seniorIncome: 50200, jobGrowth: 1.1, newStarts: 4, composite: 91, topSectors: "Healthcare (HCA), Music/Tourism, Auto, Logistics" },
      { name: "Knoxville", pop: "900K", pop65: "155K", pop75growth: 10.4, occ: 90.2, supplyGrowth: 0.5, alCost: 4200, seniorIncome: 44800, jobGrowth: 0.9, newStarts: 1, composite: 88, topSectors: "Healthcare, Education (UT), Energy, Mfg" },
      { name: "Chattanooga", pop: "580K", pop65: "98K", pop75growth: 10.2, occ: 90.8, supplyGrowth: 0.3, alCost: 4000, seniorIncome: 43500, jobGrowth: 0.8, newStarts: 0, composite: 89, topSectors: "Mfg (VW), Tech, Healthcare, Insurance" },
      { name: "Memphis", pop: "1.3M", pop65: "180K", pop75growth: 9.6, occ: 87.8, supplyGrowth: 0.4, alCost: 4100, seniorIncome: 42600, jobGrowth: 0.6, newStarts: 1, composite: 80, topSectors: "Logistics (FedEx), Healthcare, Mfg" },
    ],
    laborDetail: [
      { role: "CNA", avgWage: 15.50, range: "13.00–18.00" },
      { role: "LPN", avgWage: 23.50, range: "20.00–27.00" },
      { role: "RN", avgWage: 34.00, range: "29.00–39.00" },
      { role: "Med Tech", avgWage: 15.50, range: "13.50–17.50" },
      { role: "Dietary", avgWage: 12.50, range: "11.00–14.00" },
      { role: "Maintenance", avgWage: 16.00, range: "13.50–18.50" },
    ],
    demographics: [
      { cohort: "65–74", pct: 55, count: "0.72M" },
      { cohort: "75–84", pct: 31, count: "0.40M" },
      { cohort: "85+", pct: 14, count: "0.18M" },
    ],
  },
  NC: {
    name: "North Carolina", abbr: "NC", color: "#3a9e5c",
    stats: { pop65: "2.0M", pop65pct: "19.1%", pop75growth: "+11.4% by 2030", netMigration: "+35.8 per 10K", jobGrowth: "1.5%", jobsAdded: "68,200", medianHH: "$67,500", senior65Income: "$48,300", minWage: "$7.25", cnaAvg: "$15.50", laborTier: 1, avgALmonthly: "$4,010", inventoryGrowth: "1.0%", occupancy: "88.8%", rentGrowth: "4.4%" },
    thesis: "Fastest job growth rate in our target states at 1.5% — driven by Research Triangle biotech/tech and Charlotte finance. Tier 1 labor, strong migration, and the half-back corridor from FL. Raleigh-Durham is the crown jewel — explosive 75+ growth, high senior income, and diversified employers. Charlotte suburbs and Wilmington coastal are secondary plays. AL cost ($4,010) is $500 below national average = rent upside.",
    msas: [
      { name: "Raleigh-Durham", pop: "2.1M", pop65: "280K", pop75growth: 11.4, occ: 89.1, supplyGrowth: 1.0, alCost: 4200, seniorIncome: 52800, jobGrowth: 1.5, newStarts: 5, composite: 90, topSectors: "Biotech, Tech, Education (Duke/UNC), Healthcare" },
      { name: "Charlotte-Concord", pop: "2.7M", pop65: "340K", pop75growth: 10.6, occ: 88.5, supplyGrowth: 1.0, alCost: 4100, seniorIncome: 50400, jobGrowth: 1.4, newStarts: 5, composite: 88, topSectors: "Finance (BofA/Wells), Tech, Healthcare, Energy" },
      { name: "Greensboro-Winston", pop: "1.7M", pop65: "280K", pop75growth: 10.2, occ: 89.8, supplyGrowth: 0.5, alCost: 3800, seniorIncome: 45600, jobGrowth: 0.8, newStarts: 2, composite: 86, topSectors: "Mfg, Healthcare, Education, Logistics" },
      { name: "Wilmington", pop: "310K", pop65: "65K", pop75growth: 11.8, occ: 91.2, supplyGrowth: 0.3, alCost: 4400, seniorIncome: 48200, jobGrowth: 0.9, newStarts: 1, composite: 88, topSectors: "Pharma (PPD), Healthcare, Tourism, Film" },
    ],
    laborDetail: [
      { role: "CNA", avgWage: 15.50, range: "13.50–17.50" },
      { role: "LPN", avgWage: 24.00, range: "21.00–27.00" },
      { role: "RN", avgWage: 35.00, range: "30.00–40.00" },
      { role: "Med Tech", avgWage: 16.00, range: "14.00–18.00" },
      { role: "Dietary", avgWage: 13.00, range: "11.50–14.50" },
      { role: "Maintenance", avgWage: 16.50, range: "14.00–19.00" },
    ],
    demographics: [
      { cohort: "65–74", pct: 55, count: "1.10M" },
      { cohort: "75–84", pct: 31, count: "0.62M" },
      { cohort: "85+", pct: 14, count: "0.28M" },
    ],
  },
  SC: {
    name: "South Carolina", abbr: "SC", color: "#7c5cbf",
    stats: { pop65: "1.1M", pop65pct: "20.4%", pop75growth: "+12.1% by 2030", netMigration: "+79.7 per 10K", jobGrowth: "1.3%", jobsAdded: "28,400", medianHH: "$63,630", senior65Income: "$46,200", minWage: "$7.25", cnaAvg: "$15.00", laborTier: 1, avgALmonthly: "$3,612", inventoryGrowth: "0.4%", occupancy: "90.4%", rentGrowth: "5.1%" },
    thesis: "#1 net migration state in the country at +79.7 per 10K — no other state is even close. Lowest CNA wages in our target states ($15.00), lowest AL cost ($3,612), and highest rent growth (5.1%). Greenville-Spartanburg is a manufacturing/healthcare powerhouse with BMW, Michelin, and Prisma Health. Charleston and Hilton Head are premier retirement destinations. The Greer pipeline deal validates this thesis. Massive rent gap = pricing power.",
    msas: [
      { name: "Greenville-Spartanburg", pop: "950K", pop65: "155K", pop75growth: 12.1, occ: 90.8, supplyGrowth: 0.4, alCost: 3500, seniorIncome: 44800, jobGrowth: 1.3, newStarts: 1, composite: 96, topSectors: "Mfg (BMW/Michelin), Healthcare, Tech" },
      { name: "Charleston", pop: "850K", pop65: "140K", pop75growth: 11.6, occ: 91.2, supplyGrowth: 0.5, alCost: 3800, seniorIncome: 48200, jobGrowth: 1.2, newStarts: 2, composite: 94, topSectors: "Boeing, Port/Logistics, Tourism, Tech" },
      { name: "Columbia", pop: "840K", pop65: "130K", pop75growth: 10.4, occ: 89.6, supplyGrowth: 0.6, alCost: 3400, seniorIncome: 44600, jobGrowth: 0.9, newStarts: 1, composite: 87, topSectors: "Govt (Capital), Military, Healthcare, Education" },
      { name: "Hilton Head-Bluffton", pop: "240K", pop65: "72K", pop75growth: 13.5, occ: 92.4, supplyGrowth: 0.2, alCost: 4200, seniorIncome: 58400, jobGrowth: 0.7, newStarts: 0, composite: 92, topSectors: "Retirement, Tourism, Healthcare, Wealth Mgmt" },
    ],
    laborDetail: [
      { role: "CNA", avgWage: 15.00, range: "12.50–17.00" },
      { role: "LPN", avgWage: 23.00, range: "20.00–26.00" },
      { role: "RN", avgWage: 33.50, range: "28.00–38.00" },
      { role: "Med Tech", avgWage: 15.00, range: "13.00–17.00" },
      { role: "Dietary", avgWage: 12.00, range: "10.50–13.50" },
      { role: "Maintenance", avgWage: 15.50, range: "13.00–18.00" },
    ],
    demographics: [
      { cohort: "65–74", pct: 54, count: "0.59M" },
      { cohort: "75–84", pct: 31, count: "0.34M" },
      { cohort: "85+", pct: 15, count: "0.17M" },
    ],
  },
  VA: {
    name: "Virginia", abbr: "VA", color: "#1a2744",
    stats: { pop65: "1.5M", pop65pct: "17.2%", pop75growth: "+9.8% by 2030", netMigration: "+15.2 per 10K", jobGrowth: "0.9%", jobsAdded: "36,200", medianHH: "$87,249", senior65Income: "$58,200", minWage: "$12.41", cnaAvg: "$17.00", laborTier: 2, avgALmonthly: "$5,250", inventoryGrowth: "0.6%", occupancy: "89.4%", rentGrowth: "3.8%" },
    thesis: "Highest median household income in our target states ($87K) and highest senior income ($58K) — affluent seniors can afford premium products. Northern Virginia (NoVA) is a powerhouse of defense/tech/govt spending, but labor is expensive. Richmond and Virginia Beach are the better plays — Tier 2 labor with strong healthcare infrastructure. Staunton (Baldwin Park) validates the small-market VA thesis. AL cost ($5,250) is above average = revenue per unit opportunity.",
    msas: [
      { name: "NoVA (Arlington/Fairfax)", pop: "3.1M", pop65: "380K", pop75growth: 9.8, occ: 89.2, supplyGrowth: 0.7, alCost: 6200, seniorIncome: 68400, jobGrowth: 0.9, newStarts: 4, composite: 82, topSectors: "Defense, Tech (AWS/Capital One), Govt, Cyber" },
      { name: "Richmond", pop: "1.3M", pop65: "195K", pop75growth: 10.2, occ: 90.1, supplyGrowth: 0.5, alCost: 5000, seniorIncome: 52800, jobGrowth: 0.8, newStarts: 2, composite: 87, topSectors: "Finance (Capital One), Healthcare, Govt, Mfg" },
      { name: "Virginia Beach-Norfolk", pop: "1.8M", pop65: "270K", pop75growth: 9.4, occ: 89.8, supplyGrowth: 0.4, alCost: 4800, seniorIncome: 50200, jobGrowth: 0.7, newStarts: 2, composite: 85, topSectors: "Military (Naval Station), Healthcare, Port, Tourism" },
      { name: "Staunton-Harrisonburg", pop: "280K", pop65: "52K", pop75growth: 10.6, occ: 91.5, supplyGrowth: 0.2, alCost: 4200, seniorIncome: 44200, jobGrowth: 0.5, newStarts: 0, composite: 86, topSectors: "Healthcare, Agriculture, Education (JMU), Tourism" },
    ],
    laborDetail: [
      { role: "CNA", avgWage: 17.00, range: "14.50–19.50" },
      { role: "LPN", avgWage: 25.00, range: "22.00–28.00" },
      { role: "RN", avgWage: 37.00, range: "32.00–43.00" },
      { role: "Med Tech", avgWage: 17.00, range: "15.00–19.00" },
      { role: "Dietary", avgWage: 14.00, range: "12.00–16.00" },
      { role: "Maintenance", avgWage: 17.50, range: "15.00–20.00" },
    ],
    demographics: [
      { cohort: "65–74", pct: 56, count: "0.84M" },
      { cohort: "75–84", pct: 30, count: "0.45M" },
      { cohort: "85+", pct: 14, count: "0.21M" },
    ],
  },
  MW: {
    name: "Midwest", abbr: "MW", color: "#555",
    stats: { pop65: "~4.5M (OH+IN+NE+MN)", pop65pct: "17.8% avg", pop75growth: "+8.2% avg by 2030", netMigration: "+3.8 avg per 10K", jobGrowth: "0.65% avg", jobsAdded: "77,500 combined", medianHH: "$71,480 avg", senior65Income: "$49,500 avg", minWage: "$7.25–$12.00", cnaAvg: "$16.50–$18.00", laborTier: "1–2", avgALmonthly: "$4,500–$5,400", inventoryGrowth: "0.5%", occupancy: "88.6%", rentGrowth: "3.4%" },
    thesis: "The Midwest offers value-basis acquisitions — lower purchase prices per unit (often 40–50% of replacement cost) but slower growth. Best for experienced operators who can drive NOI through turnarounds. Columbus OH is the standout MSA — diversified economy, healthcare hub, and moderate growth. Indianapolis offers Tier 1 labor. Minneapolis has strong fundamentals but Tier 2 labor costs. Avoid declining metros (Cleveland, Detroit). Target stable MSAs with healthcare anchors.",
    msas: [
      { name: "Columbus, OH", pop: "2.2M", pop65: "290K", pop75growth: 9.4, occ: 89.2, supplyGrowth: 0.5, alCost: 4600, seniorIncome: 48200, jobGrowth: 0.8, newStarts: 2, composite: 84, topSectors: "Healthcare (OSU), Insurance, Tech, Govt" },
      { name: "Indianapolis, IN", pop: "2.1M", pop65: "280K", pop75growth: 9.2, occ: 88.4, supplyGrowth: 0.5, alCost: 4400, seniorIncome: 47200, jobGrowth: 0.8, newStarts: 3, composite: 82, topSectors: "Pharma (Lilly), Healthcare, Logistics, Mfg" },
      { name: "Cincinnati, OH", pop: "2.3M", pop65: "330K", pop75growth: 8.8, occ: 88.8, supplyGrowth: 0.4, alCost: 4500, seniorIncome: 47800, jobGrowth: 0.6, newStarts: 2, composite: 80, topSectors: "Consumer Goods (P&G/Kroger), Healthcare, Finance" },
      { name: "Minneapolis-St. Paul, MN", pop: "3.7M", pop65: "520K", pop75growth: 9.6, occ: 89.4, supplyGrowth: 0.6, alCost: 5400, seniorIncome: 55200, jobGrowth: 0.6, newStarts: 3, composite: 81, topSectors: "Healthcare (Mayo/UHG), Finance, Mfg, Tech" },
      { name: "Omaha, NE", pop: "970K", pop65: "130K", pop75growth: 8.4, occ: 88.2, supplyGrowth: 0.4, alCost: 4500, seniorIncome: 49200, jobGrowth: 0.7, newStarts: 1, composite: 79, topSectors: "Insurance (Berkshire), Healthcare, Agri, Finance" },
      { name: "Valparaiso-Merrillville, IN", pop: "180K", pop65: "30K", pop75growth: 8.8, occ: 89.8, supplyGrowth: 0.2, alCost: 4200, seniorIncome: 44600, jobGrowth: 0.5, newStarts: 0, composite: 78, topSectors: "Steel, Healthcare, Chicago commuter market" },
    ],
    laborDetail: [
      { role: "CNA", avgWage: 17.00, range: "15.00–19.00" },
      { role: "LPN", avgWage: 24.50, range: "21.00–28.00" },
      { role: "RN", avgWage: 35.50, range: "30.00–41.00" },
      { role: "Med Tech", avgWage: 16.50, range: "14.50–18.50" },
      { role: "Dietary", avgWage: 13.50, range: "12.00–15.00" },
      { role: "Maintenance", avgWage: 17.00, range: "14.50–19.50" },
    ],
    demographics: [
      { cohort: "65–74", pct: 56, count: "2.52M" },
      { cohort: "75–84", pct: 30, count: "1.35M" },
      { cohort: "85+", pct: 14, count: "0.63M" },
    ],
  },
};

const TABS = [
  { key: "TX", label: "Texas" },
  { key: "FL", label: "Florida" },
  { key: "GA", label: "Georgia" },
  { key: "TN", label: "Tennessee" },
  { key: "NC", label: "N. Carolina" },
  { key: "SC", label: "S. Carolina" },
  { key: "VA", label: "Virginia" },
  { key: "MW", label: "Midwest" },
];

const pill = (text, color) => (
  <span style={{ background: color, color: "#fff", padding: "2px 10px", borderRadius: 12, fontSize: 11, fontWeight: 600, whiteSpace: "nowrap" }}>{text}</span>
);

const tierColor = (t) => t === 1 || t === "1" ? GREEN : t === 2 || t === "2" ? GOLD : t === "1–2" ? GOLD : RED;
const compColor = (c) => c >= 90 ? GREEN : c >= 85 ? BLUE : c >= 80 ? GOLD : RED;

function StateTab({ st }) {
  const s = STATES[st];
  const sortedMSAs = [...s.msas].sort((a, b) => b.composite - a.composite);
  return (
    <div>
      {/* State Header + Thesis */}
      <div style={{ background: `linear-gradient(135deg, ${s.color}, ${s.color}dd)`, borderRadius: 10, padding: 24, color: "#fff", marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 22 }}>{s.name} Market Intelligence</h2>
            <div style={{ opacity: 0.8, fontSize: 13, marginTop: 4 }}>Senior Housing Acquisition Radar — April 2026</div>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {pill(`Labor Tier ${s.stats.laborTier}`, tierColor(s.stats.laborTier))}
            {pill(`Occ: ${s.stats.occupancy}`, TEAL)}
            {pill(`Migration: ${s.stats.netMigration}`, s.stats.netMigration.startsWith("+") && parseFloat(s.stats.netMigration) > 20 ? GREEN : GOLD)}
          </div>
        </div>
        <p style={{ margin: "14px 0 0", fontSize: 14, lineHeight: 1.7, opacity: 0.95 }}>{s.thesis}</p>
      </div>

      {/* KPI Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(175px, 1fr))", gap: 12, marginBottom: 20 }}>
        {[
          { l: "65+ Population", v: s.stats.pop65, sub: `${s.stats.pop65pct} of state` },
          { l: "75+ Growth", v: s.stats.pop75growth, sub: "Census projection" },
          { l: "Net Migration", v: s.stats.netMigration, sub: "per 10K residents" },
          { l: "Job Growth", v: s.stats.jobGrowth, sub: `${s.stats.jobsAdded} added` },
          { l: "Median HH Income", v: s.stats.medianHH, sub: "2024 ACS" },
          { l: "Senior 65+ Income", v: s.stats.senior65Income, sub: "Household" },
          { l: "Avg AL Monthly", v: s.stats.avgALmonthly, sub: "Statewide avg" },
          { l: "Inventory Growth", v: s.stats.inventoryGrowth, sub: "YoY senior units" },
          { l: "Rent Growth", v: s.stats.rentGrowth, sub: "Annual AL/IL" },
          { l: "CNA Avg Wage", v: s.stats.cnaAvg, sub: `Min wage: ${s.stats.minWage}` },
        ].map(c => (
          <div key={c.l} style={{ background: "#fff", borderRadius: 8, padding: "14px 16px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: 0.8, color: "#888", fontWeight: 600 }}>{c.l}</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: NAVY, marginTop: 4 }}>{c.v}</div>
            <div style={{ fontSize: 11, color: "#666", marginTop: 2 }}>{c.sub}</div>
          </div>
        ))}
      </div>

      {/* MSA Composite Ranking */}
      <div style={{ background: "#fff", borderRadius: 10, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.07)", marginBottom: 20 }}>
        <h3 style={{ margin: "0 0 16px", color: NAVY }}>MSA Composite Rankings</h3>
        <ResponsiveContainer width="100%" height={Math.max(200, sortedMSAs.length * 48)}>
          <BarChart data={sortedMSAs} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
            <XAxis type="number" domain={[60, 100]} tick={{ fontSize: 12 }} />
            <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} width={180} />
            <Tooltip content={({ payload }) => {
              if (!payload || !payload.length) return null;
              const d = payload[0].payload;
              return (
                <div style={{ background: "#fff", padding: 12, borderRadius: 8, boxShadow: "0 2px 8px rgba(0,0,0,0.15)", fontSize: 12, maxWidth: 260 }}>
                  <div style={{ fontWeight: 700, marginBottom: 6 }}>{d.name}</div>
                  <div>Pop: {d.pop} · 65+: {d.pop65}</div>
                  <div>75+ Growth: {d.pop75growth}%</div>
                  <div>Occupancy: {d.occ}%</div>
                  <div>Supply Growth: {d.supplyGrowth}%</div>
                  <div>AL Cost: ${d.alCost.toLocaleString()}/mo</div>
                  <div>Job Growth: {d.jobGrowth}%</div>
                  <div>New Starts: {d.newStarts}</div>
                  <div>Sectors: {d.topSectors}</div>
                </div>
              );
            }} />
            <Bar dataKey="composite" name="Composite Score" barSize={22} radius={[0, 6, 6, 0]}>
              {sortedMSAs.map((m, i) => <Cell key={i} fill={compColor(m.composite)} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* MSA Detail Table */}
      <div style={{ background: "#fff", borderRadius: 10, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.07)", marginBottom: 20 }}>
        <h3 style={{ margin: "0 0 16px", color: NAVY }}>MSA Detail Matrix</h3>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ background: NAVY, color: "#fff" }}>
                {["MSA", "Pop", "65+ Pop", "75+ Gr.", "Occ %", "Supply Gr.", "AL $/mo", "Sr. Income", "Job Gr.", "Starts", "Score"].map(h =>
                  <th key={h} style={{ padding: "10px 10px", textAlign: "left", fontWeight: 600, whiteSpace: "nowrap" }}>{h}</th>
                )}
              </tr>
            </thead>
            <tbody>
              {sortedMSAs.map((d, i) => (
                <tr key={d.name} style={{ background: i % 2 === 0 ? "#f9fafb" : "#fff", borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "10px", fontWeight: 600 }}>{d.name}</td>
                  <td style={{ padding: "10px" }}>{d.pop}</td>
                  <td style={{ padding: "10px" }}>{d.pop65}</td>
                  <td style={{ padding: "10px" }}>{d.pop75growth}%</td>
                  <td style={{ padding: "10px" }}>{pill(`${d.occ}%`, d.occ >= 90 ? GREEN : d.occ >= 88 ? BLUE : GOLD)}</td>
                  <td style={{ padding: "10px" }}>{pill(`${d.supplyGrowth}%`, d.supplyGrowth <= 0.5 ? GREEN : d.supplyGrowth <= 1.0 ? GOLD : RED)}</td>
                  <td style={{ padding: "10px" }}>${d.alCost.toLocaleString()}</td>
                  <td style={{ padding: "10px" }}>${d.seniorIncome.toLocaleString()}</td>
                  <td style={{ padding: "10px" }}>{d.jobGrowth}%</td>
                  <td style={{ padding: "10px" }}>{d.newStarts}</td>
                  <td style={{ padding: "10px" }}>
                    <span style={{ background: compColor(d.composite), color: "#fff", padding: "3px 10px", borderRadius: 10, fontWeight: 700, fontSize: 13 }}>{d.composite}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Charts Row: Occupancy + Job Growth + AL Cost */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
        <div style={{ background: "#fff", borderRadius: 10, padding: 20, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
          <h4 style={{ margin: "0 0 12px", color: NAVY, fontSize: 14 }}>Occupancy by MSA</h4>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={sortedMSAs}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-20} textAnchor="end" height={60} />
              <YAxis domain={[84, 94]} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="occ" name="Occupancy %" barSize={30} radius={[4, 4, 0, 0]}>
                {sortedMSAs.map((m, i) => <Cell key={i} fill={m.occ >= 90 ? GREEN : m.occ >= 88 ? BLUE : GOLD} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background: "#fff", borderRadius: 10, padding: 20, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
          <h4 style={{ margin: "0 0 12px", color: NAVY, fontSize: 14 }}>Job Growth vs. Supply Growth</h4>
          <ResponsiveContainer width="100%" height={220}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
              <XAxis dataKey="jobGrowth" name="Job Growth %" tick={{ fontSize: 11 }} label={{ value: "Job Growth %", position: "bottom", offset: -5, style: { fontSize: 10 } }} />
              <YAxis dataKey="supplyGrowth" name="Supply Growth %" tick={{ fontSize: 11 }} label={{ value: "Supply Gr. %", angle: -90, position: "insideLeft", style: { fontSize: 10 } }} />
              <Tooltip content={({ payload }) => {
                if (!payload || !payload.length) return null;
                const d = payload[0].payload;
                return <div style={{ background: "#fff", padding: 8, borderRadius: 6, boxShadow: "0 2px 6px rgba(0,0,0,0.15)", fontSize: 11 }}><b>{d.name}</b><br/>Jobs: {d.jobGrowth}% · Supply: {d.supplyGrowth}%</div>;
              }} />
              <Scatter data={sortedMSAs} fill={s.color}>
                {sortedMSAs.map((m, i) => <Cell key={i} fill={m.jobGrowth > m.supplyGrowth ? GREEN : RED} />)}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
          <div style={{ textAlign: "center", fontSize: 10, color: "#888", marginTop: 4 }}>Green = job growth outpaces supply (favorable)</div>
        </div>
      </div>

      {/* Labor Detail + Demographics */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div style={{ background: "#fff", borderRadius: 10, padding: 20, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
          <h4 style={{ margin: "0 0 12px", color: NAVY, fontSize: 14 }}>Labor Cost Detail</h4>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ borderBottom: `2px solid ${NAVY}` }}>
                {["Role", "Avg Wage", "Range"].map(h => <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 600, color: NAVY }}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {s.laborDetail.map((r, i) => (
                <tr key={r.role} style={{ borderBottom: "1px solid #eee", background: i % 2 === 0 ? "#f9fafb" : "#fff" }}>
                  <td style={{ padding: "8px 10px", fontWeight: 600 }}>{r.role}</td>
                  <td style={{ padding: "8px 10px" }}>${r.avgWage.toFixed(2)}/hr</td>
                  <td style={{ padding: "8px 10px", color: "#666" }}>${r.range}/hr</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ background: "#fff", borderRadius: 10, padding: 20, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
          <h4 style={{ margin: "0 0 12px", color: NAVY, fontSize: 14 }}>65+ Age Distribution</h4>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={s.demographics} dataKey="pct" nameKey="cohort" cx="50%" cy="50%" outerRadius={75} label={({ cohort, pct }) => `${cohort}: ${pct}%`}>
                {s.demographics.map((_, i) => <Cell key={i} fill={[BLUE, TEAL, RED][i]} />)}
              </Pie>
              <Tooltip formatter={(v, n, p) => [`${v}% (${p.payload.count})`, p.payload.cohort]} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ textAlign: "center", fontSize: 11, color: "#666" }}>Total 65+: {s.stats.pop65}</div>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [tab, setTab] = useState(0);
  const activeKey = TABS[tab].key;

  return (
    <div style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif", background: LIGHT, minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ background: `linear-gradient(135deg, ${NAVY} 0%, ${BLUE} 100%)`, color: "#fff", padding: "24px 40px 16px" }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, margin: 0 }}>Senior Housing Market Intelligence</h1>
        <div style={{ fontSize: 13, opacity: 0.8, marginTop: 4 }}>Lloyd Jones / Aviva Senior Living — State-by-State Deal Sourcing Radar</div>
        <div style={{ display: "flex", gap: 10, marginTop: 10, flexWrap: "wrap" }}>
          {["April 2026", "NIC + Census + BLS", "8 Target Markets", "MSA-Level Granularity"].map(t => (
            <span key={t} style={{ background: "rgba(255,255,255,0.15)", padding: "3px 12px", borderRadius: 12, fontSize: 11, fontWeight: 500 }}>{t}</span>
          ))}
        </div>
      </div>

      {/* Tab Nav */}
      <div style={{ display: "flex", gap: 4, padding: "14px 40px 0", flexWrap: "wrap" }}>
        {TABS.map((t, i) => (
          <button key={t.key} onClick={() => setTab(i)} style={{
            padding: "8px 18px", borderRadius: 8, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 13,
            background: tab === i ? (STATES[t.key]?.color || NAVY) : "#e8eaed",
            color: tab === i ? "#fff" : "#444",
            transition: "all 0.15s"
          }}>{t.label}</button>
        ))}
      </div>

      <div style={{ padding: "18px 40px 40px" }}>
        <StateTab st={activeKey} />
      </div>

      {/* Footer */}
      <div style={{ background: NAVY, color: "rgba(255,255,255,0.5)", textAlign: "center", padding: "12px 40px", fontSize: 11 }}>
        Sources: NIC MAP Vision, U.S. Census Bureau (ACS 2024), BLS, Atlas Van Lines, A Place for Mom, Cushman & Wakefield · April 2026
      </div>
    </div>
  );
}
