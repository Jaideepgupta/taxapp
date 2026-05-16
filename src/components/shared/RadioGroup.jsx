import React from 'react';

export default function RadioGroup({ options, value, onChange, name }) {
  return (
    <div className="flex flex-wrap gap-3">
      {options.map((opt) => {
        const isSelected = value === opt.value;
        return (
          <label 
            key={opt.value}
            className={`
              relative flex items-center justify-center px-5 py-3 rounded-xl cursor-pointer
              transition-all duration-200 border-2 select-none flex-1 min-w-[120px] text-center
              ${isSelected 
                ? 'border-brand-500 bg-brand-500/10 text-white shadow-[inset_0_0_12px_rgba(39,163,102,0.15)]' 
                : 'border-surface-700 bg-surface-800 text-surface-300 hover:border-surface-500 hover:bg-surface-700'}
            `}
          >
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={isSelected}
              onChange={() => onChange(opt.value)}
              className="sr-only"
            />
            <span className="font-medium">{opt.label}</span>
          </label>
        );
      })}
    </div>
  );
}
