import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTaxState } from '../../hooks/useTaxState';
import { useTaxCalculation } from '../../hooks/useTaxCalculation';
import ProgressBar from './ProgressBar';
import StepSalary from './StepSalary';
import StepDeductions from './StepDeductions';
import StepRent from './StepRent';
import StepInvestments from './StepInvestments';
import StepInsurance from './StepInsurance';
import StepHomeLoan from './StepHomeLoan';
import StepOtherIncome from './StepOtherIncome';
import LivePreviewPanel from '../LivePreview/LivePreviewPanel';
import MobilePreviewPill from '../LivePreview/MobilePreviewPill';

export default function WizardContainer() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const { taxState, updateState } = useTaxState();
  const { results } = useTaxCalculation(taxState);

  // For Phase 4, we have all 7 steps active
  const TOTAL_STEPS = 7;

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(prev => prev + 1);
    } else {
      navigate('/results', { state: { taxState, results } });
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    } else {
      navigate('/');
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1: return <StepSalary state={taxState} updateState={updateState} />;
      case 2: return <StepDeductions state={taxState} updateState={updateState} />;
      case 3: return <StepRent state={taxState} updateState={updateState} />;
      case 4: return <StepInvestments state={taxState} updateState={updateState} />;
      case 5: return <StepInsurance state={taxState} updateState={updateState} />;
      case 6: return <StepHomeLoan state={taxState} updateState={updateState} />;
      case 7: return <StepOtherIncome state={taxState} updateState={updateState} />;
      default: return null;
    }
  };

  const isNextDisabled = currentStep === 1 && !taxState.monthlyInHand;

  return (
    <div className="min-h-screen bg-surface-950 flex flex-col lg:flex-row overflow-hidden font-sans">
      
      {/* Left Column: Wizard */}
      <div className="flex-1 flex flex-col h-screen overflow-y-auto custom-scrollbar">
        {/* Header */}
        <header className="p-6 lg:px-12 lg:py-8 shrink-0">
          <div className="flex items-center gap-2 text-brand-400 font-bold tracking-tight">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            TaxCalculator
          </div>
        </header>

        {/* Wizard Content */}
        <main className="flex-1 flex flex-col max-w-2xl w-full mx-auto px-6 pb-8">
          <ProgressBar currentStep={currentStep} />
          
          <div className="flex-1 mt-6 mb-8">
            {renderStep()}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between pt-6 border-t border-surface-800 mt-auto">
            <button 
              onClick={handleBack}
              className="btn-secondary"
            >
              Back
            </button>
            <button 
              onClick={handleNext}
              disabled={isNextDisabled}
              className={`btn-primary px-10 ${isNextDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {currentStep === TOTAL_STEPS ? 'See Results' : 'Next Step'}
            </button>
          </div>
        </main>
      </div>

      {/* Right Column: Live Preview (Desktop Only for now) */}
      <div className="hidden lg:block lg:w-[450px] xl:w-[500px] shrink-0 h-screen">
        <LivePreviewPanel results={results} />
      </div>

      {/* Mobile Live Preview Pill */}
      <MobilePreviewPill results={results} />

    </div>
  );
}
