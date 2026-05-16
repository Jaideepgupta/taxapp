import { NEW_REGIME_SLABS } from './constants.js';

export function applyNewSlabs(taxableIncome) {
  let tax = 0;
  let previousLimit = 0;
  let slabBreakdown = [];

  for (const slab of NEW_REGIME_SLABS) {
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
