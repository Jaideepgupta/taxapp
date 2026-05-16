import React from 'react';
import CurrencyInput from '../shared/CurrencyInput';
import RadioGroup from '../shared/RadioGroup';
import FAQSection from './FAQSection';

export default function StepSalary({ state, updateState }) {
  const ageOptions = [
    { label: 'Below 60', value: 'below60' },
    { label: '60 to 79', value: '60to79' },
    { label: '80 or above', value: '80plus' }
  ];

  const faqs = [
    {
      question: "What is in-hand salary?",
      answer: "The amount that actually gets deposited in your bank account every month, after all deductions (PF, professional tax, TDS). Look at your bank statement or salary slip — the net amount credited."
    },
    {
      question: "Should I include bonuses?",
      answer: "No, just your regular monthly salary. We'll ask about bonuses separately."
    },
    {
      question: "I get different amounts some months.",
      answer: "Enter the amount you get in a normal month (excluding bonus months)."
    }
  ];

  // Edge case: Very low income
  const isLowIncome = state.monthlyInHand && parseInt(state.monthlyInHand.replace(/,/g, ''), 10) < 20000;

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">
          How much money lands in your bank account every month?
        </h2>
        <p className="text-surface-400 mb-6">
          Enter your normal monthly in-hand salary. Don't include annual bonuses.
        </p>
        <CurrencyInput
          value={state.monthlyInHand}
          onChange={(val) => updateState('monthlyInHand', val)}
          placeholder="e.g. 75,000"
          autoFocus={true}
        />
        {!state.monthlyInHand && (
          <p className="mt-2 text-amber-400/80 text-sm">
            Please enter your monthly salary to see live tax updates.
          </p>
        )}
      </div>

      <div className="pt-6 border-t border-surface-800">
        <h3 className="text-lg font-semibold text-white mb-4">
          Your age on March 31, 2026
        </h3>
        <RadioGroup
          name="ageGroup"
          options={ageOptions}
          value={state.ageGroup}
          onChange={(val) => updateState('ageGroup', val)}
        />
      </div>

      {isLowIncome && (
        <div className="p-4 rounded-xl bg-brand-500/10 border border-brand-500/30 text-brand-400 text-sm mt-6 animate-slide-up">
          <strong>Good news:</strong> Since your income is below the taxable threshold, you likely don't need to pay any tax in either regime. You can still complete the wizard to see the full breakdown!
        </div>
      )}

      <FAQSection faqs={faqs} />
    </div>
  );
}
