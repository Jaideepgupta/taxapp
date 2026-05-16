import { useState } from 'react';

const initialState = {
  // Step 1: Basic Info
  monthlyInHand: '',
  ageGroup: 'below60',

  // Step 2: Salary Details
  hasEPF: false,
  epfMonthlyDeduction: '',
  hasProfessionalTax: false, // Default to false to avoid confusion on Step 1
  annualBonus: '',

  // Step 3: Rent
  monthlyRent: '',
  isMetroCity: true,

  // Step 4: Investments (Old Regime)
  investments80C: '',
  npsEmployerContributes: false,
  npsEmployerMonthly: '',
  npsSelfContribution: '',

  // Step 5: Insurance
  healthInsuranceSelf: '',
  healthInsuranceParents: '',
  parentsAreSenior: false,

  // Step 6: Home Loan
  hasHomeLoan: false,
  homeLoanInterestAnnual: '',
  isFirstTimeBuyer2019to2022: false,

  // Step 7: Other Income
  savingsAccountInterest: '',
  fdInterest: '',
};

export function useTaxState() {
  const [taxState, setTaxState] = useState(initialState);

  const updateState = (key, value) => {
    setTaxState(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const updateMultiple = (updates) => {
    setTaxState(prev => ({
      ...prev,
      ...updates
    }));
  };

  const resetState = () => setTaxState(initialState);

  return { taxState, updateState, updateMultiple, resetState };
}
