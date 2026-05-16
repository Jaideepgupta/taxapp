import React, { useState } from 'react';

export default function FAQSection({ faqs }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  if (!faqs || faqs.length === 0) return null;

  return (
    <div className="mt-12 pt-8 border-t border-surface-800 animate-fade-in">
      <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
        <svg className="w-5 h-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Frequently Asked Questions
      </h3>
      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div 
              key={idx} 
              className={`border border-surface-700 rounded-xl overflow-hidden transition-colors ${isOpen ? 'bg-surface-800/80 border-surface-600' : 'bg-surface-900/50'}`}
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full text-left px-5 py-4 flex items-center justify-between font-medium text-surface-200 hover:text-white transition-colors focus:outline-none"
              >
                {faq.question}
                <svg 
                  className={`w-5 h-5 text-surface-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-400' : ''}`} 
                  fill="none" viewBox="0 0 24 24" stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              <div 
                className={`px-5 overflow-hidden transition-all duration-300 ease-in-out text-surface-400 text-sm leading-relaxed`}
                style={{ maxHeight: isOpen ? '200px' : '0px', opacity: isOpen ? 1 : 0, paddingBottom: isOpen ? '16px' : '0px' }}
              >
                {faq.answer}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
