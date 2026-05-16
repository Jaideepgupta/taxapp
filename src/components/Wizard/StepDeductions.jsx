import React from 'react';
import CurrencyInput from '../shared/CurrencyInput';
import RadioGroup from '../shared/RadioGroup';
import FAQSection from './FAQSection';

export default function StepDeductions({ state, updateState }) {
  const yesNoOptions = [
    { label: 'Yes', value: true },
    { label: 'No', value: false }
  ];

  const faqs = [
    {
      question: "How do I find my PF amount?",
      answer: "Check your salary slip. Look for 'Employee PF' or 'EPF'. It's usually 12% of your basic salary. If your basic is ₹15,000 or more, PF is usually ₹1,800/month."
    },
    {
      question: "What is Professional Tax?",
      answer: "A small state-level tax deducted by your employer. It's usually ₹200/month or ₹2,500/year. Not all states charge it."
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">
          Does your company deduct PF (Provident Fund)?
        </h2>
        <p className="text-surface-400 mb-4">
          Usually 12% of your basic salary. Check your payslip for "EPF".
        </p>
        <RadioGroup
          name="hasEPF"
          options={yesNoOptions}
          value={state.hasEPF}
          onChange={(val) => updateState('hasEPF', val)}
        />
        
        {state.hasEPF && (
          <div className="mt-6 p-5 rounded-xl bg-surface-800 border border-surface-700 animate-slide-up">
            <label className="block text-sm font-medium text-surface-200 mb-2">
              Monthly PF Deduction (Employee Share)
            </label>
            <CurrencyInput
              value={state.epfMonthlyDeduction}
              onChange={(val) => updateState('epfMonthlyDeduction', val)}
              placeholder="e.g. 1,800"
            />
            <p className="text-xs text-surface-400 mt-2">
              Leave blank if unsure. We'll estimate ₹1,800/month by default.
            </p>
          </div>
        )}
      </div>

      <div className="pt-6 border-t border-surface-800">
        <h3 className="text-lg font-semibold text-white mb-3">
          Does your company deduct Professional Tax?
        </h3>
        <RadioGroup
          name="hasProfessionalTax"
          options={yesNoOptions}
          value={state.hasProfessionalTax}
          onChange={(val) => updateState('hasProfessionalTax', val)}
        />
      </div>

      <div className="pt-6 border-t border-surface-800">
        <h3 className="text-lg font-semibold text-white mb-2">
          Do you get any annual bonus?
        </h3>
        <p className="text-sm text-surface-400 mb-4">
          Include performance bonus, variable pay, or 13th-month salary.
        </p>
        <CurrencyInput
          value={state.annualBonus}
          onChange={(val) => updateState('annualBonus', val)}
          placeholder="e.g. 50,000"
        />
      </div>

      <FAQSection faqs={faqs} />
    </div>
  );
}
