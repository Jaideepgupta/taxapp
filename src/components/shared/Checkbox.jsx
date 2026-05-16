import React from 'react';

export default function Checkbox({ checked, onChange, label, description }) {
  return (
    <label className={`
      flex items-start gap-3 p-4 rounded-xl cursor-pointer transition-all duration-200 border
      ${checked 
        ? 'border-brand-500 bg-brand-500/10' 
        : 'border-surface-700 bg-surface-800 hover:border-surface-600 hover:bg-surface-800/80'}
    `}>
      <div className="relative flex items-center justify-center mt-1">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="peer sr-only"
        />
        <div className={`
          w-5 h-5 rounded border flex items-center justify-center transition-colors
          ${checked ? 'bg-brand-500 border-brand-500' : 'border-surface-500 bg-transparent'}
        `}>
          {checked && (
            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
      </div>
      <div className="flex-1">
        <div className={`font-medium ${checked ? 'text-white' : 'text-surface-200'}`}>
          {label}
        </div>
        {description && (
          <div className="text-sm text-surface-400 mt-1">
            {description}
          </div>
        )}
      </div>
    </label>
  );
}
