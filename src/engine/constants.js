// constants.js — All tax rules for FY 2025-26 (AY 2026-27)
// Single source of truth. Do not hardcode these values elsewhere.

export const FY = "2025-26";
export const AY = "2026-27";

// ─── Standard Deductions ────────────────────────────────────────────────────
export const STANDARD_DEDUCTION_NEW = 75000;
export const STANDARD_DEDUCTION_OLD = 50000;

// ─── Section 87A Rebate ─────────────────────────────────────────────────────
export const REBATE_87A_NEW_LIMIT = 1200000;   // ₹12,00,000
export const REBATE_87A_NEW_MAX   = 60000;     // ₹60,000
export const REBATE_87A_OLD_LIMIT = 500000;    // ₹5,00,000
export const REBATE_87A_OLD_MAX   = 12500;     // ₹12,500

// Marginal relief alert range for new regime (missed 87A by a hair)
export const MARGINAL_RELIEF_NEW_UPPER = 1275000; // ₹12,75,000
// Marginal relief alert range for old regime
export const MARGINAL_RELIEF_OLD_UPPER = 550000;  // ₹5,50,000

// ─── Cess ────────────────────────────────────────────────────────────────────
export const CESS_RATE = 0.04; // 4% Health & Education Cess

// ─── Section 80C ─────────────────────────────────────────────────────────────
export const LIMIT_80C = 150000; // ₹1,50,000 combined cap

// ─── Section 80CCD ───────────────────────────────────────────────────────────
export const LIMIT_80CCD_1B      = 50000; // Additional NPS self (old regime only)
export const LIMIT_80CCD_2_RATE  = 0.14;  // Employer NPS cap: 14% of Basic+DA (both regimes)

// ─── Section 80D — Health Insurance ─────────────────────────────────────────
export const LIMIT_80D_SELF_BELOW60    = 25000;
export const LIMIT_80D_SELF_SENIOR     = 50000;  // self age ≥ 60
export const LIMIT_80D_PARENTS_BELOW60 = 25000;
export const LIMIT_80D_PARENTS_SENIOR  = 50000;  // parents age ≥ 60

// ─── Section 24(b) — Home Loan Interest ──────────────────────────────────────
export const LIMIT_24B_SELF_OCCUPIED = 200000; // ₹2,00,000 cap (old regime only)

// ─── Section 80EEA — Additional Home Loan Interest ──────────────────────────
export const LIMIT_80EEA = 150000; // ₹1,50,000 additional (old regime only)

// ─── Section 80TTA / 80TTB ───────────────────────────────────────────────────
export const LIMIT_80TTA = 10000; // Savings interest, below 60 (old regime only)
export const LIMIT_80TTB = 50000; // All deposit interest, 60+ (old regime only)

// ─── Professional Tax ─────────────────────────────────────────────────────────
export const PROFESSIONAL_TAX_DEFAULT = 2500; // ₹2,500/year max

// ─── Salary Structure Assumptions ────────────────────────────────────────────
export const BASIC_SALARY_PERCENT   = 0.40; // 40% of gross salary
export const HRA_METRO_PERCENT      = 0.50; // 50% of basic in metro
export const HRA_NON_METRO_PERCENT  = 0.40; // 40% of basic in non-metro
export const EPF_RATE               = 0.12; // 12% of basic
export const EPF_BASIC_CAP_MONTHLY  = 15000; // ₹15,000 basic cap for PF calc

// ─── Metro Cities (HRA) ───────────────────────────────────────────────────────
export const METRO_CITIES = ["Delhi", "Mumbai", "Kolkata", "Chennai"];

// ─── New Regime Tax Slabs (FY 2025-26) ───────────────────────────────────────
export const NEW_REGIME_SLABS = [
  { min: 0,       max: 400000,   rate: 0,    label: "₹0 – ₹4L"   },
  { min: 400000,  max: 800000,   rate: 0.05, label: "₹4L – ₹8L"  },
  { min: 800000,  max: 1200000,  rate: 0.10, label: "₹8L – ₹12L" },
  { min: 1200000, max: 1600000,  rate: 0.15, label: "₹12L – ₹16L"},
  { min: 1600000, max: 2000000,  rate: 0.20, label: "₹16L – ₹20L"},
  { min: 2000000, max: 2400000,  rate: 0.25, label: "₹20L – ₹24L"},
  { min: 2400000, max: Infinity, rate: 0.30, label: "Above ₹24L" },
];

// ─── Old Regime Tax Slabs — Below 60 ─────────────────────────────────────────
export const OLD_REGIME_SLABS_BELOW60 = [
  { min: 0,       max: 250000,   rate: 0,    label: "₹0 – ₹2.5L" },
  { min: 250000,  max: 500000,   rate: 0.05, label: "₹2.5L – ₹5L"},
  { min: 500000,  max: 1000000,  rate: 0.20, label: "₹5L – ₹10L" },
  { min: 1000000, max: Infinity, rate: 0.30, label: "Above ₹10L" },
];

// ─── Old Regime Tax Slabs — Senior Citizens (60–79) ──────────────────────────
export const OLD_REGIME_SLABS_SENIOR = [
  { min: 0,       max: 300000,   rate: 0,    label: "₹0 – ₹3L"   },
  { min: 300000,  max: 500000,   rate: 0.05, label: "₹3L – ₹5L"  },
  { min: 500000,  max: 1000000,  rate: 0.20, label: "₹5L – ₹10L" },
  { min: 1000000, max: Infinity, rate: 0.30, label: "Above ₹10L" },
];

// ─── Old Regime Tax Slabs — Super Senior Citizens (80+) ──────────────────────
export const OLD_REGIME_SLABS_SUPER_SENIOR = [
  { min: 0,       max: 500000,   rate: 0,    label: "₹0 – ₹5L"   },
  { min: 500000,  max: 1000000,  rate: 0.20, label: "₹5L – ₹10L" },
  { min: 1000000, max: Infinity, rate: 0.30, label: "Above ₹10L" },
];
