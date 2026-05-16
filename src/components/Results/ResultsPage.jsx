import React, { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';

export default function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const { taxState, results } = location.state || {};

  useEffect(() => {
    // If someone goes directly to /results without state, send them back to start
    if (!results) {
      navigate('/wizard');
    }
  }, [results, navigate]);

  if (!results) return null;

  const { oldRegime, newRegime, recommendation, suggestions } = results;
  const fmt = (num) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(Math.round(num));

  const betterTax = recommendation.betterRegime === 'new' ? newRegime.totalTax : oldRegime.totalTax;
  const worseTax = recommendation.betterRegime === 'new' ? oldRegime.totalTax : newRegime.totalTax;
  const savings = recommendation.savingsAmount;

  return (
    <div className="min-h-screen bg-surface-950 font-sans pb-24">
      {/* Header */}
      <header className="p-6 lg:px-12 lg:py-8 border-b border-surface-800 bg-surface-900/50 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-brand-400 font-bold tracking-tight">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
          TaxCalculator
        </Link>
        <button onClick={() => navigate('/wizard')} className="text-surface-300 hover:text-white text-sm font-medium">
          Edit Details
        </button>
      </header>

      <main className="max-w-4xl mx-auto px-6 mt-12 animate-fade-in">
        
        {/* 1. Hero Result Section */}
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
            You should choose the <br className="hidden md:block"/>
            <span className={recommendation.betterRegime === 'new' ? 'text-brand-400' : 'text-blue-400'}>
              {recommendation.betterRegime === 'new' ? 'New Tax Regime' : 'Old Tax Regime'}
            </span>
          </h1>
          
          <div className="inline-flex flex-col items-center p-6 md:p-8 rounded-3xl glass-card border border-surface-700 max-w-lg w-full relative overflow-hidden">
            <div className={`absolute top-0 left-0 w-full h-1 ${recommendation.betterRegime === 'new' ? 'bg-brand-500' : 'bg-blue-500'}`}></div>
            <p className="text-surface-400 text-sm tracking-widest uppercase font-semibold mb-2">Estimated Tax</p>
            <div className="text-5xl md:text-7xl font-bold text-white mb-4">
              ₹{fmt(betterTax)}
            </div>
            {savings > 0 && (
              <div className="badge text-base px-4 py-1">
                Saves you ₹{fmt(savings)}
              </div>
            )}
            <div className="text-surface-500 text-sm mt-4">
              If you chose the other regime, you'd pay ₹{fmt(worseTax)}
            </div>
          </div>
        </div>

        {/* 2. Marginal Relief Alert */}
        {recommendation.marginalReliefAlert && (
          <div className="mb-12 p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-4">
            <div className="mt-1">
              <svg className="w-6 h-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div>
              <h4 className="text-lg font-bold text-amber-500 mb-1">Marginal Relief Applied</h4>
              <p className="text-surface-300 text-sm">
                Because your income is just slightly above the tax-free limit, the government limits your tax to the exact amount you earned above the limit. We've automatically reduced your tax by ₹{fmt(recommendation.marginalReliefAmount)} to account for this.
              </p>
            </div>
          </div>
        )}

        {/* 3. Detailed Breakdown */}
        <h2 className="text-2xl font-bold text-white mb-6">Detailed Calculation</h2>
        <div className="glass-card overflow-hidden mb-16 border border-surface-800">
          <table className="w-full text-left text-sm md:text-base">
            <thead className="bg-surface-800/80">
              <tr>
                <th className="p-4 md:p-6 font-medium text-surface-400 w-1/2">Component</th>
                <th className="p-4 md:p-6 font-semibold text-white">Old Regime</th>
                <th className="p-4 md:p-6 font-semibold text-brand-300">New Regime</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-800/50">
              {/* Income */}
              <tr>
                <td className="p-4 md:p-6 text-surface-200 font-medium">Estimated Gross Income</td>
                <td className="p-4 md:p-6 text-white">₹{fmt(oldRegime.grossSalary)}</td>
                <td className="p-4 md:p-6 text-white">₹{fmt(newRegime.grossSalary)}</td>
              </tr>
              
              {/* Exemptions */}
              <tr className="bg-surface-900/30">
                <td className="p-4 md:p-6 text-surface-400 pl-8">HRA Exemption</td>
                <td className="p-4 md:p-6 text-red-400">-₹{fmt(oldRegime.exemptHRA)}</td>
                <td className="p-4 md:p-6 text-surface-600">—</td>
              </tr>
              <tr className="bg-surface-900/30">
                <td className="p-4 md:p-6 text-surface-400 pl-8">Standard Deduction</td>
                <td className="p-4 md:p-6 text-red-400">-₹50,000</td>
                <td className="p-4 md:p-6 text-red-400">-₹75,000</td>
              </tr>
              <tr className="bg-surface-900/30">
                <td className="p-4 md:p-6 text-surface-400 pl-8">Professional Tax</td>
                <td className="p-4 md:p-6 text-red-400">-₹{fmt(oldRegime.professionalTax)}</td>
                <td className="p-4 md:p-6 text-surface-600">—</td>
              </tr>

              {/* Deductions */}
              <tr>
                <td className="p-4 md:p-6 text-surface-200 font-medium">Deductions</td>
                <td className="p-4 md:p-6"></td>
                <td className="p-4 md:p-6"></td>
              </tr>
              <tr className="bg-surface-900/30">
                <td className="p-4 md:p-6 text-surface-400 pl-8">80C (EPF, LIC, etc.)</td>
                <td className="p-4 md:p-6 text-red-400">-₹{fmt(oldRegime.deductions?.section80C?.amount || 0)}</td>
                <td className="p-4 md:p-6 text-surface-600">—</td>
              </tr>
              <tr className="bg-surface-900/30">
                <td className="p-4 md:p-6 text-surface-400 pl-8">80CCD(1B) (NPS Self)</td>
                <td className="p-4 md:p-6 text-red-400">-₹{fmt(oldRegime.deductions?.section80CCD1B || 0)}</td>
                <td className="p-4 md:p-6 text-surface-600">—</td>
              </tr>
              <tr className="bg-surface-900/30">
                <td className="p-4 md:p-6 text-surface-400 pl-8">80CCD(2) (NPS Employer)</td>
                <td className="p-4 md:p-6 text-red-400">-₹{fmt(oldRegime.deductions?.section80CCD2 || 0)}</td>
                <td className="p-4 md:p-6 text-red-400">-₹{fmt(newRegime.employerNPS)}</td>
              </tr>
              <tr className="bg-surface-900/30">
                <td className="p-4 md:p-6 text-surface-400 pl-8">80D (Health Insurance)</td>
                <td className="p-4 md:p-6 text-red-400">-₹{fmt(oldRegime.deductions?.section80D?.total || 0)}</td>
                <td className="p-4 md:p-6 text-surface-600">—</td>
              </tr>
              <tr className="bg-surface-900/30">
                <td className="p-4 md:p-6 text-surface-400 pl-8">24(b) (Home Loan Int.)</td>
                <td className="p-4 md:p-6 text-red-400">-₹{fmt(oldRegime.deductions?.section24b || 0)}</td>
                <td className="p-4 md:p-6 text-surface-600">—</td>
              </tr>

              {/* Taxable */}
              <tr className="bg-surface-800/50">
                <td className="p-4 md:p-6 font-bold text-white text-base md:text-lg">Net Taxable Income</td>
                <td className="p-4 md:p-6 font-bold text-white text-base md:text-lg">₹{fmt(oldRegime.taxableIncome)}</td>
                <td className="p-4 md:p-6 font-bold text-white text-base md:text-lg">₹{fmt(newRegime.taxableIncome)}</td>
              </tr>

              {/* Final Math */}
              <tr>
                <td className="p-4 md:p-6 text-surface-400">Tax on Income</td>
                <td className="p-4 md:p-6 text-surface-200">₹{fmt(oldRegime.taxBeforeRebate)}</td>
                <td className="p-4 md:p-6 text-surface-200">₹{fmt(newRegime.taxBeforeRebate)}</td>
              </tr>
              {Math.max(oldRegime.rebate87A, newRegime.rebate87A) > 0 && (
                <tr>
                  <td className="p-4 md:p-6 text-surface-400">87A Rebate</td>
                  <td className="p-4 md:p-6 text-brand-400">-₹{fmt(oldRegime.rebate87A)}</td>
                  <td className="p-4 md:p-6 text-brand-400">-₹{fmt(newRegime.rebate87A)}</td>
                </tr>
              )}
              <tr>
                <td className="p-4 md:p-6 text-surface-400">+ 4% Health & Education Cess</td>
                <td className="p-4 md:p-6 text-surface-400">₹{fmt(oldRegime.cess)}</td>
                <td className="p-4 md:p-6 text-surface-400">₹{fmt(newRegime.cess)}</td>
              </tr>

              {/* Grand Total */}
              <tr className="bg-surface-800/80 border-t-2 border-surface-700">
                <td className="p-4 md:p-6 font-bold text-white text-lg md:text-xl">Final Tax Payable</td>
                <td className={`p-4 md:p-6 font-bold text-lg md:text-xl ${recommendation.betterRegime === 'old' ? 'text-brand-400' : 'text-white'}`}>
                  ₹{fmt(oldRegime.totalTax)}
                </td>
                <td className={`p-4 md:p-6 font-bold text-lg md:text-xl ${recommendation.betterRegime === 'new' ? 'text-brand-400' : 'text-white'}`}>
                  ₹{fmt(newRegime.totalTax)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 4. Tax Slabs Breakdown */}
        <h2 className="text-2xl font-bold text-white mb-6">Tax Slabs Breakdown</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {/* Old Regime Slabs */}
          <div className="glass-card p-5 md:p-6 border border-surface-800">
            <h3 className="text-lg font-bold text-white mb-4">Old Regime</h3>
            {oldRegime.taxBeforeRebate > 0 ? (
              <table className="w-full text-left text-sm md:text-base">
                <thead className="text-surface-400 border-b border-surface-800">
                  <tr>
                    <th className="pb-2 font-medium">Slab</th>
                    <th className="pb-2 font-medium text-right">Taxable Amount</th>
                    <th className="pb-2 font-medium text-right">Tax</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-800/50">
                  {oldRegime.slabBreakdown.filter(s => s.amountInSlab > 0).map((s, i) => (
                    <tr key={i}>
                      <td className="py-3 text-surface-200">{s.slab} <span className="text-surface-500">({s.rate * 100}%)</span></td>
                      <td className="py-3 text-white text-right">₹{fmt(s.amountInSlab)}</td>
                      <td className="py-3 text-brand-400 font-medium text-right">₹{fmt(s.tax)}</td>
                    </tr>
                  ))}
                  <tr className="bg-surface-800/30">
                    <td className="py-3 font-bold text-white">Total</td>
                    <td className="py-3 text-white text-right font-bold">₹{fmt(oldRegime.taxableIncome)}</td>
                    <td className="py-3 text-brand-400 text-right font-bold">₹{fmt(oldRegime.taxBeforeRebate)}</td>
                  </tr>
                </tbody>
              </table>
            ) : (
              <p className="text-surface-400">No tax applicable under slabs.</p>
            )}
          </div>

          {/* New Regime Slabs */}
          <div className="glass-card p-5 md:p-6 border border-surface-800">
            <h3 className="text-lg font-bold text-brand-300 mb-4">New Regime</h3>
            {newRegime.taxBeforeRebate > 0 ? (
              <table className="w-full text-left text-sm md:text-base">
                <thead className="text-surface-400 border-b border-surface-800">
                  <tr>
                    <th className="pb-2 font-medium">Slab</th>
                    <th className="pb-2 font-medium text-right">Taxable Amount</th>
                    <th className="pb-2 font-medium text-right">Tax</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-800/50">
                  {newRegime.slabBreakdown.filter(s => s.amountInSlab > 0).map((s, i) => (
                    <tr key={i}>
                      <td className="py-3 text-surface-200">{s.slab} <span className="text-surface-500">({s.rate * 100}%)</span></td>
                      <td className="py-3 text-white text-right">₹{fmt(s.amountInSlab)}</td>
                      <td className="py-3 text-brand-400 font-medium text-right">₹{fmt(s.tax)}</td>
                    </tr>
                  ))}
                  <tr className="bg-surface-800/30">
                    <td className="py-3 font-bold text-white">Total</td>
                    <td className="py-3 text-white text-right font-bold">₹{fmt(newRegime.taxableIncome)}</td>
                    <td className="py-3 text-brand-400 text-right font-bold">₹{fmt(newRegime.taxBeforeRebate)}</td>
                  </tr>
                </tbody>
              </table>
            ) : (
              <p className="text-surface-400">No tax applicable under slabs.</p>
            )}
          </div>
        </div>

        {/* 5. Smart Suggestions */}
        {suggestions && suggestions.length > 0 && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <svg className="w-6 h-6 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Ways to Save More
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {suggestions.map((sugg) => (
                <div key={sugg.id} className="p-5 rounded-2xl bg-surface-800/80 border border-surface-700 hover:border-surface-600 transition-colors">
                  <h4 className="font-bold text-white mb-2">{sugg.title}</h4>
                  <p className="text-sm text-surface-300 leading-relaxed">{sugg.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 border-t border-surface-800 pt-12">
          <button 
            onClick={() => navigate('/wizard')}
            className="btn-secondary w-full sm:w-auto px-8"
          >
            Edit My Details
          </button>
          <button 
            onClick={() => {
              // Copy to clipboard functionality could go here
              alert('Save feature coming soon!');
            }}
            className="btn-primary w-full sm:w-auto px-8"
          >
            Save Report
          </button>
        </div>

      </main>
    </div>
  );
}
