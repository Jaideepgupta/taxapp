import {
  LIMIT_80C,
  LIMIT_80CCD_1B,
  LIMIT_80CCD_2_RATE,
  LIMIT_80D_SELF_BELOW60,
  LIMIT_80D_SELF_SENIOR,
  LIMIT_80D_PARENTS_BELOW60,
  LIMIT_80D_PARENTS_SENIOR,
  LIMIT_24B_SELF_OCCUPIED,
  LIMIT_80EEA,
  LIMIT_80TTA,
  LIMIT_80TTB
} from './constants.js';

export function calculate80C(epfAnnual, other80C) {
  const epfCapped = Math.min(epfAnnual, LIMIT_80C);
  const total = Math.min(epfCapped + (other80C || 0), LIMIT_80C);
  return { amount: total, epf: epfAnnual, other: other80C || 0 };
}

export function calculate80CCD1B(npsSelf) {
  return Math.min(npsSelf || 0, LIMIT_80CCD_1B);
}

export function calculate80CCD2(npsEmployerMonthly, basicAnnual, isContributed) {
  if (!isContributed) return 0;
  return Math.min((npsEmployerMonthly || 0) * 12, basicAnnual * LIMIT_80CCD_2_RATE);
}

export function calculate80D(healthInsuranceSelf, healthInsuranceParents, ageGroup, parentsAreSenior) {
  const selfLimit = ageGroup !== 'below60' ? LIMIT_80D_SELF_SENIOR : LIMIT_80D_SELF_BELOW60;
  const parentsLimit = parentsAreSenior ? LIMIT_80D_PARENTS_SENIOR : LIMIT_80D_PARENTS_BELOW60;

  const self = Math.min(healthInsuranceSelf || 0, selfLimit);
  const parents = Math.min(healthInsuranceParents || 0, parentsLimit);
  
  return { self, parents, total: self + parents };
}

export function calculate24b(homeLoanInterest, hasHomeLoan) {
  if (!hasHomeLoan) return 0;
  return Math.min(homeLoanInterest || 0, LIMIT_24B_SELF_OCCUPIED);
}

export function calculate80EEA(homeLoanInterest, hasHomeLoan, isFirstTimeBuyer2019to2022) {
  if (!hasHomeLoan || !isFirstTimeBuyer2019to2022) return 0;
  const interestOver24b = Math.max(0, (homeLoanInterest || 0) - LIMIT_24B_SELF_OCCUPIED);
  return Math.min(interestOver24b, LIMIT_80EEA);
}

export function calculate80TTA_TTB(savingsInterest, fdInterest, ageGroup) {
  if (ageGroup === 'below60') {
    return Math.min(savingsInterest || 0, LIMIT_80TTA);
  } else {
    return Math.min((savingsInterest || 0) + (fdInterest || 0), LIMIT_80TTB);
  }
}
