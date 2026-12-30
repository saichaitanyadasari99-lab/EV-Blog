import Image from "next/image";
import { BriefBox } from "@/components/BriefBox";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { CoolingPlateCalculator } from "@/components/calculators/CoolingPlateCalculator";
import { HeatGenerationCalculator } from "@/components/calculators/HeatGenerationCalculator";
import { BusBarCalculator } from "@/components/calculators/BusBarCalculator";
import { PackSizeCalculator } from "@/components/calculators/PackSizeCalculator";
import { SocEstimatorCalculator } from "@/components/calculators/SocEstimatorCalculator";
import { ChargingTimeCalculator } from "@/components/calculators/ChargingTimeCalculator";
import { RangeEstimatorCalculator } from "@/components/calculators/RangeEstimatorCalculator";
import { CellComparisonCalculator } from "@/components/calculators/CellComparisonCalculator";
import { BmsVoltageWindowCalculator } from "@/components/calculators/BmsVoltageWindowCalculator";
import { EvVsPetrolCalculator } from "@/components/calculators/EvVsPetrolCalculator";
import { ChargingCostIndiaCalculator } from "@/components/calculators/ChargingCostIndiaCalculator";
import { FameSubsidyCalculator } from "@/components/calculators/FameSubsidyCalculator";
import { EvSolarCalculator } from "@/components/calculators/EvSolarCalculator";
import { BatteryHealthCalculator } from "@/components/calculators/BatteryHealthCalculator";
import { getWebApplicationSchema, getHowToSchema, getBreadcrumbSchema } from "@/lib/schema";

type Props = {
  params: Promise<{ slug: string }>;
};

type CalculatorSpec = {
  title: string;
  description: string;
  equation: string;
  component: ComponentType;
  related: Array<{ title: string; href: string }>;
};

const calculators: Record<string, CalculatorSpec> = {
  "cooling-plate": {
    title: "Cooling System Sizing Tool",
    description: "Size coolant flow and channel geometry with Reynolds, Nusselt, and pressure-drop outputs.",
    equation: "Q = m_dot * c_p * Delta T, Re = rho * v * D_h / mu, h = Nu * k / D_h",
    component: CoolingPlateCalculator,
    related: [
      { title: "Battery pack cooling methods for Indian conditions", href: "/blog/pack-thermal-management-cooling-topologies-india-expert" },
      { title: "How cells and battery packs generate heat", href: "/blog/heat-generation-lithium-ion-cells-and-pack" },
    ],
  },
  "heat-generation": {
    title: "Thermal Load Analyzer",
    description: "Estimate per-cell and pack heat load under continuous, pulse, and WLTC-like duty cycles.",
    equation: "P_heat = I^2 * R, Delta T ~= Q * t / (m * c_p)",
    component: HeatGenerationCalculator,
    related: [
      { title: "How cells and battery packs generate heat", href: "/blog/heat-generation-lithium-ion-cells-and-pack" },
      { title: "Battery pack cooling methods for Indian conditions", href: "/blog/pack-thermal-management-cooling-topologies-india-expert" },
    ],
  },
  "bus-bar": {
    title: "Bus Bar & Fusing Calculator",
    description: "Compute cross-section, resistance, thermal rise, and fuse sizing for HV bus bars.",
    equation: "R = rho * L / A, P_loss = I^2 * R",
    component: BusBarCalculator,
    related: [
      { title: "How cells and battery packs generate heat", href: "/blog/heat-generation-lithium-ion-cells-and-pack" },
      { title: "What goes into an EV battery pack?", href: "/blog/ev-battery-pack-not-bigger-phone-battery-basic" },
    ],
  },
  "pack-size": {
    title: "Battery Pack Designer",
    description: "Design SxP architecture and estimate voltage, energy, density, mass, and packaging dimensions.",
    equation: "V_pack = S * V_cell, Ah_pack = P * Ah_cell, E_kWh = V_pack * Ah_pack / 1000",
    component: PackSizeCalculator,
    related: [
      { title: "How cell format shapes battery pack design", href: "/blog/prismatic-cylindrical-pouch-cell-format-pack-architecture-intermediate" },
      { title: "What goes into an EV battery pack?", href: "/blog/ev-battery-pack-not-bigger-phone-battery-basic" },
    ],
  },
  "soc-estimator": {
    title: "SOC Estimator",
    description: "Estimate battery SOC from OCV and temperature with chemistry-aware OCV-SOC curve fitting.",
    equation: "SOC = f(OCV, T, chemistry)",
    component: SocEstimatorCalculator,
    related: [
      { title: "Why battery percentage estimates drift", href: "/blog/ev-battery-percentage-wrong-coulomb-counting-explained-beginners" },
      { title: "How a BMS estimates charge, balances cells and protects a pack", href: "/blog/bms-algorithms-soc-balancing-protection-intermediate" },
    ],
  },
  "charging-time": {
    title: "Charging Time Calculator",
    description: "Estimate charging time over CC-CV phases using charger limits and battery C-rate constraints.",
    equation: "t = E / P, with CV taper after SOC threshold",
    component: ChargingTimeCalculator,
    related: [
      { title: "AC and DC charging in India explained", href: "/blog/ev-charging-ac-vs-dc-india-explained-basic" },
      { title: "How DC fast charging affects battery life", href: "/blog/dc-fast-charging-battery-degradation-india-advanced" },
    ],
  },
  "range-estimator": {
    title: "Range Estimator",
    description: "Predict range across speeds from aero drag, rolling losses, mass, and drivetrain efficiency.",
    equation: "P = 0.5 * rho * C_d * A * v^3 + m * g * C_rr * v",
    component: RangeEstimatorCalculator,
    related: [
      { title: "Why the displayed driving range can change overnight", href: "/blog/why-your-ev-shows-300-km-at-night-but-only-190-km-by-morning" },
      { title: "BMW i4 eDrive40 range across different temperatures", href: "/blog/bmw-i4-edrive40-range-consistency-review" },
    ],
  },
  "cell-comparison": {
    title: "Cell Comparison Tool",
    description: "Compare up to three cell candidates across density, power, life, cost, and temperature range.",
    equation: "Normalized score = 100 * (x - min) / (max - min)",
    component: CellComparisonCalculator,
    related: [
      { title: "NMC or LFP for commercial EV battery packs?", href: "/blog/nmc-vs-lfp-commercial-ev-pack-engineering" },
      { title: "How cell format shapes battery pack design", href: "/blog/prismatic-cylindrical-pouch-cell-format-pack-architecture-intermediate" },
    ],
  },
  "bms-window-checker": {
    title: "BMS Voltage Window Checker",
    description: "Validate cell voltage limits, pack window, and balancing start thresholds.",
    equation: "V_pack,min = S * V_cell,min, V_pack,max = S * V_cell,max",
    component: BmsVoltageWindowCalculator,
    related: [
      { title: "How a BMS estimates charge, balances cells and protects a pack", href: "/blog/bms-algorithms-soc-balancing-protection-intermediate" },
      { title: "How a battery management system works", href: "/blog/your-ev-has-a-brain-its-called-the-bms" },
    ],
  },
  "ev-vs-petrol": {
    title: "EV vs Petrol TCO Calculator",
    description: "Compare 7-year total cost of ownership for EV vs petrol across 2W, 3W, Car, and SUV segments. Includes break-even point, annual savings, and CO₂ avoided.",
    equation: "Annual saving = ICE fuel cost + ICE maintenance - EV charging cost - EV maintenance. Break-even = price premium / annual saving",
    component: EvVsPetrolCalculator,
    related: [
      { title: "BMW i4 eDrive40 range across different temperatures", href: "/blog/bmw-i4-edrive40-range-consistency-review" },
      { title: "AC and DC charging in India explained", href: "/blog/ev-charging-ac-vs-dc-india-explained-basic" },
    ],
  },
  "charging-cost-india": {
    title: "India EV Charging Cost Calculator",
    description: "Calculate monthly and annual EV charging costs using your state's DISCOM tariff, home vs public charging split, and charger type — then compare against petrol.",
    equation: "Charging cost = (home kWh × home tariff) + (public kWh × EVSE rate). Per-km cost = total / monthly km",
    component: ChargingCostIndiaCalculator,
    related: [
      { title: "AC and DC charging in India explained", href: "/blog/ev-charging-ac-vs-dc-india-explained-basic" },
      { title: "What makes public charging difficult in India?", href: "/blog/why-indias-public-ev-charging-is-broken-and-what-can-actually-fix-it" },
    ],
  },
  "fame-subsidy": {
    title: "FAME-II / PM E-DRIVE Subsidy Calculator",
    description: "Estimate total EV incentives — central FAME-II/PM E-DRIVE subsidy, state top-up, and road tax waiver — for any vehicle category and state in India.",
    equation: "Central subsidy = min(battery kWh × rate/kWh, cap). Net price = on-road price - central - state - road tax waiver",
    component: FameSubsidyCalculator,
    related: [
      { title: "What makes public charging difficult in India?", href: "/blog/why-indias-public-ev-charging-is-broken-and-what-can-actually-fix-it" },
      { title: "NMC or LFP for commercial EV battery packs?", href: "/blog/nmc-vs-lfp-commercial-ev-pack-engineering" },
    ],
  },
  "ev-solar": {
    title: "EV + Rooftop Solar Calculator",
    description: "Size a rooftop solar system to power your EV. Calculates kWp needed, panels required, self-sufficiency %, annual savings, and payback period with PM Surya Ghar subsidy.",
    equation: "Required kWp = EV annual kWh / (peak sun hours × 365 × system efficiency). Payback = net cost / (annual generation × tariff)",
    component: EvSolarCalculator,
    related: [
      { title: "AC and DC charging in India explained", href: "/blog/ev-charging-ac-vs-dc-india-explained-basic" },
      { title: "Calendar aging and cycle aging compared", href: "/blog/calendar-aging-vs-cycle-aging-ev-battery-intermediate" },
    ],
  },
  "battery-health": {
    title: "Battery Health / Degradation Estimator",
    description: "Estimate current SOH from measured capacity vs original, and project capacity fade over 10 years based on chemistry, temperature, and fast-charge frequency.",
    equation: "SOH = current capacity / original capacity × 100%. Degradation per cycle increases with temperature (Arrhenius-inspired) and DC fast charge frequency.",
    component: BatteryHealthCalculator,
    related: [
      { title: "Calendar aging and cycle aging compared", href: "/blog/calendar-aging-vs-cycle-aging-ev-battery-intermediate" },
      { title: "Why EV batteries lose capacity over time", href: "/blog/ev-battery-aging-degradation-why-batteries-wear-out-basic" },
    ],
  },
};

const CALC_META: Record<string, { description: string; keywords: string }> = {
  "cooling-plate": {
    description: "Size EV battery cooling plate channels with Reynolds number, Nusselt number, pressure drop, and flow velocity calculations for liquid-cooled thermal management systems.",
    keywords: "battery cooling plate, cold plate design, liquid cooling EV, thermal management, cold plate sizing, immersion cooling, battery thermal",
  },
  "heat-generation": {
    description: "Estimate per-cell and pack heat load under continuous, pulse, and WLTC duty cycles for EV battery thermal analysis.",
    keywords: "battery heat generation, thermal load, WLTC cycle, EV battery temperature, cell heating, battery thermal analysis",
  },
  "bus-bar": {
    description: "Compute HV bus bar cross-section, resistance, power loss, thermal rise, and fuse sizing with copper vs aluminum comparison.",
    keywords: "bus bar calculator, HV bus bar, fuse sizing, copper bus bar, aluminum bus bar, power loss, thermal rise EV",
  },
  "pack-size": {
    description: "Design battery pack SxP architecture — estimate voltage, energy capacity, energy density, mass, and packaging dimensions.",
    keywords: "battery pack design, SxP configuration, EV battery architecture, pack voltage, energy density calculator, battery mass estimation",
  },
  "soc-estimator": {
    description: "Estimate battery state-of-charge from open-circuit voltage and temperature with chemistry-aware OCV-SOC curve fitting (LFP, NMC, NCA).",
    keywords: "SOC estimation, state of charge, OCV SOC curve, battery SOC calculator, LFP SOC, NMC SOC, BMS algorithm",
  },
  "charging-time": {
    description: "Estimate EV charging time over CC-CV phases using charger power limits and battery C-rate constraints.",
    keywords: "EV charging time, CC CV charging, fast charging calculator, DC fast charge, charging curve, battery C-rate, charging time estimator",
  },
  "range-estimator": {
    description: "Predict EV range across speeds from aerodynamic drag, rolling resistance, vehicle mass, and drivetrain efficiency.",
    keywords: "EV range calculator, electric vehicle range, range estimator, aero drag, rolling resistance, EV efficiency, range prediction",
  },
  "cell-comparison": {
    description: "Compare up to three battery cell candidates across energy density, power capability, cycle life, cost, and temperature range.",
    keywords: "battery cell comparison, cell selection, LFP vs NMC, energy density comparison, cycle life, battery cell datasheet",
  },
  "bms-window-checker": {
    description: "Validate cell voltage limits, pack series voltage window, and balancing start thresholds for BMS calibration.",
    keywords: "BMS voltage window, cell voltage limits, battery balancing, BMS calibration, pack voltage range, overvoltage undervoltage protection",
  },
  "ev-vs-petrol": {
    description: "Calculate 7-year total cost of ownership for EV vs petrol vehicle in India. Includes FAME-II subsidies, state electricity tariffs, break-even analysis, and CO₂ savings for 2W, 3W, Car, and SUV.",
    keywords: "EV vs petrol India, TCO calculator, EV total cost of ownership, break even EV India, FAME subsidy calculator, EV savings India",
  },
  "charging-cost-india": {
    description: "Calculate monthly EV charging cost in India by state. Compare home DISCOM tariffs vs public fast charger rates (ChargeZone, TATA Power, ATHER Grid). See savings vs petrol.",
    keywords: "EV charging cost India, DISCOM tariff, home charging cost, public EV charging India, per km cost EV India, EV vs petrol savings",
  },
  "fame-subsidy": {
    description: "Calculate FAME-II and PM E-DRIVE central subsidy + state top-up + road tax waiver for electric 2-wheelers, 3-wheelers, cars, buses, and trucks across all Indian states.",
    keywords: "FAME II subsidy calculator, PM E-DRIVE subsidy, EV subsidy India, electric scooter subsidy, state EV subsidy, road tax waiver EV India",
  },
  "ev-solar": {
    description: "Size a rooftop solar system to charge your EV in India. Calculate panels required, PM Surya Ghar subsidy, payback period, and seasonal generation across all Indian states.",
    keywords: "EV solar calculator India, rooftop solar for EV, PM Surya Ghar subsidy, solar EV charging, solar payback India, self-sufficiency EV solar",
  },
  "battery-health": {
    description: "Estimate current battery SOH and project degradation for LFP and NMC chemistries. Input cycles, temperature, and fast-charge frequency for a 10-year capacity forecast.",
    keywords: "battery health calculator, SOH estimator, EV battery degradation India, LFP NMC degradation, battery life calculator, EV battery replacement",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const calc = calculators[slug];
  if (!calc) return {};
  const meta = CALC_META[slug];
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://www.evpulse.co.in";
  return {
    title: slug === "bus-bar" ? "EV Busbar Calculator | Copper vs Aluminium Power Loss" : calc.title,
    description: meta?.description || calc.description,
    keywords: meta?.keywords || "EV battery calculator, engineering tool",
    alternates: { canonical: `${baseUrl}/calculators/${slug}` },
    openGraph: {
      title: `${calc.title} — EVPulse Calculator`,
      description: meta?.description || calc.description,
    },
  };
}

export const revalidate = 300;

export function generateStaticParams() {
  return [
    { slug: "cooling-plate" },
    { slug: "heat-generation" },
    { slug: "bus-bar" },
    { slug: "pack-size" },
    { slug: "soc-estimator" },
    { slug: "charging-time" },
    { slug: "range-estimator" },
    { slug: "cell-comparison" },
    { slug: "bms-window-checker" },
    { slug: "ev-vs-petrol" },
    { slug: "charging-cost-india" },
    { slug: "fame-subsidy" },
    { slug: "ev-solar" },
    { slug: "battery-health" },
  ];
}

export default async function CalculatorPage({ params }: Props) {
  const { slug } = await params;
  const calc = calculators[slug];

  if (!calc) {
    notFound();
  }

  const Component = calc.component;

  const webAppSchema = getWebApplicationSchema(slug, calc.title);
  const howToSchema = getHowToSchema(slug, calc.title);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: `${process.env.NEXT_PUBLIC_BASE_URL || "https://www.evpulse.co.in"}` },
    { name: "Calculators", url: `${process.env.NEXT_PUBLIC_BASE_URL || "https://www.evpulse.co.in"}/calculators` },
    { name: calc.title, url: `${process.env.NEXT_PUBLIC_BASE_URL || "https://www.evpulse.co.in"}/calculators/${slug}` },
  ]);

  const methodologyNotes: Record<string, string> = {
    "pack-size": "Uses basic electrical relationships: V_pack = S × V_cell, E_kWh = V_pack × P × Ah_cell / 1000. The weight range adds an illustrative 22–40% to total cell mass for pack hardware.",
    "heat-generation": "Based on Joule heating: P_heat = I² × R. Temperature rise uses lumped thermal capacity: ΔT = Q / (m × c_p). Duty cycles model continuous (1C), pulse (3C 10s), and WLTC-derived current profiles.",
    "cooling-plate": "Required flow uses the bulk heat balance with constant properties and a minimum modelled temperature rise of 1 K. Set the target above the inlet. The model uses Nu = 3.66 below Re 2,300 and Nu = 0.023 Re^0.8 Pr^0.4 otherwise. Treat the transition region and rectangular channel estimates as approximate. Pressure drop covers straight channels only. These results do not establish cell temperatures or pump suitability.",
    "bus-bar": "DC resistance: R = ρ × L / A. Self-heating: ΔT = P_loss × R_th. Fuse sizing follows IEC 60269 derating curves for continuous and pulsed DC loads.",
    "soc-estimator": "SOC is determined from OCV using chemistry-specific polynomial curve fits for LFP, NMC, and NCA. Temperature compensation applies Nernst-derived correction factors from -20°C to 60°C.",
    "charging-time": "CC phase: t_CC = (SOC_target - SOC_start) × E_pack / P_charger. CV taper uses exponential decay model fitted to typical Li-ion charge acceptance above 80% SOC.",
    "range-estimator": "Road load: P = ½ρC_dAv³ + mgC_rrv + ma. Drivetrain efficiency modeled as 0.85-0.92 depending on speed. MIDC and WLTC cycle energy computed by numerical integration.",
    "cell-comparison": "All metrics normalized to a 0-100 scale using min-max normalization per parameter. Weighted scoring allows user-defined importance for energy, power, life, cost, and temperature.",
    "bms-window-checker": "Pack voltage limits: V_pack,min = S × V_cell,min, V_pack,max = S × V_cell,max. Balancing thresholds set at configurable ΔV above min-cell voltage per industry best practices.",
    "ev-vs-petrol": "Annual EV fuel cost = (km × Wh/km / 1000) × ₹/kWh. Annual ICE fuel cost = (km / mileage) × ₹/L. Annual maintenance savings from average EV ₹1–5/km vs ICE ₹1.5–5.5/km data. Break-even = net EV price premium / total annual savings. CO₂ avoided uses India grid intensity of 710 gCO₂/kWh (CEA 2023) vs IPCC Tier 1 emission factors per fuel type.",
    "charging-cost-india": "State electricity tariffs sourced from respective DISCOM published rate schedules (domestic slab ≤200 units/month). Public EVSE rates based on operator-published tariffs for ChargeZone, TATA Power EZ Charge, and Ather Grid. Monthly kWh = distance × efficiency / 1000.",
    "fame-subsidy": "Central subsidy follows FAME-II Notification S.O. 1465(E) and PM E-DRIVE scheme guidelines. State subsidies based on published EV policies. Road tax waiver estimated at 5% of on-road price for states with full waiver. Actual amounts may vary; always verify with dealer and Ministry of Heavy Industries.",
    "ev-solar": "Solar generation: kWh/yr = kWp × peak sun hours/day × 365 × 0.80 (system efficiency). PM Surya Ghar subsidy: ₹78,000 for ≤3 kWp, ₹98,000 for 3–10 kWp (MNRE 2024). Payback = net system cost / annual savings. Seasonal generation uses sinusoidal irradiance model ±15% around annual mean.",
    "battery-health": "Capacity fade modeled as: SOH(n) = 100% - n × r_eff, where r_eff = r_base × T_factor × FC_factor. Temperature factor uses simplified Arrhenius scaling (factor 1.8 per 10°C above 35°C for LFP, 2.0 for NMC). Fast charge penalty adds 12% (weekly) or 25% (daily) to base degradation rate. Based on published cycle-life data from peer-reviewed studies on commercial Li-ion cells.",
  };

  return (
    <main className="page-main wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {howToSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
        />
      )}
      <section className="page-hero page-hero-center calc-page-hero">
        <p className="calc-breadcrumb">
          <Link href="/calculators">Calculators</Link> <span>&gt;</span> {calc.title}
        </p>
        <div className="hero-badge">TOOLS</div>
        <h1 className="page-title">{calc.title}</h1>
        <p className="page-subtitle">{calc.description}</p>
        <details className="calc-equation">
          <summary>How this works</summary>
          <pre>{calc.equation}</pre>
        </details>
        <details className="calc-methodology">
          <summary>Methodology</summary>
          <p>{methodologyNotes[slug] || "This calculator uses physics-based models derived from EV battery engineering first principles."}</p>
        </details>
      </section>

      <section className="calc-container calc-container-wide" aria-labelledby="calc-inputs-heading">
        <h2 id="calc-inputs-heading" className="sr-only">Calculator Inputs</h2>
        {slug === "cooling-plate" && (
          <p style={{ marginBottom: "1rem", lineHeight: 1.65 }}>
            <strong>Classroom challenge · </strong>
            <a style={{ textDecoration: "underline" }} href="/ev-coolant-flow-lab.html?utm_source=ev_tool&amp;utm_medium=onsite&amp;utm_campaign=coolant_lab_01">Can 8 L/min carry 6.5 kW?</a>{" "}
            <a style={{ textDecoration: "underline" }} href="/ev-coolant-flow-lab.html" download>Save the offline worksheet (HTML)</a>
          </p>
        )}
        <Component />
      </section>

      <Link className="ep-quiz-invite" href="/ev-quiz?utm_source=ev_tool&amp;utm_medium=onsite&amp;utm_campaign=ev_quiz_01">
        <strong>Test your EV maths.</strong> Five questions with worked answers
      </Link>
      <BriefBox placement="calculator" />
      {slug === "pack-size" && (
        <section className="panel" id="pack-class" aria-labelledby="pack-class-title" style={{ marginBlock: "2rem", lineHeight: 1.65 }}>
          <h2 id="pack-class-title">100S1P vs 50S2P — does doubling amp-hours double energy?</h2>
          <p>Use 100 identical 3.2 V, 280 Ah cells in each simulation. Before opening the models, predict which pack draws more current per cell at 32 kW.</p>
          <p style={{ marginBlock: 12 }}>
            <a style={{ textDecoration: "underline" }} href="/calculators/pack-size?s=100&amp;p=1&amp;cellv=3.2&amp;cap=280&amp;kw=32&amp;utm_source=ev_tool&amp;utm_medium=onsite&amp;utm_campaign=pack_class_01">Load 100S1P</a>
            {" · "}
            <a style={{ textDecoration: "underline" }} href="/calculators/pack-size?s=50&amp;p=2&amp;cellv=3.2&amp;cap=280&amp;kw=32&amp;utm_source=ev_tool&amp;utm_medium=onsite&amp;utm_campaign=pack_class_01">Load 50S2P</a>
          </p>
          <details>
            <summary>Check your answer and compare output cable losses</summary>
            <p>320 V × 280 Ah and 160 V × 560 Ah both give 89.6 kWh nominal. Dividing 32,000 W by each voltage gives 100 A and 200 A at the pack terminals. Two parallel paths share the second current equally in this model, so each cell carries 100 A in either layout.</p>
            <p>One output cable carries the full pack current. At a fixed 0.002 Ω its loss is 100² × 0.002 = 20 W or 200² × 0.002 = 80 W. Halve the load and those losses fall to 5 W and 20 W. These estimates ignore voltage sag and use nominal voltage at the pack terminals.</p>
            <p>Further reading — <a href="https://www.victronenergy.com/media/pg/The_Wiring_Unlimited_book/en/battery-bank-wiring.html">series and parallel connections</a> and <a href="https://openstax.org/books/university-physics-volume-2/pages/9-key-equations">electric power equations</a>.</p>
          </details>
          <p style={{ marginTop: 16 }}>Teaching this exercise? Import the file into your Moodle question bank using Moodle XML. It includes answers and feedback.</p>
          <a className="ep-download" href="/evpulse-pack-class.xml" download>Download four instructor questions (Moodle XML)</a>
        </section>
      )}
      {slug === "charging-cost-india" && (
        <section className="panel" aria-labelledby="home-charging-example" style={{ marginBlock: "2rem" }}>
          <h2 id="home-charging-example">How much does it cost to charge an EV for 100 km at home?</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center", marginTop: 16 }}>
            <div style={{ flex: "1 1 300px", lineHeight: 1.65 }}>
              <p>Suppose your EV uses 18 kWh from the battery over 100 km. If 90% of the energy drawn at home reaches the battery, replacing that energy takes 18 ÷ 0.90 = 20 kWh at the meter.</p>
              <p style={{ marginBlock: 16 }}>At an illustrative ₹8 per unit, 20 units cost ₹160, or <strong>₹1.60 per km</strong>. Fixed fees are excluded. Substitute your own electricity rate and consumption.</p>
              <p>If you already measured the energy at the wall, multiply those units directly by your tariff. Dividing by efficiency again would double-count <a href="https://www.energy.gov/cmei/vehicles/articles/fotw-1045-september-3-2018-77-82-energy-put-electric-car-used-move-car-down" style={{ textDecoration: "underline" }}>charging losses</a>.</p>
              <a className="ep-download" style={{ marginTop: 16 }} href="/ev-home-charging-cost-india-100-km.png" download>Download the 100 km cost chart (PNG)</a>
            </div>
            <Image src="/ev-home-charging-cost-india-100-km.png" unoptimized width={1080} height={1350}
              style={{ width: "min(100%, 400px)", height: "auto", marginInline: "auto" }}
              alt="Home EV charging cost in India for 100 km. Of 20 kWh billed, 18 kWh are stored and 2 kWh are lost. At ₹8 per unit the trip costs ₹160." />
          </div>
        </section>
      )}
      <section className="panel calc-related">
        <h2>Related Blogs</h2>
        <div className="calc-related-grid">
          {calc.related.map((item) => (
            <Link key={item.href} href={item.href} className="calc-related-link">
              {item.title}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
