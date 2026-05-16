import React from 'react';
import CurrencyInput from '../shared/CurrencyInput';
import RadioGroup from '../shared/RadioGroup';
import FAQSection from './FAQSection';

export default function StepRent({ state, updateState }) {
  const cityOptions = [
    { label: 'Delhi / Mumbai / Kolkata / Chennai', value: true },
    { label: 'Other City', value: false }
  ];

  const faqs = [
    {
      question: "I live with my parents and don't pay rent.",
      answer: "Enter 0 for rent. That's perfectly fine."
    },
    {
      question: "I pay rent to my parents.",
      answer: "This is technically allowed for tax purposes, but involves paperwork (rent agreement, bank transfer proof, parent declaring it as income). Enter the rent amount if you do this formally."
    },
    {
      question: "Does this apply in the new regime?",
      answer: "No. Rent benefit (HRA exemption) only helps in the old regime. But we need this info to compare both regimes fairly."
    }
  ];

  const hasRent = parseInt(state.monthlyRent?.toString().replace(/,/g, '') || 0) > 0;

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">
          How much rent do you pay per month?
        </h2>
        <p className="text-surface-400 mb-6">
          Enter 0 if you live in your own house or don't pay rent.
        </p>
        <CurrencyInput
          value={state.monthlyRent}
          onChange={(val) => updateState('monthlyRent', val)}
          placeholder="e.g. 15,000"
          autoFocus={true}
        />
      </div>

      {hasRent && (
        <div className="pt-6 border-t border-surface-800 animate-slide-up">
          <h3 className="text-lg font-semibold text-white mb-2">
            Which city do you live in?
          </h3>
          <p className="text-sm text-surface-400 mb-4">
            Tax rules give slightly different rent benefits depending on your city.
          </p>
          <div className="flex flex-col gap-3">
            {cityOptions.map(opt => (
              <label 
                key={opt.label}
                className={`
                  flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all
                  ${state.isMetroCity === opt.value 
                    ? 'border-brand-500 bg-brand-500/10' 
                    : 'border-surface-700 bg-surface-800 hover:border-surface-600'}
                `}
              >
                <input
                  type="radio"
                  name="isMetroCity"
                  checked={state.isMetroCity === opt.value}
                  onChange={() => updateState('isMetroCity', opt.value)}
                  className="w-5 h-5 text-brand-500 bg-surface-900 border-surface-600 focus:ring-brand-500 focus:ring-offset-surface-800"
                />
                <span className={`ml-3 font-medium ${state.isMetroCity === opt.value ? 'text-white' : 'text-surface-300'}`}>
                  {opt.label}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      <FAQSection faqs={faqs} />
    </div>
  );
}
