import React from 'react';
import CurrencyInput from '../shared/CurrencyInput';
import RadioGroup from '../shared/RadioGroup';
import FAQSection from './FAQSection';

export default function StepInsurance({ state, updateState }) {
  const yesNoOptions = [
    { label: 'Yes', value: true },
    { label: 'No', value: false }
  ];

  const faqs = [
    {
      question: "My company gives me health insurance. Does that count?",
      answer: "No. Company-provided group insurance is paid by your employer and doesn't count for 80D deduction. Only premiums you pay yourself count."
    },
    {
      question: "What about preventive health check-ups?",
      answer: "You can claim up to ₹5,000 for health check-ups, but it's included within the overall 80D limit — not extra."
    }
  ];

  const hasHealthInsuranceSelf = parseInt(state.healthInsuranceSelf?.toString().replace(/,/g, '') || 0) > 0;

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">
          Do you pay for health insurance?
        </h2>
        <p className="text-surface-400 mb-6">
          This must be paid from your own pocket (not company provided). Include spouse and children's cover.
        </p>
        <CurrencyInput
          value={state.healthInsuranceSelf}
          onChange={(val) => updateState('healthInsuranceSelf', val)}
          placeholder="Annual premium for self & family (e.g. 15,000)"
          autoFocus={true}
        />
        {hasHealthInsuranceSelf && (
          <p className="text-xs text-brand-400 mt-2">
            You can claim up to ₹{state.ageGroup === 'below60' ? '25,000' : '50,000'} under Section 80D.
          </p>
        )}
      </div>

      <div className="pt-6 border-t border-surface-800">
        <h3 className="text-lg font-semibold text-white mb-2">
          Do you also pay health insurance premium for your parents?
        </h3>
        <p className="text-sm text-surface-400 mb-4">
          You get an extra deduction if you pay premiums for your parents.
        </p>
        <CurrencyInput
          value={state.healthInsuranceParents}
          onChange={(val) => updateState('healthInsuranceParents', val)}
          placeholder="Annual premium for parents (e.g. 20,000)"
        />

        {parseInt(state.healthInsuranceParents?.toString().replace(/,/g, '') || 0) > 0 && (
          <div className="mt-6 p-5 rounded-xl bg-surface-800 border border-surface-700 animate-slide-up">
            <h4 className="text-sm font-medium text-white mb-3">
              Are either of your parents 60 years or older?
            </h4>
            <RadioGroup
              name="parentsAreSenior"
              options={yesNoOptions}
              value={state.parentsAreSenior}
              onChange={(val) => updateState('parentsAreSenior', val)}
            />
            <p className="text-xs text-surface-400 mt-3">
              If yes, the deduction limit for parents increases from ₹25,000 to ₹50,000.
            </p>
          </div>
        )}
      </div>

      <FAQSection faqs={faqs} />
    </div>
  );
}
