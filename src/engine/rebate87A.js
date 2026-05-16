import { 
  REBATE_87A_NEW_LIMIT, 
  REBATE_87A_NEW_MAX, 
  REBATE_87A_OLD_LIMIT, 
  REBATE_87A_OLD_MAX,
  MARGINAL_RELIEF_NEW_UPPER,
  MARGINAL_RELIEF_OLD_UPPER
} from './constants.js';

export function calculate87ARebate(taxableIncome, taxBeforeRebate, regime) {
  if (regime === 'new') {
    if (taxableIncome <= REBATE_87A_NEW_LIMIT) {
      return Math.min(taxBeforeRebate, REBATE_87A_NEW_MAX);
    }
  } else if (regime === 'old') {
    if (taxableIncome <= REBATE_87A_OLD_LIMIT) {
      return Math.min(taxBeforeRebate, REBATE_87A_OLD_MAX);
    }
  }
  return 0;
}

export function checkMarginalRelief(taxableIncome, regime) {
  if (regime === 'new') {
    if (taxableIncome > REBATE_87A_NEW_LIMIT && taxableIncome <= MARGINAL_RELIEF_NEW_UPPER) {
      return { 
        hasReliefAlert: true, 
        reliefAmount: taxableIncome - REBATE_87A_NEW_LIMIT 
      };
    }
  } else if (regime === 'old') {
    if (taxableIncome > REBATE_87A_OLD_LIMIT && taxableIncome <= MARGINAL_RELIEF_OLD_UPPER) {
      return { 
        hasReliefAlert: true, 
        reliefAmount: taxableIncome - REBATE_87A_OLD_LIMIT 
      };
    }
  }
  return { hasReliefAlert: false, reliefAmount: 0 };
}
