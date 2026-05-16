import React from 'react';
import CurrencyInput from '../shared/CurrencyInput';
import RadioGroup from '../shared/RadioGroup';
import FAQSection from './FAQSection';

export default function StepInvestments({ state, updateState }) {
  const yesNoOptions = [
    { label: 'Yes', value: true },
    { label: 'No', value: false }
  ];

  // Helper to parse comma-separated numbers safely
  const parseNum = (val) => {
    if (!val) return 0;
    const parsed = parseInt(val.toString().replace(/,/g, ''), 10);
    return isNaN(parsed) ? 0 : parsed;
  };

  const current80C = parseNum(state.investments80C);
  const epfEstimate = state.hasEPF ? (parseNum(state.epfMonthlyDeduction) || 1800) * 12 : 0;
  const total80C = current80C + epfEstimate;
  const is80CMaxed = total80C >= 150000;

  const faqs = [
    {
      question: "What is 80C?",
      answer: "Section 80C is a tax rule that lets you reduce your taxable income by up to ₹1.5 lakh if you invest in certain things like PPF, ELSS, or life insurance. This only works in the old regime."
    },
    {
      question: "My PF already covers most of 80C. Should I invest more?",
      answer: "Check your total PF contribution for the year. If it's already ₹1.5 lakh or more, additional 80C investments won't give extra tax benefit under 80C (but NPS gives a separate ₹50,000 benefit)."
    },
    {
      question: "What is NPS?",
      answer: "National Pension System. It's a retirement savings scheme. Your company might put money into it, and you can also add your own money. It has special tax benefits beyond the normal ₹1.5 lakh limit."
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">
          Do you invest in 80C instruments?
        </h2>
        <p className="text-surface-400 mb-6">
          Include PPF, ELSS (Mutual Funds), LIC, 5-year FDs, children's tuition fees. <br/>
          <strong className="text-white">Do not include your PF (EPF) here</strong> — we already counted that!
        </p>
        <CurrencyInput
          value={state.investments80C}
          onChange={(val) => updateState('investments80C', val)}
          placeholder="Total 80C amount (e.g. 50,000)"
          autoFocus={true}
        />
        
        {/* 80C Tracker */}
        <div className="mt-4 p-4 rounded-xl bg-surface-900 border border-surface-800">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-surface-300">Your 80C Total:</span>
            <span className={`font-bold ${is80CMaxed ? 'text-brand-400' : 'text-white'}`}>
              ₹{total80C.toLocaleString()} / ₹1,50,000
            </span>
          </div>
          <div className="h-2 w-full bg-surface-800 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-500 ${is80CMaxed ? 'bg-brand-500' : 'bg-blue-500'}`}
              style={{ width: `${Math.min(100, (total80C / 150000) * 100)}%` }}
            ></div>
          </div>
          {is80CMaxed && (
            <p className="text-xs text-brand-400 mt-2 flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              You've maxed out the 80C limit! Extra investments here won't reduce tax further.
            </p>
          )}
        </div>
      </div>

      <div className="pt-6 border-t border-surface-800">
        <h3 className="text-lg font-semibold text-white mb-2">
          Does your company contribute to NPS for you?
        </h3>
        <p className="text-sm text-surface-400 mb-4">
          This is your employer's contribution under Section 80CCD(2).
        </p>
        <RadioGroup
          name="npsEmployer"
          options={yesNoOptions}
          value={state.npsEmployerContributes}
          onChange={(val) => updateState('npsEmployerContributes', val)}
        />
        
        {state.npsEmployerContributes && (
          <div className="mt-4 animate-slide-up">
            <CurrencyInput
              value={state.npsEmployerMonthly}
              onChange={(val) => updateState('npsEmployerMonthly', val)}
              placeholder="Monthly Employer NPS (e.g. 5,000)"
            />
          </div>
        )}
      </div>

      <div className="pt-6 border-t border-surface-800">
        <h3 className="text-lg font-semibold text-white mb-2">
          Do you invest in NPS yourself?
        </h3>
        <p className="text-sm text-surface-400 mb-4">
          Additional voluntary contribution under Section 80CCD(1B). Max benefit is ₹50,000.
        </p>
        <CurrencyInput
          value={state.npsSelfContribution}
          onChange={(val) => updateState('npsSelfContribution', val)}
          placeholder="Annual Self NPS (e.g. 50,000)"
        />
      </div>

      <FAQSection faqs={faqs} />
    </div>
  );
}
