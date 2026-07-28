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
    stats: { pop65: "4.3M", pop65pct: "14.5%", pop75growth: "+12.8% by 2030", netMigration: "+21.1 per 10K", jobGrowth: "1.2%", jobsAdded: "177,900", medianHH: "$75,580", senior65Income: "$52,400", minWage: "$7.25", cnaAvg: "$15.50", laborTier: 1, avgALmonthly: "$5,458", inventoryGrowth: "0.8%", occupancy: "88.8%", rentGrowth: "4.4%" },
    thesis: "#1 absolute job creator in the nation: +177.9K jobs YoY through June 2026 (+1.2%, tied with NC for the best rate) — including +43.4K in June alone, the largest monthly gain of any state — even as national payrolls flatline (+0.3% YoY). Net domestic migration (+67K in 2025) has normalized from the 2022 peak but remains 2nd in the nation. Tier 1 labor economics ($7.25 min wage), massive 75+ population growth, and record-low construction starts in Austin and DFW create a widening supply gap. Active adult and IL remain the sweet spot.",
    msas: [
      { name: "DFW Metroplex", pop: "8.0M", pop65: "990K", pop75growth: 12.5, occ: 88.5, supplyGrowth: 1.0, alCost: 5500, seniorIncome: 54200, jobGrowth: 1.3, newStarts: 6, composite: 87, topSectors: "Tech, Finance, Healthcare, Defense" },
      { name: "Austin-Round Rock", pop: "2.5M", pop65: "265K", pop75growth: 13.2, occ: 88.1, supplyGrowth: 0.9, alCost: 5800, seniorIncome: 56800, jobGrowth: 1.2, newStarts: 4, composite: 89, topSectors: "Tech, Govt, Healthcare, Education" },
      { name: "Houston-Woodlands", pop: "7.4M", pop65: "880K", pop75growth: 11.8, occ: 87.8, supplyGrowth: 0.8, alCost: 5300, seniorIncome: 51600, jobGrowth: 1.0, newStarts: 5, composite: 85, topSectors: "Energy, Healthcare, Mfg, Logistics" },
      { name: "San Antonio", pop: "2.7M", pop65: "355K", pop75growth: 12.0, occ: 87.0, supplyGrowth: 0.6, alCost: 5000, seniorIncome: 48500, jobGrowth: 0.9, newStarts: 2, composite: 88, topSectors: "Military, Healthcare, Tourism, Cybersec" },
      { name: "Fort Worth (standalone)", pop: "1.0M", pop65: "122K", pop75growth: 13.5, occ: 89.7, supplyGrowth: 0.5, alCost: 5100, seniorIncome: 50200, jobGrowth: 1.1, newStarts: 1, composite: 90, topSectors: "Defense, Logistics, Manufacturing" },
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
    stats: { pop65: "5.1M", pop65pct: "22.7%", pop75growth: "+10.4% by 2030", netMigration: "+9.5 per 10K", jobGrowth: "0.1%", jobsAdded: "11,000", medianHH: "$72,500", senior65Income: "$51,800", minWage: "$14.00", cnaAvg: "$17.00", laborTier: 2, avgALmonthly: "$4,624", inventoryGrowth: "0.5%", occupancy: "90.1%", rentGrowth: "4.6%" },
    thesis: "Highest 65+ population share in the nation (22.7%). Domestic migration has cooled sharply (+23K in 2025 vs +314K in 2022) and payrolls are nearly flat, but FL still leads all states in international migration and occupancy has pushed above 90% on record-low supply. The 'half-back' phenomenon sends FL retirees to GA/TN/NC. Tier 2 labor ($14 min wage from Sept 2025, headed to $15) demands payroll discipline — favor IL and active adult. Jacksonville and Tampa suburbs remain underserved.",
    msas: [
      { name: "Tampa-St. Pete", pop: "3.4M", pop65: "690K", pop75growth: 10.8, occ: 90.0, supplyGrowth: 0.5, alCost: 4700, seniorIncome: 50800, jobGrowth: 0.3, newStarts: 3, composite: 87, topSectors: "Healthcare, Finance, Tourism, Tech" },
      { name: "Orlando-Kissimmee", pop: "2.9M", pop65: "430K", pop75growth: 11.2, occ: 90.5, supplyGrowth: 0.7, alCost: 4600, seniorIncome: 49200, jobGrowth: 0.4, newStarts: 4, composite: 86, topSectors: "Tourism, Healthcare, Tech, Defense" },
      { name: "Jacksonville", pop: "1.8M", pop65: "295K", pop75growth: 10.9, occ: 90.8, supplyGrowth: 0.4, alCost: 4500, seniorIncome: 50100, jobGrowth: 0.3, newStarts: 1, composite: 90, topSectors: "Finance, Healthcare, Logistics, Military" },
      { name: "Port St. Lucie-Vero", pop: "530K", pop65: "138K", pop75growth: 9.8, occ: 91.5, supplyGrowth: 0.3, alCost: 4900, seniorIncome: 52600, jobGrowth: 0.1, newStarts: 0, composite: 88, topSectors: "Healthcare, Retail, Services" },
      { name: "Sarasota-Bradenton", pop: "880K", pop65: "248K", pop75growth: 9.5, occ: 92.0, supplyGrowth: 0.3, alCost: 5200, seniorIncome: 56200, jobGrowth: 0.2, newStarts: 1, composite: 86, topSectors: "Healthcare, Wealth Mgmt, Tourism" },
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
    stats: { pop65: "1.8M", pop65pct: "16.2%", pop75growth: "+10.2% by 2030", netMigration: "+22.1 per 10K", jobGrowth: "0.1%", jobsAdded: "~5,000", medianHH: "$71,355", senior65Income: "$50,100", minWage: "$7.25", cnaAvg: "$15.50", laborTier: 1, avgALmonthly: "$4,395", inventoryGrowth: "0.7%", occupancy: "88.2%", rentGrowth: "4.3%" },
    thesis: "GA payrolls are barely growing (+0.1% YoY through June) and Atlanta now sits at the very bottom of NIC's 31 primary markets on occupancy (86.0% in Q2, just below Miami's 86.2%) — a caution flag on lease-up deals but a potential value entry point for turnaround buyers. GA still ranks 5th nationally in total net migration (+69.9K incl. international) and keeps the lowest AL cost in our target states ($4,395/mo), preserving rent upside. Savannah and Augusta offer lower basis and tighter supply. The half-back phenomenon from FL feeds GA directly.",
    msas: [
      { name: "Atlanta-Sandy Springs", pop: "6.3M", pop65: "800K", pop75growth: 10.2, occ: 86.0, supplyGrowth: 0.8, alCost: 4600, seniorIncome: 52400, jobGrowth: 0.2, newStarts: 4, composite: 84, topSectors: "Logistics, Film/Media, Tech, Healthcare" },
      { name: "Marietta-Kennesaw", pop: "830K", pop65: "115K", pop75growth: 10.8, occ: 88.6, supplyGrowth: 0.5, alCost: 4400, seniorIncome: 49800, jobGrowth: 0.1, newStarts: 1, composite: 89, topSectors: "Defense (Lockheed), Healthcare, Retail" },
      { name: "Savannah", pop: "420K", pop65: "70K", pop75growth: 11.4, occ: 89.8, supplyGrowth: 0.4, alCost: 4200, seniorIncome: 45200, jobGrowth: 0.4, newStarts: 1, composite: 89, topSectors: "Port/Logistics, Tourism, Military, Mfg" },
      { name: "Augusta", pop: "630K", pop65: "97K", pop75growth: 9.8, occ: 89.5, supplyGrowth: 0.3, alCost: 3900, seniorIncome: 43800, jobGrowth: 0.2, newStarts: 0, composite: 87, topSectors: "Military (Ft. Eisenhower), Healthcare, Cyber" },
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
    stats: { pop65: "1.4M", pop65pct: "18.3%", pop75growth: "+10.8% by 2030", netMigration: "+57.7 per 10K", jobGrowth: "0.2%", jobsAdded: "8,000", medianHH: "$64,035", senior65Income: "$47,800", minWage: "$7.25", cnaAvg: "$15.50", laborTier: 1, avgALmonthly: "$4,928", inventoryGrowth: "0.6%", occupancy: "89.5%", rentGrowth: "4.5%" },
    thesis: "Nashville remains the healthcare capital — HCA, Vanderbilt, and 500+ health companies. TN is 4th nationally in net domestic migration (+42K in 2025) despite payrolls barely growing (+8K YoY, +0.2%) — underwrite on demographics and migration, not job growth. No state income tax, Tier 1 labor, and 0.6% inventory growth mean an acute supply shortage. Knoxville and Chattanooga offer lower-basis secondary plays. The half-back phenomenon from FL feeds TN directly.",
    msas: [
      { name: "Nashville-Davidson", pop: "2.1M", pop65: "268K", pop75growth: 10.8, occ: 89.8, supplyGrowth: 0.7, alCost: 5200, seniorIncome: 50200, jobGrowth: 0.3, newStarts: 3, composite: 91, topSectors: "Healthcare (HCA), Music/Tourism, Auto, Logistics" },
      { name: "Knoxville", pop: "920K", pop65: "158K", pop75growth: 10.4, occ: 90.5, supplyGrowth: 0.4, alCost: 4700, seniorIncome: 44800, jobGrowth: 0.1, newStarts: 1, composite: 88, topSectors: "Healthcare, Education (UT), Energy, Mfg" },
      { name: "Chattanooga", pop: "590K", pop65: "100K", pop75growth: 10.2, occ: 91.0, supplyGrowth: 0.3, alCost: 4500, seniorIncome: 43500, jobGrowth: 0.1, newStarts: 0, composite: 89, topSectors: "Mfg (VW), Tech, Healthcare, Insurance" },
      { name: "Memphis", pop: "1.3M", pop65: "182K", pop75growth: 9.6, occ: 88.0, supplyGrowth: 0.3, alCost: 4400, seniorIncome: 42600, jobGrowth: -0.1, newStarts: 0, composite: 79, topSectors: "Logistics (FedEx), Healthcare, Mfg" },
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
    stats: { pop65: "2.1M", pop65pct: "19.2%", pop75growth: "+11.4% by 2030", netMigration: "+75.5 per 10K", jobGrowth: "1.2%", jobsAdded: "62,900", medianHH: "$67,500", senior65Income: "$48,300", minWage: "$7.25", cnaAvg: "$15.50", laborTier: 1, avgALmonthly: "$5,730", inventoryGrowth: "0.8%", occupancy: "89.1%", rentGrowth: "4.4%" },
    thesis: "#1 in the nation for net domestic migration (+84K in 2025) and one of only four states (with TX, MN, and NV) posting statistically significant job growth over the year through June (+62.9K, +1.2%) — Research Triangle biotech/tech and Charlotte finance keep hiring while the U.S. flatlines. Tier 1 labor and the half-back corridor from FL. Raleigh-Durham is the crown jewel. AL cost has repriced to $5,730 (above the $5,419 national median) — pricing power is real but underwrite rent growth, not rent gap.",
    msas: [
      { name: "Raleigh-Durham", pop: "2.2M", pop65: "288K", pop75growth: 11.4, occ: 89.4, supplyGrowth: 0.9, alCost: 5900, seniorIncome: 52800, jobGrowth: 1.0, newStarts: 4, composite: 90, topSectors: "Biotech, Tech, Education (Duke/UNC), Healthcare" },
      { name: "Charlotte-Concord", pop: "2.8M", pop65: "348K", pop75growth: 10.6, occ: 88.8, supplyGrowth: 0.9, alCost: 5800, seniorIncome: 50400, jobGrowth: 0.9, newStarts: 4, composite: 88, topSectors: "Finance (BofA/Wells), Tech, Healthcare, Energy" },
      { name: "Greensboro-Winston", pop: "1.7M", pop65: "282K", pop75growth: 10.2, occ: 90.1, supplyGrowth: 0.4, alCost: 5300, seniorIncome: 45600, jobGrowth: 0.5, newStarts: 1, composite: 86, topSectors: "Mfg, Healthcare, Education, Logistics" },
      { name: "Wilmington", pop: "320K", pop65: "67K", pop75growth: 11.8, occ: 91.5, supplyGrowth: 0.3, alCost: 6000, seniorIncome: 48200, jobGrowth: 0.7, newStarts: 1, composite: 88, topSectors: "Pharma (PPD), Healthcare, Tourism, Film" },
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
    stats: { pop65: "1.2M", pop65pct: "20.5%", pop75growth: "+12.1% by 2030", netMigration: "+116.9 per 10K", jobGrowth: "0.8%", jobsAdded: "20,200", medianHH: "$63,630", senior65Income: "$46,200", minWage: "$7.25", cnaAvg: "$15.00", laborTier: 1, avgALmonthly: "$4,568", inventoryGrowth: "0.4%", occupancy: "90.7%", rentGrowth: "5.0%" },
    thesis: "Still the #1 per-capita migration state (+117 per 10K in 2025) and the fastest-growing state in the country (+1.5% population). Payrolls keep expanding (+20.2K, +0.8% YoY through May) — among the strongest in a flat national market. Lowest CNA wages in our target states ($15.00), second-lowest AL cost ($4,568), highest rent growth (5.0%). Greenville-Spartanburg is a manufacturing/healthcare powerhouse; Charleston and Hilton Head are premier retirement destinations. The Greer pipeline deal validates this thesis.",
    msas: [
      { name: "Greenville-Spartanburg", pop: "970K", pop65: "160K", pop75growth: 12.1, occ: 91.1, supplyGrowth: 0.4, alCost: 4400, seniorIncome: 44800, jobGrowth: 1.0, newStarts: 1, composite: 96, topSectors: "Mfg (BMW/Michelin), Healthcare, Tech" },
      { name: "Charleston", pop: "870K", pop65: "145K", pop75growth: 11.6, occ: 91.5, supplyGrowth: 0.4, alCost: 4800, seniorIncome: 48200, jobGrowth: 1.0, newStarts: 1, composite: 94, topSectors: "Boeing, Port/Logistics, Tourism, Tech" },
      { name: "Columbia", pop: "850K", pop65: "133K", pop75growth: 10.4, occ: 89.9, supplyGrowth: 0.5, alCost: 4300, seniorIncome: 44600, jobGrowth: 0.6, newStarts: 1, composite: 87, topSectors: "Govt (Capital), Military, Healthcare, Education" },
      { name: "Hilton Head-Bluffton", pop: "250K", pop65: "75K", pop75growth: 13.5, occ: 92.6, supplyGrowth: 0.2, alCost: 5200, seniorIncome: 58400, jobGrowth: 0.4, newStarts: 0, composite: 92, topSectors: "Retirement, Tourism, Healthcare, Wealth Mgmt" },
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
    stats: { pop65: "1.5M", pop65pct: "17.3%", pop75growth: "+9.8% by 2030", netMigration: "+7.1 per 10K", jobGrowth: "-1.0%", jobsAdded: "-43,600", medianHH: "$87,249", senior65Income: "$58,200", minWage: "$12.77", cnaAvg: "$17.00", laborTier: 2, avgALmonthly: "$6,025", inventoryGrowth: "0.5%", occupancy: "89.6%", rentGrowth: "3.9%" },
    thesis: "Caution: VA lost 43.6K jobs YoY through June (-1.0%, still the worst in our target set, though the pace of decline is easing) as federal workforce cuts hit NoVA — but domestic migration turned positive (+6.3K, first time in four years) and the affluent senior base is intact ($87K median HH, $58K senior income, highest in our targets). Favor Richmond, Virginia Beach, and small metros over NoVA until federal employment stabilizes. Staunton (Baldwin Park) validates the small-market VA thesis. AL cost ($6,025) = premium revenue per unit.",
    msas: [
      { name: "NoVA (Arlington/Fairfax)", pop: "3.1M", pop65: "385K", pop75growth: 9.8, occ: 89.0, supplyGrowth: 0.6, alCost: 6900, seniorIncome: 68400, jobGrowth: -1.5, newStarts: 3, composite: 78, topSectors: "Defense, Tech (AWS/Capital One), Govt, Cyber" },
      { name: "Richmond", pop: "1.4M", pop65: "198K", pop75growth: 10.2, occ: 90.3, supplyGrowth: 0.4, alCost: 5800, seniorIncome: 52800, jobGrowth: -0.3, newStarts: 2, composite: 86, topSectors: "Finance (Capital One), Healthcare, Govt, Mfg" },
      { name: "Virginia Beach-Norfolk", pop: "1.8M", pop65: "272K", pop75growth: 9.4, occ: 90.0, supplyGrowth: 0.4, alCost: 5500, seniorIncome: 50200, jobGrowth: -0.4, newStarts: 1, composite: 84, topSectors: "Military (Naval Station), Healthcare, Port, Tourism" },
      { name: "Staunton-Harrisonburg", pop: "285K", pop65: "53K", pop75growth: 10.6, occ: 91.8, supplyGrowth: 0.2, alCost: 4900, seniorIncome: 44200, jobGrowth: -0.2, newStarts: 0, composite: 86, topSectors: "Healthcare, Agriculture, Education (JMU), Tourism" },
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
    stats: { pop65: "~4.6M (OH+IN+NE+MN)", pop65pct: "17.9% avg", pop75growth: "+8.2% avg by 2030", netMigration: "+2.9 avg per 10K", jobGrowth: "+0.4% avg", jobsAdded: "~52,000 combined", medianHH: "$71,480 avg", senior65Income: "$49,500 avg", minWage: "$7.25–$12.00", cnaAvg: "$16.50–$18.00", laborTier: "1–2", avgALmonthly: "$4,568–$5,575", inventoryGrowth: "0.5%", occupancy: "88.9%", rentGrowth: "3.5%" },
    thesis: "The Midwest offers value-basis acquisitions — lower purchase prices per unit (often 40–50% of replacement cost) with newly improving migration: Minnesota posted the largest domestic-migration turnaround in the country in 2025 (-204 to +8,300) and Ohio flipped positive (+13.3K). Payrolls diverge: Minnesota is now one of only four states with statistically significant YoY job growth (+1.5% through June, +13.2K in June alone), while OH is roughly flat and IN and NE slipped about -0.1%. Columbus is the standout MSA; Indianapolis offers Tier 1 labor; Minneapolis has strong fundamentals but Tier 2 labor costs. Target stable MSAs with healthcare anchors.",
    msas: [
      { name: "Columbus, OH", pop: "2.3M", pop65: "295K", pop75growth: 9.4, occ: 89.5, supplyGrowth: 0.5, alCost: 5400, seniorIncome: 48200, jobGrowth: 0.4, newStarts: 2, composite: 84, topSectors: "Healthcare (OSU), Insurance, Tech, Govt" },
      { name: "Indianapolis, IN", pop: "2.2M", pop65: "285K", pop75growth: 9.2, occ: 88.6, supplyGrowth: 0.5, alCost: 4600, seniorIncome: 47200, jobGrowth: -0.1, newStarts: 2, composite: 80, topSectors: "Pharma (Lilly), Healthcare, Logistics, Mfg" },
      { name: "Cincinnati, OH", pop: "2.3M", pop65: "332K", pop75growth: 8.8, occ: 89.0, supplyGrowth: 0.4, alCost: 5300, seniorIncome: 47800, jobGrowth: 0.3, newStarts: 2, composite: 80, topSectors: "Consumer Goods (P&G/Kroger), Healthcare, Finance" },
      { name: "Minneapolis-St. Paul, MN", pop: "3.7M", pop65: "525K", pop75growth: 9.6, occ: 89.7, supplyGrowth: 0.5, alCost: 5300, seniorIncome: 55200, jobGrowth: 1.3, newStarts: 3, composite: 82, topSectors: "Healthcare (Mayo/UHG), Finance, Mfg, Tech" },
      { name: "Omaha, NE", pop: "980K", pop65: "132K", pop75growth: 8.4, occ: 88.4, supplyGrowth: 0.4, alCost: 5600, seniorIncome: 49200, jobGrowth: -0.3, newStarts: 1, composite: 77, topSectors: "Insurance (Berkshire), Healthcare, Agri, Finance" },
      { name: "Valparaiso-Merrillville, IN", pop: "185K", pop65: "31K", pop75growth: 8.8, occ: 90.0, supplyGrowth: 0.2, alCost: 4600, seniorIncome: 44600, jobGrowth: 0.1, newStarts: 0, composite: 78, topSectors: "Steel, Healthcare, Chicago commuter market" },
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


/* ════════════════════════════════════════════
   MARKET SIGNALS — curated from WSJ & The Promote (Ten31)
   ════════════════════════════════════════════ */

const SIGNALS = [
  { tag: "Sector", color: GREEN, title: "NIC Q2: occupancy hits 89.9% — 20th straight quarterly gain", src: "NIC MAP · Jul 2026", note: "Inventory up just 0.4% YoY with fewer than 7K units started in primary markets over the trailing 12 months; 15 of 31 primary markets now above 90%. Rent growth holding above 4%. Scarcity story intact." },
  { tag: "Rates", color: GOLD, title: "Fed holds — next move may be up, not down", src: "WSJ / Treasury · Jul 2026", note: "More Fed officials now see higher rates as the next move; 10-yr UST ~4.69% and SOFR 3.64% (Jul 24). Underwrite refis and exits with no-cut assumptions." },
  { tag: "Sector", color: TEAL, title: "Q2 M&A: 240 seniors housing deals, +26% YoY", src: "LevinPro / Irving Levin · Jul 2026", note: "Announced dollar volume hit $2.5B (+56% YoY); ~820 U.S. deals annualized. Class A stabilized IL/AL cap rates ~6.25–7.5%, and 85% of surveyed investors expect flat-to-lower caps ahead — liquidity is returning to the space." },
  { tag: "Distress", color: RED, title: "S2 Capital dissolves $400M first fund — no return of capital", src: "The Promote · Jul 2026", note: "The 2021–22 value-add multi vintage is washing out. Distressed deal flow and displaced talent are both rising." },
  { tag: "Distress", color: RED, title: "Mass multifamily distress spreading across Texas", src: "The Promote · Jun 2026", note: "Syndicator capstacks breaking across TX metros — creates entry points below replacement cost in DFW and Houston." },
  { tag: "Institutional", color: PURPLE, title: "TIAA prospectus reveals a bloodbath of dispositions", src: "The Promote Insider · Jun 2026", note: "Institutions are capitulating on legacy marks — comps resetting in favor of patient, well-capitalized buyers." },
  { tag: "Capital", color: BLUE, title: "JPMorgan targeting small-company deals in M&A push", src: "WSJ · Jul 2026", note: "Big-bank appetite is moving down-market — supportive backdrop for mid-cap sponsor recaps and platform deals." },
  { tag: "Capital", color: TEAL, title: "Gold in distressed capstacks: rescue capital earning outsized returns", src: "The Promote Insider · Jun 2026", note: "Pref equity and gap-capital opportunity set expanding — fits preferred structures 1st in line in the stack." },
  { tag: "Policy", color: NAVY, title: "$260M Minnesota Medicaid funding pause", src: "WSJ · Feb 2026", note: "Direct watch item for Medicaid-waiver AR at MN communities — competitors already report 90–120 day waits." },
  { tag: "Sector", color: GREEN, title: "Apartment megamerger signals conventional-multi stress", src: "WSJ · May 2026", note: "Rent-pressured conventional multi is consolidating — senior housing record-low supply story stands apart." },
];

function MarketSignals() {
  return (
    <div style={{ padding: "18px 40px 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 8 }}>
        <h3 style={{ margin: 0, color: NAVY, fontSize: 15 }}>Market Signals</h3>
        <span style={{ fontSize: 11, color: "#888" }}>Curated from WSJ & The Promote (Ten31) — what it means for underwriting</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 10, marginTop: 10 }}>
        {SIGNALS.map(sig => (
          <div key={sig.title} style={{ background: "#fff", borderRadius: 8, padding: "12px 14px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", borderLeft: `4px solid ${sig.color}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <span style={{ background: sig.color, color: "#fff", padding: "1px 8px", borderRadius: 10, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 }}>{sig.tag}</span>
              <span style={{ fontSize: 10, color: "#999", whiteSpace: "nowrap" }}>{sig.src}</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: NAVY, marginTop: 6, lineHeight: 1.35 }}>{sig.title}</div>
            <div style={{ fontSize: 11.5, color: "#555", marginTop: 4, lineHeight: 1.5 }}>{sig.note}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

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
            <div style={{ opacity: 0.8, fontSize: 13, marginTop: 4 }}>Senior Housing Acquisition Radar — July 2026</div>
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
        <ResponsiveContainer width="100%" height={Math.max(180, sortedMSAs.length * 44)}>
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
          {["July 2026", "NIC + Census + BLS", "8 Target Markets", "MSA-Level Granularity"].map(t => (
            <span key={t} style={{ background: "rgba(255,255,255,0.15)", padding: "3px 12px", borderRadius: 12, fontSize: 11, fontWeight: 500 }}>{t}</span>
          ))}
        </div>
      </div>

      <MarketSignals />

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
        Sources: NIC MAP (Q2 2026), U.S. Census Bureau (2025 estimates), BLS (June 2026), A Place for Mom (2026), JLL, CBRE, LevinPro · July 28, 2026
      </div>
    </div>
  );
}

