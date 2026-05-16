import { LIMIT_80C, LIMIT_80CCD_1B } from './constants.js';

export function generateSuggestions(inputs, results) {
  const suggestions = [];
  const oldIsBetter = results.recommendation.betterRegime === 'old';
  const newIsBetter = results.recommendation.betterRegime === 'new';

  const used80C = results.oldRegime.deductions.section80C.amount;
  const gap80C = LIMIT_80C - used80C;

  // 1. 80C suggestion
  if (gap80C > 0 && gap80C < LIMIT_80C) { // They have some, but not maxed
    if (oldIsBetter) {
      suggestions.push({
        id: '80c_gap',
        title: 'Maximize 80C Investments',
        description: `You're using ₹${used80C.toLocaleString()} out of ₹1,50,000 in 80C. Investing ₹${gap80C.toLocaleString()} more in PPF or ELSS could reduce your old regime tax further.`,
        icon: 'TrendingUp'
      });
    }
  }

  // 2. NPS suggestion
  const npsSelf = inputs.npsSelfContribution || 0;
  if (npsSelf === 0 && oldIsBetter) {
    suggestions.push({
      id: 'nps_self',
      title: 'Extra NPS Deduction',
      description: `Investing ₹50,000 in NPS gives you an extra deduction under 80CCD(1B). This would reduce your old regime tax further.`,
      icon: 'PiggyBank'
    });
  }

  // 3. Health Insurance suggestion
  const healthSelf = inputs.healthInsuranceSelf || 0;
  if (healthSelf === 0) {
    suggestions.push({
      id: 'health_insurance',
      title: 'Health Insurance Benefit',
      description: `Getting health insurance for ₹15,000-25,000/year would give you a tax deduction of the same amount under 80D. Plus, you'd be covered for medical emergencies.`,
      icon: 'HeartPulse'
    });
  }

  // 4. Home Loan reminder if old is better
  if (!inputs.hasHomeLoan && oldIsBetter) {
    suggestions.push({
      id: 'home_loan_reminder',
      title: 'Home Loan Interest',
      description: `If you plan to buy a house, remember that up to ₹2,00,000 of home loan interest is deductible in the old regime under Section 24(b).`,
      icon: 'Home'
    });
  }

  // 5. New regime is better despite heavy 80C
  if (newIsBetter && used80C > 100000) {
    suggestions.push({
      id: 'new_better_anyway',
      title: 'New Regime Wins',
      description: `Even with your heavy 80C investments, the new regime is still cheaper. The lower slab rates more than make up for the lost deductions.`,
      icon: 'CheckCircle'
    });
  }

  return suggestions;
}
