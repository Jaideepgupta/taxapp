import React from 'react';
import CurrencyInput from '../shared/CurrencyInput';
import FAQSection from './FAQSection';

export default function StepOtherIncome({ state, updateState }) {
  const isSenior = state.ageGroup === '60to79' || state.ageGroup === '80plus';

  const faqs = [
    {
      question: "Why does savings interest matter?",
      answer: "Savings account interest is taxable income. But under the old regime, you get a ₹10,000 deduction on it (Section 80TTA). So it slightly reduces your old regime tax."
    },
    {
      question: "I earn interest from FDs too.",
      answer: "FD interest is taxable in both regimes. Under the old regime, if you're below 60, there's no special deduction for FD interest. If you're 60+, Section 80TTB gives ₹50,000 deduction on all deposit interest."
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">
          How much interest do you earn from your savings account(s) per year?
        </h2>
        <p className="text-surface-400 mb-6">
          Check your bank passbook or Form 26AS. Most people earn ₹2,000-₹15,000 per year.
        </p>
        <CurrencyInput
          value={state.savingsAccountInterest}
          onChange={(val) => updateState('savingsAccountInterest', val)}
          placeholder="e.g. 5,000"
          autoFocus={true}
        />
        {!isSenior && (
          <p className="text-xs text-brand-400 mt-2">
            You get up to ₹10,000 deduction on savings interest under Section 80TTA.
          </p>
        )}
      </div>

      {isSenior && (
        <div className="pt-6 border-t border-surface-800 animate-slide-up">
          <h3 className="text-lg font-semibold text-white mb-2">
            How much interest do you earn from Fixed Deposits per year?
          </h3>
          <p className="text-sm text-surface-400 mb-4">
            Senior citizens get a special ₹50,000 deduction on all deposit interest (80TTB).
          </p>
          <CurrencyInput
            value={state.fdInterest}
            onChange={(val) => updateState('fdInterest', val)}
            placeholder="e.g. 35,000"
          />
        </div>
      )}

      <FAQSection faqs={faqs} />
    </div>
  );
}
