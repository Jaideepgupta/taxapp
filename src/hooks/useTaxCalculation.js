import { useState, useEffect, useMemo } from 'react';
import { calculateTax } from '../engine/taxCalculator.js';

export function useTaxCalculation(taxState) {
  const [results, setResults] = useState(null);

  // We convert the string inputs (from CurrencyInput) to numbers before passing to engine
  const numericState = useMemo(() => {
    const parseNumber = (val) => {
      if (typeof val === 'number') return val;
      if (!val) return 0;
      const parsed = parseInt(val.toString().replace(/,/g, ''), 10);
      return isNaN(parsed) ? 0 : parsed;
    };

    return {
      monthlyInHand: parseNumber(taxState.monthlyInHand),
      ageGroup: taxState.ageGroup,
      hasEPF: taxState.hasEPF,
      epfMonthlyDeduction: parseNumber(taxState.epfMonthlyDeduction),
      hasProfessionalTax: taxState.hasProfessionalTax,
      annualBonus: parseNumber(taxState.annualBonus),
      monthlyRent: parseNumber(taxState.monthlyRent),
      isMetroCity: taxState.isMetroCity,
      investments80C: parseNumber(taxState.investments80C),
      npsEmployerContributes: taxState.npsEmployerContributes,
      npsEmployerMonthly: parseNumber(taxState.npsEmployerMonthly),
      npsSelfContribution: parseNumber(taxState.npsSelfContribution),
      healthInsuranceSelf: parseNumber(taxState.healthInsuranceSelf),
      healthInsuranceParents: parseNumber(taxState.healthInsuranceParents),
      parentsAreSenior: taxState.parentsAreSenior,
      hasHomeLoan: taxState.hasHomeLoan,
      homeLoanInterestAnnual: parseNumber(taxState.homeLoanInterestAnnual),
      isFirstTimeBuyer2019to2022: taxState.isFirstTimeBuyer2019to2022,
      savingsAccountInterest: parseNumber(taxState.savingsAccountInterest),
      fdInterest: parseNumber(taxState.fdInterest)
    };
  }, [taxState]);

  useEffect(() => {
    // Only calculate if we have a monthly income
    if (numericState.monthlyInHand > 0) {
      const calculated = calculateTax(numericState);
      setResults(calculated);
    } else {
      setResults(null);
    }
  }, [numericState]);

  return { results, numericState };
}
