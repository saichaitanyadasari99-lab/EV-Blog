import { NewsletterForm } from "@/components/NewsletterForm";
import Image from "next/image";
import type { Metadata } from "next";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://www.evpulse.co.in";

const cardPath = "/evpulse-ais-156-vs-038.png";
const cardAlt = "Indian EV battery standards by vehicle category. L uses AIS-156, while M and N use AIS-038 Rev. 2.";

export const metadata: Metadata = {
  title: "AIS-156 vs AIS-038 | EV standards in India and worldwide",
  description:
    "Compare AIS-156 and AIS-038 Rev. 2 by vehicle category, download an EV club study card and explore Indian and international EV standards.",
  alternates: { canonical: `${baseUrl}/standards` },
  openGraph: {
    title: "AIS-156 or AIS-038 Rev. 2? An EV study card for L, M and N vehicles",
    url: `${baseUrl}/standards`,
    images: [{ url: `${baseUrl}${cardPath}`, width: 1080, height: 1350, alt: cardAlt }],
    description:
      "Which EV safety standard should you open first? Compare L, M and N vehicles with a free study card for engineering teams.",
  },
};

type Standard = {
  id: string;
  title: string;
  scope: string;
  latest: string;
  status: "Reference" | "Active" | "Withdrawn" | "Draft" | "Under Revision";
  applicability: string[];
};

type Section = {
  group: string;
  icon: string;
  color: string;
  description: string;
  standards: Standard[];
};

const SECTIONS: Section[] = [
  {
    group: "Indian Standards (AIS / IS / BIS)",
    icon: "🇮🇳",
    color: "brand",
    description:
      "Automotive Industry Standards (AIS) by CMVR-TSC and Bureau of Indian Standards (IS/BIS) codes governing EVs sold in India.",
    standards: [
      {
        id: "AIS-156",
        title: "L category electric vehicles",
        scope: "Part I covers electrical safety of the vehicle. Part II addresses the safety of the rechargeable electrical energy storage system (REESS).",
        latest: "ARAI catalogue · Sep 2025",
        status: "Reference",
        applicability: ["L","REESS"],
      },
      {
        id: "AIS-038 Rev. 2",
        title: "M and N category electric vehicles",
        scope: "Start here for electric power train safety and REESS safety in these vehicle categories. Confirm the applicable amendments for your particular vehicle.",
        latest: "ARAI catalogue · Sep 2025",
        status: "Reference",
        applicability: ["M","N","REESS"],
      },
      {
        id: "AIS-039 Rev. 1",
        title: "Electrical energy consumption",
        scope: "Identifies the measurement method for electrical energy consumption. For electric range, look up AIS-040 separately.",
        latest: "ARAI catalogue · Sep 2025",
        status: "Reference",
        applicability: ["Testing","Energy"],
      },
      {
        id: "AIS-048",
        title: "Traction battery safety",
        scope: "An earlier reference for traction battery safety. Check the vehicle category and applicable notifications before selecting a test programme.",
        latest: "ARAI catalogue · Sep 2025",
        status: "Reference",
        applicability: ["Battery","Historical"],
      },
      {
        id: "AIS-049 Rev. 1",
        title: "Type approval of electric power train vehicles",
        scope: "A starting point for the CMVR type approval process. Energy consumption and range have separate measurement documents.",
        latest: "ARAI catalogue · Sep 2025",
        status: "Reference",
        applicability: ["Type approval"],
      },
      {
        id: "AIS-052 Rev. 1",
        title: "Bus body design and approval",
        scope: "Covers bus body design and approval. For an electric bus, check electric power train safety separately.",
        latest: "ARAI catalogue · Sep 2025",
        status: "Reference",
        applicability: ["Bus"],
      },
      {
        id: "AIS-123 Part 3",
        title: "Electric propulsion retrofit kits",
        scope: "Covers type approval of electric propulsion kits for conversion. Check the relevant part for hybrid retrofits.",
        latest: "ARAI catalogue · Sep 2025",
        status: "Reference",
        applicability: ["Retrofit"],
      },
      {
        id: "AIS-138 Part 1",
        title: "Conductive AC charging",
        scope: "Covers conductive AC charging systems. For DC equipment, consult Part 2.",
        latest: "ARAI catalogue · Sep 2025",
        status: "Reference",
        applicability: ["Charging","AC"],
      },
      {
        id: "IS 17017 Part 1",
        title: "EV Charging Stations — General Requirements",
        scope:
          "BIS standard for public and semi-public EV charging station infrastructure: electrical safety, earthing, metering, payment interface, and site requirements.",
        latest: "2018 (under revision)",
        status: "Under Revision",
        applicability: ["Charging", "EVSE", "CPO"],
      },
      {
        id: "IS 16364",
        title: "Battery Packs for Electric Vehicles — Safety",
        scope:
          "Safety requirements for Li-ion battery packs in EVs covering mechanical, electrical, and thermal tests. Harmonised with IEC 62133 series.",
        latest: "2015 (Amendment 1 in 2019)",
        status: "Active",
        applicability: ["EV Battery", "2W", "Safety"],
      },
    ],
  },
  {
    group: "IEC Standards",
    icon: "⚡",
    color: "yellow",
    description:
      "International Electrotechnical Commission standards — globally adopted for EV batteries, charging infrastructure, and electrical safety.",
    standards: [
      {
        id: "IEC 62133-2",
        title: "Safety Requirements for Portable Li-Ion Cells & Batteries",
        scope:
          "Safety testing for secondary lithium cells and batteries in portable applications: mechanical, electrical, and environmental tests. Part 2 covers lithium systems specifically.",
        latest: "Edition 2 (2017)",
        status: "Active",
        applicability: ["Cell", "Pack", "Safety"],
      },
      {
        id: "IEC 62619",
        title: "Secondary Lithium Cells & Batteries — Safety for Stationary Applications",
        scope:
          "Safety requirements and tests for lithium cells in stationary (ESS) applications. Widely referenced for EV fleet depot storage systems.",
        latest: "Edition 1 (2017)",
        status: "Active",
        applicability: ["ESS", "Fleet", "Safety"],
      },
      {
        id: "IEC 62660-1",
        title: "Secondary Li-Ion Cells for EVs — Part 1: Performance",
        scope:
          "Characterisation and performance testing for cylindrical and prismatic Li-ion cells in EVs: capacity, rate capability, temperature range, and self-discharge.",
        latest: "Edition 2 (2018)",
        status: "Active",
        applicability: ["Cell", "Testing"],
      },
      {
        id: "IEC 62660-2",
        title: "Secondary Li-Ion Cells for EVs — Part 2: Reliability & Abuse",
        scope:
          "Cycle life, calendar life, and abuse testing (overcharge, over-discharge, external short, thermal shock) for EV cells. Baseline for BMS protection algorithm design.",
        latest: "Edition 2 (2018)",
        status: "Active",
        applicability: ["Cell", "BMS", "Testing"],
      },
      {
        id: "IEC 62660-3",
        title: "Secondary Li-Ion Cells for EVs — Part 3: Safety",
        scope:
          "Cell-level safety testing under abnormal conditions. Includes nail penetration, crush, overtemperature, and propagation risk assessment.",
        latest: "Edition 1 (2016)",
        status: "Active",
        applicability: ["Cell", "Safety"],
      },
      {
        id: "IEC 61851-1",
        title: "EV Conductive Charging — Part 1: General Requirements",
        scope:
          "Foundational standard for EV conductive charging. Defines Mode 1, 2, 3, and 4 charging modes; AC and DC supply equipment requirements; safety interlocks; pilot signal (CP/PP lines).",
        latest: "Edition 3 (2017)",
        status: "Active",
        applicability: ["Charging", "EVSE", "OBC"],
      },
      {
        id: "IEC 61851-21-2",
        title: "EV Conductive Charging — EMC Requirements for Off-Vehicle Charger",
        scope:
          "EMC requirements (conducted and radiated emissions, immunity) for DC off-board chargers (Modes 3 and 4). Critical for fast charger certification.",
        latest: "Edition 1 (2018)",
        status: "Active",
        applicability: ["DC Fast Charge", "EMC"],
      },
      {
        id: "IEC 62196-1",
        title: "Plugs, Sockets, Connectors — Part 1: General Requirements",
        scope:
          "General requirements for AC and DC conductive charging connectors: current ratings, temperature rise, contact resistance, mechanical endurance, and IP ratings.",
        latest: "Edition 3 (2014 + AMD1:2020)",
        status: "Active",
        applicability: ["Charging", "Connector"],
      },
      {
        id: "IEC 62196-2",
        title: "EV Connectors — Part 2: Dimensional Requirements (Type 1 & 2)",
        scope:
          "Dimensional and interface requirements for AC charging plugs: Type 1 (SAE J1772 single-phase), Type 2 (Mennekes, used in India/EU), and Type 3. Type 2 is India's mandated AC connector.",
        latest: "Edition 2 (2016)",
        status: "Active",
        applicability: ["Charging", "Connector", "India"],
      },
      {
        id: "IEC 62196-3",
        title: "EV Connectors — Part 3: CCS (DC Combo)",
        scope:
          "Dimensional specifications for DC combo connectors: CCS-1 (SAE), CCS-2 (European/India). CCS-2 is India's mandated DC fast charge connector as per AIS-138 / MoP advisory.",
        latest: "Edition 1 (2014 + AMD1:2018)",
        status: "Active",
        applicability: ["Charging", "DC Fast Charge", "India"],
      },
      {
        id: "IEC 63110",
        title: "Management of Used Batteries from EVs",
        scope:
          "Protocol for second-life battery assessment, repurposing for ESS, and end-of-life recycling. Relevant to India's Battery Waste Management Rules 2022.",
        latest: "Part 1 (2021), Part 2 (2021)",
        status: "Active",
        applicability: ["Battery Recycling", "Second Life"],
      },
    ],
  },
  {
    group: "ISO Standards",
    icon: "🌐",
    color: "purple",
    description:
      "International Organisation for Standardisation standards covering functional safety, battery testing, vehicle-to-grid communication, and environmental durability.",
    standards: [
      {
        id: "ISO 6469-1",
        title: "EVs Safety Specifications — Part 1: On-Board Energy Storage",
        scope:
          "Safety requirements for the on-board rechargeable energy storage system (REESS): protection against overcharge, thermal events, gas emissions, and mechanical integrity.",
        latest: "Edition 4 (2019)",
        status: "Active",
        applicability: ["EV Battery", "Pack", "Safety"],
      },
      {
        id: "ISO 6469-3",
        title: "EVs Safety Specifications — Part 3: Electrical Safety",
        scope:
          "Protection against electric shock from the HV system: galvanic isolation, IP requirements, service disconnect, post-crash isolation resistance (≥100 Ω/V).",
        latest: "Edition 3 (2021)",
        status: "Active",
        applicability: ["HV System", "Safety", "4W"],
      },
      {
        id: "ISO 12405-4",
        title: "Li-Ion Battery Pack & System — Part 4: Performance",
        scope:
          "Performance test procedures for battery packs and systems in EVs: capacity, energy, power capability, round-trip efficiency, and cold/hot temperature behaviour.",
        latest: "Edition 1 (2018)",
        status: "Active",
        applicability: ["Pack", "Testing"],
      },
      {
        id: "ISO 15118-1",
        title: "V2G Communication Interface — Part 1: General Information",
        scope:
          "Architecture and use cases for vehicle-to-grid (V2G) and vehicle-to-home (V2H) communication over PLC and wireless. Foundation for smart charging, V2G, and ISO 15118-20 (BPT).",
        latest: "Edition 2 (2019)",
        status: "Active",
        applicability: ["V2G", "Smart Charging", "Charging"],
      },
      {
        id: "ISO 15118-20",
        title: "V2G Communication — Part 20: 2nd Generation (AC/DC Bidirectional)",
        scope:
          "Extends ISO 15118-2 for bidirectional power transfer (BPT), wireless power transfer (WPT), and AUTOSAR-based security. Enables V2G, V2H, V2L use cases.",
        latest: "Edition 1 (2022)",
        status: "Active",
        applicability: ["V2G", "V2H", "V2L", "Smart Charging"],
      },
      {
        id: "ISO 17409",
        title: "Connection Means for Conductive Charging of Electrically Propelled Vehicles",
        scope:
          "System-level requirements for vehicle-side conductive charging hardware: inlet connector, interlock, on-board charger interface, and vehicle readiness signal.",
        latest: "Edition 2 (2020)",
        status: "Active",
        applicability: ["Charging", "OBC", "Connector"],
      },
      {
        id: "ISO 26262",
        title: "Functional Safety — Road Vehicles",
        scope:
          "Safety lifecycle for E/E systems in road vehicles. Defines ASIL levels (A–D) for hazard classification and safety goals. BMS, HV contactor control, and thermal runaway detection systems typically target ASIL B/C.",
        latest: "Edition 2 (2018) — 12 parts",
        status: "Active",
        applicability: ["BMS", "Safety", "ASIL", "4W"],
      },
      {
        id: "ISO 21782",
        title: "Electric Vehicle Energy Performance Tests",
        scope:
          "Standardised test procedures for EV performance: acceleration, top speed, range, energy consumption on standardised drive cycles including WLTP, NEDC, and Indian MIDC.",
        latest: "Parts 1–4 (2022–2023)",
        status: "Active",
        applicability: ["Performance", "Testing", "Range"],
      },
      {
        id: "ISO 16750",
        title: "Environmental Conditions for Electrical/Electronic Equipment in Road Vehicles",
        scope:
          "Environmental stress tests for automotive E/E components: temperature cycling, humidity, vibration, salt spray, dust ingress. Required for BMS hardware qualification.",
        latest: "Parts 1–5, Edition 2–4",
        status: "Active",
        applicability: ["BMS", "Electronics", "Qualification"],
      },
      {
        id: "ISO/PAS 19363",
        title: "Wireless Power Transfer for EVs — Safety and Interoperability",
        scope:
          "Safety and interoperability requirements for wireless inductive charging systems. Basis for SAE J2954 and future OEM wireless charging specifications.",
        latest: "Edition 1 (2017)",
        status: "Active",
        applicability: ["Wireless Charging", "Safety"],
      },
    ],
  },
  {
    group: "UN ECE Regulations",
    icon: "🏛",
    color: "orange",
    description:
      "United Nations Economic Commission for Europe vehicle regulations. UN ECE R100 is the key global homologation standard for BEVs.",
    standards: [
      {
        id: "UN ECE R100 Rev 3",
        title: "Approval of Vehicles with Respect to Specific Requirements for the Electric Power Train",
        scope:
          "Homologation regulation for battery-powered vehicles. Part I: electrical safety (isolation resistance, IP, service disconnect). Part II: battery pack safety — overcharge, over-discharge, external short, crush, thermal shock, vibration, fire resistance, and thermal runaway communication. India aligns type approval to AIS-038 which harmonises with R100 Rev 3.",
        latest: "Revision 3 (2022) — Supplement 3",
        status: "Active",
        applicability: ["4W", "Safety", "Type Approval", "India"],
      },
      {
        id: "UN 38.3",
        title: "Transport of Dangerous Goods — Lithium Batteries Testing",
        scope:
          "Mandatory pre-shipment testing for Li-ion and Li-metal batteries transported by air, sea, or land. Tests: altitude simulation, thermal, vibration, shock, external short, impact/crush, overcharge, forced discharge. Required for all cells sold globally.",
        latest: "Amendment 38 (7th revised edition, 2019)",
        status: "Active",
        applicability: ["Cell", "Pack", "Logistics", "Export"],
      },
      {
        id: "UN ECE R136",
        title: "Approval of L-Category Vehicles with Respect to the Electric Power Train",
        scope:
          "Equivalent of R100 for L-category (2W, 3W) EVs. Covers electrical safety, battery safety, IP ratings, and isolation resistance for electric two-wheelers and three-wheelers — directly applicable to Indian EV 2W/3W type approval.",
        latest: "Revision 1 (2022)",
        status: "Active",
        applicability: ["2W", "3W", "Safety", "India"],
      },
      {
        id: "UN ECE R10 Rev 5",
        title: "EMC Requirements for Vehicles, Components, and Separate Technical Units",
        scope:
          "EMC approval regulation for vehicles and EV charging equipment. Covers conducted and radiated emissions from the vehicle and charging system. Relevant for EV inverters, DC-DC converters, and on-board chargers.",
        latest: "Revision 5 (2014) + Amend 3 (2022)",
        status: "Active",
        applicability: ["EMC", "OBC", "Inverter"],
      },
    ],
  },
  {
    group: "SAE Standards (USA / Global)",
    icon: "🚗",
    color: "green",
    description:
      "SAE International (Society of Automotive Engineers) standards widely adopted globally for EV charging connectors, battery abuse testing, and system design.",
    standards: [
      {
        id: "SAE J1772",
        title: "EV and PHEV Conductive Charge Coupler",
        scope:
          "Defines the North American Type 1 AC charging connector (Level 1 at 120V/16A, Level 2 at 240V/80A) and pilot signal (CP/PP) protocol. Also defines CCS-1 DC combo connector integrated with Type 1 for fast charging.",
        latest: "Rev 2017-10",
        status: "Active",
        applicability: ["Charging", "Connector", "USA"],
      },
      {
        id: "SAE J2464",
        title: "EV and HEV Rechargeable Energy Storage System (RESS) Safety and Abuse Testing",
        scope:
          "Abuse test matrix for battery packs: mechanical (crush, penetration, immersion), electrical (overcharge, over-discharge, external short), and thermal (oven exposure, fire) tests. Reference for AIS-156 and IEC 62660-3.",
        latest: "Rev 2009-11",
        status: "Active",
        applicability: ["Pack", "Safety", "Abuse Testing"],
      },
      {
        id: "SAE J2954",
        title: "Wireless Power Transfer for Light-Duty Plug-In / BEVs",
        scope:
          "Interoperability and safety requirements for wireless inductive charging at power classes WPT1 (3.7 kW), WPT2 (7.7 kW), WPT3 (11.1 kW) and WPT4 (22 kW). Defines alignment tolerance, efficiency requirements, and EMF exposure limits.",
        latest: "Rev A (2020)",
        status: "Active",
        applicability: ["Wireless Charging", "Interoperability"],
      },
      {
        id: "SAE J3068",
        title: "Electric Vehicle Power Transfer Using a Three-Phase Capable Coupler",
        scope:
          "Three-phase AC charging connector (Type 2 equivalent) and control pilot protocol for North America — enables 19.2 kW and 80 kW three-phase AC charging. Emerging adoption in commercial EVs.",
        latest: "Rev 2018-11",
        status: "Active",
        applicability: ["Charging", "Connector", "3-Phase"],
      },
      {
        id: "SAE J2293",
        title: "Energy Transfer System for EVs",
        scope:
          "System architecture and requirements for EV energy transfer: power quality, communication, and safety interlocks between EVSE and on-board charger. Foundation document for Level 1/2 charging systems.",
        latest: "Parts 1 & 2 (Rev 2008)",
        status: "Active",
        applicability: ["Charging", "OBC", "System Design"],
      },
    ],
  },
  {
    group: "Charging Protocols & Industry Specs",
    icon: "🔌",
    color: "brand",
    description:
      "Industry-defined charging protocols and interoperability specifications used by charge point operators (CPOs) and EV manufacturers.",
    standards: [
      {
        id: "CCS (Type 2 / CCS-2)",
        title: "Combined Charging System — IEC 62196-3 Type 2 Combo",
        scope:
          "Combined AC+DC connector integrating Type 2 AC pins with two additional DC pins. Supports AC up to 43 kW and DC up to 350 kW. India mandated CCS-2 as the standard DC fast charging connector per MoP advisory (2019). Power and communication protocol defined by CharIN consortium.",
        latest: "CharIN CCS Spec v1.3 (2023)",
        status: "Active",
        applicability: ["DC Fast Charge", "India", "4W"],
      },
      {
        id: "CHAdeMO 3.0",
        title: "CHAdeMO DC Fast Charging Protocol",
        scope:
          "Japanese DC fast charging connector and communication protocol. Versions 1.x: up to 62.5 kW. Version 2.0: 400 kW. Version 3.0 (ChaoJi): up to 900 kW with bidirectional V2G. Supported by Toyota, Nissan, and some Chinese OEMs.",
        latest: "CHAdeMO 3.0 / ChaoJi (2021)",
        status: "Active",
        applicability: ["DC Fast Charge", "V2G", "Japan"],
      },
      {
        id: "GB/T 20234",
        title: "Connection Device for EV Conductive Charging (China Standard)",
        scope:
          "Chinese national standard for AC (GB/T 20234.2) and DC (GB/T 20234.3) charging connectors. GB/T DC is China's mandated fast-charge connector. Increasingly relevant as Chinese EVs (BYD, SAIC-MG, TATA tie-ups) enter India.",
        latest: "GB/T 20234.3-2015 + AMD1:2021",
        status: "Active",
        applicability: ["DC Fast Charge", "China", "India"],
      },
      {
        id: "OCPP 2.0.1",
        title: "Open Charge Point Protocol",
        scope:
          "Communication protocol between charge point hardware (CP) and charge management system (CSMS / back-end). OCPP 2.0.1 adds smart charging profiles, ISO 15118 Plug & Charge integration, device management, and security. Mandatory for FAME-II compliant public chargers in India.",
        latest: "OCPP 2.0.1 (2020)",
        status: "Active",
        applicability: ["Charging", "CPO", "Smart Charging", "India"],
      },
      {
        id: "OCPI 2.2.1",
        title: "Open Charge Point Interface (Roaming Protocol)",
        scope:
          "REST-based protocol enabling EV charging roaming across multiple CPO networks. Allows drivers to authenticate and pay at any OCPI-enabled charge point. Used by India's ChargeGrid, TATA Power EZ Charge, ChargeZone for roaming.",
        latest: "OCPI 2.2.1 (2021)",
        status: "Active",
        applicability: ["Charging", "CPO", "Roaming"],
      },
      {
        id: "ISO 15118-2 / Plug & Charge",
        title: "Plug & Charge (PnC) — Vehicle-to-SECC Communication",
        scope:
          "Enables automatic authentication and billing without RFID or app — the car identifies itself to the charger over PLC (HomePlug GreenPHY) and authorises charging via PKI certificates. Deployed by Porsche, BMW, and VW. India adoption expected post-2025.",
        latest: "Edition 2 (2014) + corrigendum",
        status: "Active",
        applicability: ["Charging", "Smart Charging", "V2G"],
      },
    ],
  },
  {
    group: "Indian Policy & Regulations",
    icon: "📋",
    color: "amber",
    description:
      "Key Government of India notifications, policies, and CMVR rules governing EV manufacturing, safety, subsidies, and charging infrastructure.",
    standards: [
      {
        id: "CMVR Rule 126",
        title: "Central Motor Vehicles Rules — EV Type Approval",
        scope:
          "Check the current Central Motor Vehicles Rules and applicable notifications for prototype testing and the approval route for the vehicle.",
        latest: "CMVR Rule 126",
        status: "Reference",
        applicability: ["Type Approval", "India", "2W", "3W", "4W"],
      },
      {
        id: "PM E-DRIVE Scheme",
        title: "PM Electric Drive Revolution in Innovative Vehicle Enhancement",
        scope:
          "Successor to FAME-II. ₹10,900 Cr scheme (2024–2026) for EV subsidies across 2W (₹10,000/kWh, cap ₹40,000), e-buses, and charging infrastructure. Replaces FAME-II Phase-II for private EVs.",
        latest: "Notified Sept 2024",
        status: "Active",
        applicability: ["Subsidy", "India", "2W", "Bus"],
      },
      {
        id: "Battery Waste Management Rules 2022",
        title: "Battery Waste Management Rules — EPR for EV Batteries",
        scope:
          "Extended Producer Responsibility (EPR) framework requiring EV manufacturers and importers to ensure collection and recycling of battery waste. Recyclers must hold BIS certification. Targets: 70% collection by 2026.",
        latest: "MoEFCC Notification (Aug 2022)",
        status: "Active",
        applicability: ["Battery Recycling", "EPR", "India"],
      },
      {
        id: "MoP Charging Infrastructure Guidelines",
        title: "Ministry of Power — EV Charging Infrastructure Guidelines",
        scope:
          "Mandates CCS-2 as India's DC fast-charge standard; Bharat AC-001 (15A domestic socket), Bharat AC-001 Type-2 (32A 3-phase), and Bharat DC-001 (15 kW) as public charging standards. Latest revision adds V2G readiness requirements.",
        latest: "Revised Consolidated Guidelines (Jan 2022)",
        status: "Active",
        applicability: ["Charging", "EVSE", "CPO", "India"],
      },
      {
        id: "AIS-138 Part 2",
        title: "Conductive DC charging",
        scope: "Covers conductive DC charging systems. Check the equipment and vehicle interface against the applicable edition.",
        latest: "ARAI catalogue · Sep 2025",
        status: "Reference",
        applicability: ["Charging","DC"],
      },
    ],
  },
];

const STATUS_STYLE: Record<Standard["status"], { bg: string; color: string }> = {
  Reference:      { bg: "rgba(80,150,200,0.12)", color: "inherit" },
  Active:         { bg: "rgba(0,214,143,0.12)",  color: "#00d68f" },
  Withdrawn:      { bg: "rgba(255,69,69,0.12)",  color: "#ff4545" },
  Draft:          { bg: "rgba(255,214,10,0.12)", color: "#ffd60a" },
  "Under Revision":{ bg: "rgba(155,109,255,0.12)", color: "#9b6dff" },
};

export default function StandardsPage() {
  return (
    <main className="page-main wrapper">
      {/* Hero */}
      <section className="page-hero page-hero-center">
        <div className="hero-badge">REFERENCE</div>
        <h1 className="page-title">EV Standards Reference</h1>
        <p className="page-subtitle">
          A study guide to Indian and international EV standards. Check current editions and official notifications before compliance work.
        </p>
      </section>

      {/* Quick-nav pills */}
      <div className="std-nav">
        {SECTIONS.map((s) => (
          <a key={s.group} href={`#${s.group.replace(/\W+/g, "-").toLowerCase()}`} className="std-nav-pill">
            <span>{s.icon}</span> {s.group.split("(")[0].trim()}
          </a>
        ))}
      </div>

      <section className="panel" id="ais-study-card" aria-labelledby="ais-study-title" style={{padding:"clamp(1rem,3vw,2rem)", margin:"1rem 0", lineHeight:1.6}}>
        <h2 id="ais-study-title" style={{fontSize:"clamp(1.2rem,3vw,1.6rem)", fontWeight:700}}>AIS-156 vs AIS-038 Rev. 2</h2>
        <p>Which safety document would you open for an L5 electric three-wheeler and an N1 goods van that use the same cell chemistry?</p>
        <details style={{margin:"0.8rem 0"}}>
          <summary style={{cursor:"pointer", fontWeight:600}}>Reveal the answer and preview the study card</summary>
          <p>Start with <strong>AIS-156 for L5</strong> and <strong>AIS-038 Rev. 2 for N1</strong>. An M1 passenger car also points to AIS-038 Rev. 2. Use the vehicle’s documented category to pick the starting reference. Cell chemistry alone cannot tell you which standard applies.</p>
          <figure style={{ margin: "1rem 0", maxWidth: 440 }}>
            <a href={cardPath} aria-label="Open the full-size AIS study card">
              <Image unoptimized src={cardPath} width={1080} height={1350} alt={cardAlt}
                style={{ display: "block", width: "100%", height: "auto", borderRadius: 12 }} />
            </a>
            <figcaption style={{ marginTop: "0.5rem" }}>
              Try one more round. Replace the goods van with an M1 passenger car. Does the starting standard change?{" "}
              <a style={{ textDecoration: "underline" }} href="/blog/ais-156">Check the worked example</a>.
            </figcaption>
          </figure>
        </details>
        <div style={{display:"flex", gap:"0.75rem", flexWrap:"wrap", marginBottom:"0.8rem"}}>
          <a className="std-nav-pill" href={cardPath} download="EVPulse-AIS-study-card.png">Save the team card (PNG)</a>
          <a className="std-nav-pill" href="/ev-quiz?utm_source=ev_tool&amp;utm_medium=onsite&amp;utm_campaign=ev_quiz_01&amp;utm_content=ais_reference">Try 5 EV questions</a>
        </div>
        <p>Pass the card to a classmate or project it in the lab. Scan its QR code for the battery and charging quiz. No sign-up needed.</p>
        <p style={{fontSize:"0.9rem", marginTop:"0.7rem"}}>Check the sources in the{" "}
          <a style={{textDecoration:"underline"}} href="https://hmr.araiindia.com/api/AISFiles/0_List_of_AIS_published-23_09_2025_b1a1420c-f80f-4c08-aea3-32d1509c2345.pdf">ARAI catalogue</a>,{" "}
          <a style={{textDecoration:"underline"}} href="https://hmr.araiindia.com/Control/AIS/1122018124347PMAIS-053_7amds_and_Corri_1.PDF">vehicle category definitions</a> and{" "}
          <a style={{textDecoration:"underline"}} href="https://cms.araiindia.com/MediaFiles/ARAI-Update_Q1_202122_11677.pdf#page=4">ARAI battery safety overview</a>.
        </p>
      </section>

      <aside className="ep-brief" aria-labelledby="standards-brief-title">
        <div>
          <strong className="ep-kicker">EVPulse Weekly Brief</strong>
          <h2 id="standards-brief-title">Could you spot the exception in a battery safety checklist?</h2>
          <p>Get one EV engineering question and a worked answer by email each week. Free to join.</p>
          <a href="/blog/ais-156">Preview the AIS-156 example →</a>
        </div>
        <NewsletterForm placement="standards" />
      </aside>

      {/* Sections */}
      {SECTIONS.map((section) => (
        <section
          key={section.group}
          id={section.group.replace(/\W+/g, "-").toLowerCase()}
          className="std-section"
        >
          <div className="std-section-header">
            <span className="std-section-icon">{section.icon}</span>
            <div>
              <h2 className="std-section-title">{section.group}</h2>
              <p className="std-section-desc">{section.description}</p>
            </div>
          </div>

          <div className="std-cards">
            {section.standards.map((std) => (
              <div key={std.id} className="std-card" data-status={std.status}>
                <div className="std-card-header">
                  <div className="std-id">{std.id}</div>
                  <span
                    className="std-status"
                    style={{ background: STATUS_STYLE[std.status].bg, color: STATUS_STYLE[std.status].color }}
                  >
                    {std.status}
                  </span>
                </div>
                <div className="std-title">{std.title}</div>
                <p className="std-scope">{std.scope}</p>
                <div className="std-footer">
                  <div className="std-latest">
                    <span className="std-latest-label">{std.status === "Reference" ? "Source" : "Edition"}</span>
                    <span className="std-latest-val">{std.latest}</span>
                  </div>
                  <div className="std-tags">
                    {std.applicability.map((tag) => (
                      <span key={tag} className="std-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      {/* Disclaimer */}
      <div className="std-disclaimer">
        <strong>Disclaimer:</strong> Standards evolve continuously. Always verify the current edition and amendments through the issuing body (BIS, IEC, ISO, SAE, CMVR-TSC) before use in engineering or compliance work. This reference is for educational purposes only.
      </div>
    </main>
  );
}
