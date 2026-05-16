import { STANDARD_DEDUCTION_NEW, STANDARD_DEDUCTION_OLD, CESS_RATE } from './constants.js';
import { estimateSalaryComponents } from './salaryEstimator.js';
import { applyNewSlabs } from './newRegimeSlabs.js';
import { applyOldSlabs } from './oldRegimeSlabs.js';
import { calculateHRAExemption } from './hraCalculator.js';
import { 
  calculate80C, 
  calculate80CCD1B, 
  calculate80CCD2, 
  calculate80D, 
  calculate24b, 
  calculate80EEA, 
  calculate80TTA_TTB 
} from './deductions.js';
import { calculate87ARebate, checkMarginalRelief } from './rebate87A.js';
import { generateSuggestions } from './suggestions.js';

export function calculateTax(inputs) {
  // 1. Estimate Salary Components
  const { 
    grossSalary, 
    basicAnnual, 
    hraReceived, 
    epfAnnual, 
    profTaxAnnual 
  } = estimateSalaryComponents(inputs);

  // 2. Prepare Shared Deductions
  const employerNPS = calculate80CCD2(inputs.npsEmployerMonthly, basicAnnual, inputs.npsEmployerContributes);

  // ==========================================
  // NEW REGIME
  // ==========================================
  const newRegime = {
    grossSalary,
    standardDeduction: STANDARD_DEDUCTION_NEW,
    employerNPS
  };

  let newTaxableIncome = grossSalary - STANDARD_DEDUCTION_NEW - employerNPS;
  newRegime.taxableIncome = Math.max(0, newTaxableIncome);

  const newSlabsCalc = applyNewSlabs(newRegime.taxableIncome);
  newRegime.taxBeforeRebate = newSlabsCalc.taxBeforeRebate;
  newRegime.slabBreakdown = newSlabsCalc.slabBreakdown;

  newRegime.rebate87A = calculate87ARebate(newRegime.taxableIncome, newRegime.taxBeforeRebate, 'new');
  newRegime.taxAfterRebate = Math.max(0, newRegime.taxBeforeRebate - newRegime.rebate87A);
  newRegime.cess = newRegime.taxAfterRebate * CESS_RATE;
  newRegime.totalTax = newRegime.taxAfterRebate + newRegime.cess;

  // ==========================================
  // OLD REGIME
  // ==========================================
  const oldRegime = {
    grossSalary,
    standardDeduction: STANDARD_DEDUCTION_OLD,
    professionalTax: profTaxAnnual
  };

  // HRA Exemption
  oldRegime.exemptHRA = calculateHRAExemption(
    (inputs.monthlyRent || 0) * 12, 
    basicAnnual, 
    inputs.isMetroCity, 
    hraReceived
  );

  oldRegime.grossTotalIncome = grossSalary - oldRegime.exemptHRA - STANDARD_DEDUCTION_OLD;

  // Deductions
  const section80C = calculate80C(epfAnnual, inputs.investments80C);
  const section80CCD1B = calculate80CCD1B(inputs.npsSelfContribution);
  const section80D = calculate80D(inputs.healthInsuranceSelf, inputs.healthInsuranceParents, inputs.ageGroup, inputs.parentsAreSenior);
  const section24b = calculate24b(inputs.homeLoanInterestAnnual, inputs.hasHomeLoan);
  const section80EEA = calculate80EEA(inputs.homeLoanInterestAnnual, inputs.hasHomeLoan, inputs.isFirstTimeBuyer2019to2022);
  const section80TTA_TTB = calculate80TTA_TTB(inputs.savingsAccountInterest, inputs.fdInterest, inputs.ageGroup);

  oldRegime.deductions = {
    section80C,
    section80CCD1B,
    section80CCD2: employerNPS,
    section80D,
    section24b,
    section80EEA,
    section80TTA_TTB,
    professionalTax: profTaxAnnual
  };

  const totalDeductions = section80C.amount + section80CCD1B + employerNPS + 
                          section80D.total + section24b + section80EEA + 
                          section80TTA_TTB + profTaxAnnual;
  
  oldRegime.totalDeductions = totalDeductions;
  oldRegime.taxableIncome = Math.max(0, oldRegime.grossTotalIncome - totalDeductions);

  const oldSlabsCalc = applyOldSlabs(oldRegime.taxableIncome, inputs.ageGroup);
  oldRegime.taxBeforeRebate = oldSlabsCalc.taxBeforeRebate;
  oldRegime.slabBreakdown = oldSlabsCalc.slabBreakdown;

  oldRegime.rebate87A = calculate87ARebate(oldRegime.taxableIncome, oldRegime.taxBeforeRebate, 'old');
  oldRegime.taxAfterRebate = Math.max(0, oldRegime.taxBeforeRebate - oldRegime.rebate87A);
  oldRegime.cess = oldRegime.taxAfterRebate * CESS_RATE;
  oldRegime.totalTax = oldRegime.taxAfterRebate + oldRegime.cess;

  // ==========================================
  // RECOMMENDATION & FINAL RESULT
  // ==========================================
  const recommendation = {};
  if (newRegime.totalTax < oldRegime.totalTax) {
    recommendation.betterRegime = 'new';
    recommendation.savingsAmount = oldRegime.totalTax - newRegime.totalTax;
  } else {
    recommendation.betterRegime = 'old';
    recommendation.savingsAmount = newRegime.totalTax - oldRegime.totalTax;
  }

  // Marginal Relief Check
  const newReliefCheck = checkMarginalRelief(newRegime.taxableIncome, 'new');
  if (newReliefCheck.hasReliefAlert) {
    recommendation.marginalReliefAlert = true;
    recommendation.marginalReliefAmount = newReliefCheck.reliefAmount;
    recommendation.marginalReliefRegime = 'new';
  } else {
    const oldReliefCheck = checkMarginalRelief(oldRegime.taxableIncome, 'old');
    if (oldReliefCheck.hasReliefAlert) {
      recommendation.marginalReliefAlert = true;
      recommendation.marginalReliefAmount = oldReliefCheck.reliefAmount;
      recommendation.marginalReliefRegime = 'old';
    } else {
      recommendation.marginalReliefAlert = false;
    }
  }

  const results = { oldRegime, newRegime, recommendation };
  
  // Attach suggestions based on results
  results.suggestions = generateSuggestions(inputs, results);

  return results;
}

// Expose to window for console testing in Phase 2
if (typeof window !== 'undefined') {
  window.calculateTax = calculateTax;
}
