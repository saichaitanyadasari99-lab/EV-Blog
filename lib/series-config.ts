export type SeriesEntry = {
  id: string;
  name: string;
  description: string;
  slugs: string[];
};

export const SERIES: SeriesEntry[] = [
  {
    id: "ev-charging",
    name: "EV Charging Infrastructure",
    description: "From basic plug types to ISO 15118 handshake — everything about charging EVs in India.",
    slugs: [
      "ev-charging-types-explained-basic",
      "ev-charging-ac-vs-dc-india-explained-basic",
      "india-ev-charging-standards-ccs2-bharat-dc001-intermediate",
      "dc-fast-charging-battery-degradation-india-advanced",
      "ccs2-iso-15118-plc-handshake-ev-charging-expert",
    ],
  },
  {
    id: "ev-motor-drivetrain",
    name: "EV Motor & Drivetrain",
    description: "How electric motors work, motor type comparisons, regenerative braking, and power electronics.",
    slugs: [
      "ev-motor-drivetrain-what-spins-inside-basic",
      "pmsm-vs-induction-vs-srm-ev-motor-comparison-intermediate",
      "regenerative-braking-physics-bms-india-traffic-advanced",
      "sic-igbt-inverter-ev-drivetrain-switching-losses-expert",
    ],
  },
  {
    id: "battery-pack-design",
    name: "Battery Pack Design",
    description: "Cell formats, pack architecture, balancing circuits, and thermal management engineering.",
    slugs: [
      "ev-battery-pack-not-bigger-phone-battery-basic",
      "prismatic-cylindrical-pouch-cell-format-pack-architecture-intermediate",
      "cell-balancing-passive-active-deep-dive-advanced",
      "pack-thermal-management-cooling-topologies-india-expert",
    ],
  },
  {
    id: "battery-aging",
    name: "Battery Aging & Degradation",
    description: "Why batteries wear out, calendar vs cycle aging, SEI growth, and lifetime modelling.",
    slugs: [
      "ev-battery-aging-degradation-why-batteries-wear-out-basic",
      "calendar-aging-vs-cycle-aging-ev-battery-intermediate",
      "sei-growth-lithium-loss-cathode-cracking-degradation-advanced",
      "battery-lifetime-modelling-empirical-physics-india-expert",
    ],
  },
  {
    id: "sodium-ion-batteries",
    name: "Sodium-Ion Batteries",
    description: "The emerging alternative to lithium — chemistry, cathode materials, manufacturing, and India's opportunity.",
    slugs: [
      "sodium-ion-batteries-explained-basic",
      "sodium-ion-vs-lfp-energy-density-cycle-life-intermediate",
      "sodium-ion-cathode-materials-layered-oxides-prussian-blue-advanced",
      "sodium-ion-manufacturing-india-supply-chain-expert",
    ],
  },
  {
    id: "thermal-runaway",
    name: "Thermal Runaway",
    description: "From triggers to propagation — how thermal runaway happens and how to stop it.",
    slugs: [
      "what-is-thermal-runaway-ev-battery-explained-beginners",
      "thermal-runaway-5-stages-bms-intermediate-guide",
      "thermal-runaway-mechanism-stages-detection-complete",
      "thermal-runaway-arc-testing-propagation-modelling-ais156-master",
    ],
  },
  {
    id: "solid-state-batteries",
    name: "Solid-State Batteries",
    description: "Solid electrolytes, dendrite suppression, manufacturing challenges, and 2030 cost roadmap.",
    slugs: [
      "solid-state-batteries-explained-basics",
      "solid-state-batteries-ionic-conductivity-interface-intermediate",
      "solid-state-batteries-dendrite-suppression-chemo-mechanical-advanced",
      "solid-state-batteries-manufacturing-cost-model-2030-timeline-expert",
    ],
  },
  {
    id: "bms-fundamentals",
    name: "BMS Fundamentals",
    description: "How a Battery Management System works — from basic protection to expert-level failure modes.",
    slugs: [
      "your-ev-has-a-brain-its-called-the-bms",
      "bms-algorithms-soc-balancing-protection-intermediate",
      "bms-failure-modes-real-world-expert",
    ],
  },
  {
    id: "soc-estimation",
    name: "SOC Estimation",
    description: "Coulomb counting, Kalman filters, EKF implementation — deep dive into state estimation for BMS.",
    slugs: [
      "ev-battery-percentage-wrong-coulomb-counting-explained-beginners",
      "coulomb-counting-drift-soc-error-bms-intermediate",
      "coulomb-counting-ocv-kalman-filter-bms-soc-architecture-expert",
      "soc-estimation-error-budget-ekf-implementation-indian-bms-master",
      "bms-design-uncertainty-parameter-estimation-master",
    ],
  },
];

export function getSeriesForSlug(slug: string): { series: SeriesEntry; partIndex: number } | null {
  for (const series of SERIES) {
    const idx = series.slugs.indexOf(slug);
    if (idx !== -1) {
      return { series, partIndex: idx };
    }
  }
  return null;
}
