import React, { useState } from 'react';
import LivePreviewPanel from './LivePreviewPanel';

export default function MobilePreviewPill({ results }) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!results) return null;

  const { oldRegime, newRegime, recommendation } = results;
  const fmt = (num) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(num);

  const betterTax = recommendation.betterRegime === 'new' ? newRegime.totalTax : oldRegime.totalTax;
  const savings = recommendation.savingsAmount;

  return (
    <>
      {/* Dimmed Background Overlay */}
      {isExpanded && (
        <div 
          className="fixed inset-0 bg-surface-950/80 backdrop-blur-sm z-40 transition-opacity lg:hidden"
          onClick={() => setIsExpanded(false)}
        ></div>
      )}

      {/* Floating Pill / Bottom Sheet */}
      <div 
        className={`fixed bottom-0 left-0 right-0 z-50 bg-surface-900 border-t border-surface-700 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] transition-all duration-300 ease-in-out lg:hidden rounded-t-3xl overflow-hidden
          ${isExpanded ? 'max-h-[85vh]' : 'max-h-[90px] cursor-pointer hover:bg-surface-800'}
        `}
      >
        {/* Pill Header (always visible) */}
        <div 
          className="px-6 py-4 flex items-center justify-between"
          onClick={() => !isExpanded && setIsExpanded(true)}
        >
          <div>
            <div className="text-xs text-surface-400 font-medium uppercase tracking-wider mb-1">
              Estimated Tax
            </div>
            <div className="text-xl font-bold text-white flex items-center gap-2">
              ₹{fmt(betterTax)}
              {savings > 0 && (
                <span className="badge">
                  Save ₹{fmt(savings)}
                </span>
              )}
            </div>
          </div>
          
          <button 
            className="w-10 h-10 rounded-full bg-surface-800 flex items-center justify-center text-surface-400 hover:text-white"
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
            }}
          >
            <svg 
              className={`w-6 h-6 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} 
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
          </button>
        </div>

        {/* Expanded Content */}
        <div className={`overflow-y-auto custom-scrollbar transition-opacity duration-300 ${isExpanded ? 'opacity-100 max-h-[calc(85vh-90px)]' : 'opacity-0 h-0'}`}>
          <LivePreviewPanel results={results} />
        </div>
      </div>
    </>
  );
}
