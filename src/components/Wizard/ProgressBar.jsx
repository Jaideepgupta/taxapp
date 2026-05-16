import React from 'react';

const STEPS = [
  "Salary", "Deductions", "Rent", "Investments", "Insurance", "Loans", "Other"
];

export default function ProgressBar({ currentStep }) {
  // Add 1 to currentStep to match the 1-based step numbers in the UI
  // Note: Results is technically the 8th step but it has its own page
  
  return (
    <div className="w-full mb-8">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-brand-400">
          Step {currentStep} of {STEPS.length}
        </span>
        <span className="text-sm font-medium text-surface-400">
          {STEPS[currentStep - 1]}
        </span>
      </div>
      <div className="flex gap-1 h-2">
        {STEPS.map((_, index) => {
          const stepNum = index + 1;
          let bgColor = "bg-surface-800";
          if (stepNum < currentStep) bgColor = "bg-brand-500";
          else if (stepNum === currentStep) bgColor = "bg-brand-400 animate-pulse";
          
          return (
            <div 
              key={index}
              className={`flex-1 rounded-full ${bgColor} transition-colors duration-300`}
            ></div>
          );
        })}
      </div>
    </div>
  );
}
