export type LearningPath = {
  slug: string;
  title: string;
  description: string;
  icon: string;
  estimatedHours: number;
  articleSlugs: string[];
};

export const LEARNING_PATHS: LearningPath[] = [
  {
    slug: "bms-engineer",
    title: "BMS Engineer",
    description: "Master battery management systems from protection circuits to advanced Kalman filter SOC estimation. Build the skills to design BMS firmware for Indian EV packs.",
    icon: "⚡",
    estimatedHours: 12,
    articleSlugs: [
      "your-ev-has-a-brain-its-called-the-bms",
      "ev-battery-percentage-wrong-coulomb-counting-explained-beginners",
      "bms-algorithms-soc-balancing-protection-intermediate",
      "coulomb-counting-drift-soc-error-bms-intermediate",
      "bms-failure-modes-real-world-expert",
      "coulomb-counting-ocv-kalman-filter-bms-soc-architecture-expert",
      "soc-estimation-error-budget-ekf-implementation-indian-bms-master",
      "bms-design-uncertainty-parameter-estimation-master",
    ],
  },
  {
    slug: "battery-chemist",
    title: "Battery Chemist",
    description: "Understand lithium-ion cell chemistry, aging mechanisms, cathode materials, and emerging sodium-ion technology. Essential for cell selection, qualification, and lifetime analysis.",
    icon: "🔬",
    estimatedHours: 10,
    articleSlugs: [
      "ev-battery-aging-degradation-why-batteries-wear-out-basic",
      "calendar-aging-vs-cycle-aging-ev-battery-intermediate",
      "nmc-stoichiometry-811-622-532-explained",
      "nmc-vs-lfp-commercial-ev-pack-engineering",
      "sei-growth-lithium-loss-cathode-cracking-degradation-advanced",
      "sodium-ion-batteries-explained-basic",
      "sodium-ion-vs-lfp-energy-density-cycle-life-intermediate",
      "sodium-ion-cathode-materials-layered-oxides-prussian-blue-advanced",
      "battery-lifetime-modelling-empirical-physics-india-expert",
    ],
  },
  {
    slug: "ev-systems-engineer",
    title: "EV Systems Engineer",
    description: "Understand the full EV powertrain — from motor selection and pack architecture to charging standards and vehicle dynamics. The generalist path for EV engineers.",
    icon: "🚗",
    estimatedHours: 11,
    articleSlugs: [
      "ev-motor-drivetrain-what-spins-inside-basic",
      "your-ev-has-a-brain-its-called-the-bms",
      "ev-battery-pack-not-bigger-phone-battery-basic",
      "pmsm-vs-induction-vs-srm-ev-motor-comparison-intermediate",
      "prismatic-cylindrical-pouch-cell-format-pack-architecture-intermediate",
      "bms-algorithms-soc-balancing-protection-intermediate",
      "regenerative-braking-physics-bms-india-traffic-advanced",
      "sic-igbt-inverter-ev-drivetrain-switching-losses-expert",
    ],
  },
  {
    slug: "thermal-engineer",
    title: "Thermal Engineer",
    description: "Deep dive into battery thermal management, heat generation physics, cooling topologies, and thermal runaway — from mechanism to AIS-156 compliance.",
    icon: "🌡️",
    estimatedHours: 9,
    articleSlugs: [
      "what-is-thermal-runaway-ev-battery-explained-beginners",
      "heat-generation-lithium-ion-cells-and-pack",
      "thermal-runaway-5-stages-bms-intermediate-guide",
      "pack-thermal-management-cooling-topologies-india-expert",
      "thermal-runaway-mechanism-stages-detection-complete",
      "thermal-runaway-arc-testing-propagation-modelling-ais156-master",
    ],
  },
  {
    slug: "charging-infrastructure",
    title: "Charging Infrastructure",
    description: "Learn the full charging stack — from AC charger basics to DC fast charging standards, Bharat DC-001, CCS2, and the ISO 15118 smart charging protocol.",
    icon: "🔌",
    estimatedHours: 7,
    articleSlugs: [
      "ev-charging-types-explained-basic",
      "ev-charging-ac-vs-dc-india-explained-basic",
      "india-ev-charging-standards-ccs2-bharat-dc001-intermediate",
      "why-indias-public-ev-charging-is-broken-and-what-can-actually-fix-it",
      "dc-fast-charging-battery-degradation-india-advanced",
      "ccs2-iso-15118-plc-handshake-ev-charging-expert",
    ],
  },
];
