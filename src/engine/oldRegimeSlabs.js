import { 
  OLD_REGIME_SLABS_BELOW60, 
  OLD_REGIME_SLABS_SENIOR, 
  OLD_REGIME_SLABS_SUPER_SENIOR 
} from './constants.js';

export function applyOldSlabs(taxableIncome, ageGroup) {
  let slabs;
  if (ageGroup === '80plus') {
    slabs = OLD_REGIME_SLABS_SUPER_SENIOR;
  } else if (ageGroup === '60to79') {
    slabs = OLD_REGIME_SLABS_SENIOR;
  } else {
    slabs = OLD_REGIME_SLABS_BELOW60;
  }

  let tax = 0;
  let previousLimit = 0;
  let slabBreakdown = [];

  for (const slab of slabs) {
    if (taxableIncome <= previousLimit) break;
    
    const taxableInSlab = Math.min(taxableIncome, slab.max) - previousLimit;
    const taxForSlab = taxableInSlab * slab.rate;
    
    tax += taxForSlab;
    
    slabBreakdown.push({
      slab: slab.label,
      rate: slab.rate,
      amountInSlab: taxableInSlab,
      tax: taxForSlab
    });
    
    previousLimit = slab.max;
  }

  return { taxBeforeRebate: tax, slabBreakdown };
}
