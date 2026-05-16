import React from 'react';
import CurrencyInput from '../shared/CurrencyInput';
import RadioGroup from '../shared/RadioGroup';
import FAQSection from './FAQSection';

export default function StepHomeLoan({ state, updateState }) {
  const yesNoOptions = [
    { label: 'Yes', value: true },
    { label: 'No', value: false }
  ];

  const faqs = [
    {
      question: "I have a home loan but the house is rented out.",
      answer: "This calculator handles self-occupied houses only. If your house is rented out, the tax treatment is different and more complex."
    },
    {
      question: "Can I claim home loan benefit in the new regime?",
      answer: "No, home loan interest deduction for a house you live in is not available in the new regime."
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">
          Do you have a home loan for a house you live in?
        </h2>
        <p className="text-surface-400 mb-6">
          This calculator handles self-occupied house properties only.
        </p>
        <RadioGroup
          name="hasHomeLoan"
          options={yesNoOptions}
          value={state.hasHomeLoan}
          onChange={(val) => updateState('hasHomeLoan', val)}
        />
      </div>

      {state.hasHomeLoan && (
        <div className="pt-6 border-t border-surface-800 animate-slide-up space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">
              How much interest do you pay on this home loan per year?
            </h3>
            <p className="text-sm text-surface-400 mb-4">
              Check your home loan interest certificate from the bank.
            </p>
            <CurrencyInput
              value={state.homeLoanInterestAnnual}
              onChange={(val) => updateState('homeLoanInterestAnnual', val)}
              placeholder="Total annual interest (e.g. 1,50,000)"
              autoFocus={true}
            />
            <p className="text-xs text-brand-400 mt-2">
              Tax benefit on home loan interest is capped at ₹2,00,000 per year under the old regime.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-surface-800 border border-surface-700">
            <h4 className="text-sm font-medium text-white mb-3">
              Was this loan taken between April 2019 and March 2022, and was it your first home?
            </h4>
            <p className="text-xs text-surface-400 mb-4">
              Property stamp duty value must be ₹45 lakh or less to qualify for an extra ₹1.5L deduction under 80EEA.
            </p>
            <RadioGroup
              name="isFirstTimeBuyer2019to2022"
              options={yesNoOptions}
              value={state.isFirstTimeBuyer2019to2022}
              onChange={(val) => updateState('isFirstTimeBuyer2019to2022', val)}
            />
          </div>
        </div>
      )}

      <FAQSection faqs={faqs} />
    </div>
  );
}
