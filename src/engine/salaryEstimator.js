import { 
  BASIC_SALARY_PERCENT, 
  HRA_METRO_PERCENT, 
  HRA_NON_METRO_PERCENT,
  PROFESSIONAL_TAX_DEFAULT,
  EPF_BASIC_CAP_MONTHLY,
  EPF_RATE
} from './constants.js';

export function estimateSalaryComponents(inputs) {
  // Annualize inputs
  const annualInHand = (inputs.monthlyInHand || 0) * 12;
  const annualBonus = inputs.annualBonus || 0;
  
  // Estimate EPF
  let epfAnnual = 0;
  if (inputs.hasEPF) {
    if (inputs.epfMonthlyDeduction && inputs.epfMonthlyDeduction > 0) {
      epfAnnual = inputs.epfMonthlyDeduction * 12;
    } else {
      // Default estimate based on typical cap
      epfAnnual = EPF_BASIC_CAP_MONTHLY * EPF_RATE * 12; // Usually 1800 * 12 = 21600
    }
  }

  // Estimate Professional Tax
  const profTaxAnnual = inputs.hasProfessionalTax ? PROFESSIONAL_TAX_DEFAULT : 0;

  // Calculate Gross Salary
  // Gross = In-hand + deductions taken out (EPF, Prof Tax) + Bonus
  // Note: TDS is not added back here as it's an advance tax, not part of CTC reconstruction
  const grossSalary = annualInHand + epfAnnual + profTaxAnnual + annualBonus;

  // Estimate Basic Salary
  const basicAnnual = grossSalary * BASIC_SALARY_PERCENT;

  // Estimate HRA Received (part of CTC)
  const hraReceived = inputs.isMetroCity 
    ? basicAnnual * HRA_METRO_PERCENT 
    : basicAnnual * HRA_NON_METRO_PERCENT;

  return {
    grossSalary,
    basicAnnual,
    hraReceived,
    epfAnnual,
    profTaxAnnual,
    annualBonus
  };
}
