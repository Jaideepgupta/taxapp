import { HRA_METRO_PERCENT, HRA_NON_METRO_PERCENT } from './constants.js';

export function calculateHRAExemption(annualRent, basicSalary, isMetroCity, actualHRAReceived) {
  if (annualRent <= 0) return 0;

  const rentMinus10PercentBasic = Math.max(0, annualRent - (0.10 * basicSalary));
  const percentOfBasic = isMetroCity ? (HRA_METRO_PERCENT * basicSalary) : (HRA_NON_METRO_PERCENT * basicSalary);

  return Math.max(0, Math.min(
    actualHRAReceived,
    rentMinus10PercentBasic,
    percentOfBasic
  ));
}
