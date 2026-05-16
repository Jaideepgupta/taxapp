import React from 'react';

export default function CurrencyInput({ value, onChange, placeholder, disabled, autoFocus }) {
  
  const formatIndianNumber = (numStr) => {
    if (!numStr) return '';
    // Strip non-digits
    const digits = numStr.replace(/\D/g, '');
    if (!digits) return '';
    
    // Format using Indian Numbering System
    let x = digits;
    let lastThree = x.substring(x.length - 3);
    let otherNumbers = x.substring(0, x.length - 3);
    if (otherNumbers !== '') {
      lastThree = ',' + lastThree;
    }
    return otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;
  };

  const handleChange = (e) => {
    // Only allow numbers
    const rawVal = e.target.value.replace(/\D/g, '');
    
    // If it's effectively empty after stripping, send empty
    if (!rawVal) {
      onChange('');
      return;
    }
    
    // Pass formatted string back up (or raw string depending on preference)
    // Here we pass the formatted string to keep the input text matching state
    onChange(formatIndianNumber(rawVal));
  };

  return (
    <div className="relative w-full">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <span className="text-surface-400 font-medium sm:text-lg">₹</span>
      </div>
      <input
        type="text"
        inputMode="numeric"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
        autoFocus={autoFocus}
        className="input-base pl-9 text-lg font-medium tracking-wide disabled:opacity-50 disabled:cursor-not-allowed"
      />
    </div>
  );
}
