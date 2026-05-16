import React from 'react';

export default function LivePreviewPanel({ results }) {
  if (!results) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-8 border-l border-surface-800 bg-surface-950/50">
        <div className="w-16 h-16 rounded-full bg-surface-800 flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-surface-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Live Tax Preview</h3>
        <p className="text-surface-400">
          Enter your monthly salary to see your tax calculation update in real-time.
        </p>
      </div>
    );
  }

  const { oldRegime, newRegime, recommendation } = results;

  const fmt = (num) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(num);

  return (
    <div className="h-full overflow-y-auto border-l border-surface-800 bg-surface-950/50 p-6 xl:p-8 custom-scrollbar flex flex-col">
      <h3 className="text-xl font-bold text-white mb-6">Live Preview</h3>

      {/* Income Summary */}
      <div className="glass-card p-5 mb-6 shrink-0">
        <h4 className="section-label mb-3">Income Summary</h4>
        <div className="flex justify-between items-end">
          <div className="text-surface-300">Estimated Gross Income</div>
          <div className="text-2xl font-bold text-white">₹{fmt(oldRegime.grossSalary)}</div>
        </div>
        <div className="text-xs text-surface-500 mt-1 text-right">
          (Based on in-hand + estimated deductions)
        </div>
      </div>

      {/* Winning Indicator */}
      <div className={`p-5 rounded-xl mb-6 shrink-0 border ${recommendation.betterRegime === 'new' ? 'border-brand-500 bg-brand-500/10' : 'border-blue-500 bg-blue-500/10'}`}>
        <div className="text-sm font-semibold mb-1" style={{ color: recommendation.betterRegime === 'new' ? '#49bd83' : '#60a5fa' }}>
          {recommendation.betterRegime === 'new' ? 'New Regime is better' : 'Old Regime is better'}
        </div>
        <div className="text-white text-lg">
          Saves you <strong className="font-bold">₹{fmt(recommendation.savingsAmount)}</strong>
        </div>
      </div>

      {/* Side-by-Side Comparison */}
      <h4 className="section-label mb-3 shrink-0">Comparison</h4>
      <div className="glass-card overflow-hidden mb-6 shrink-0">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface-800/50">
            <tr>
              <th className="p-3 font-medium text-surface-400"></th>
              <th className="p-3 font-semibold text-white">Old</th>
              <th className="p-3 font-semibold text-brand-300">New</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-800/50">
            <tr>
              <td className="p-3 text-surface-300">Gross Income</td>
              <td className="p-3 text-white">₹{fmt(oldRegime.grossSalary)}</td>
              <td className="p-3 text-white">₹{fmt(newRegime.grossSalary)}</td>
            </tr>
            <tr>
              <td className="p-3 text-surface-300">Exemptions (HRA)</td>
              <td className="p-3 text-red-400">-₹{fmt(oldRegime.exemptHRA)}</td>
              <td className="p-3 text-surface-600">—</td>
            </tr>
            <tr>
              <td className="p-3 text-surface-300">Standard Ded.</td>
              <td className="p-3 text-red-400">-₹50,000</td>
              <td className="p-3 text-red-400">-₹75,000</td>
            </tr>
            <tr>
              <td className="p-3 text-surface-300">Other Ded.</td>
              <td className="p-3 text-red-400">-₹{fmt(oldRegime.totalDeductions)}</td>
              <td className="p-3 text-red-400">-₹{fmt(newRegime.employerNPS)}</td>
            </tr>
            <tr className="bg-surface-800/30">
              <td className="p-3 font-medium text-white">Taxable Income</td>
              <td className="p-3 font-medium text-white">₹{fmt(oldRegime.taxableIncome)}</td>
              <td className="p-3 font-medium text-white">₹{fmt(newRegime.taxableIncome)}</td>
            </tr>
            <tr>
              <td className="p-3 text-surface-300">Tax Before Rebate</td>
              <td className="p-3 text-surface-200">₹{fmt(oldRegime.taxBeforeRebate)}</td>
              <td className="p-3 text-surface-200">₹{fmt(newRegime.taxBeforeRebate)}</td>
            </tr>
            {Math.max(oldRegime.rebate87A, newRegime.rebate87A) > 0 && (
              <tr>
                <td className="p-3 text-surface-300">87A Rebate</td>
                <td className="p-3 text-brand-400">-₹{fmt(oldRegime.rebate87A)}</td>
                <td className="p-3 text-brand-400">-₹{fmt(newRegime.rebate87A)}</td>
              </tr>
            )}
            <tr>
              <td className="p-3 text-surface-300">+ 4% Cess</td>
              <td className="p-3 text-surface-400">₹{fmt(oldRegime.cess)}</td>
              <td className="p-3 text-surface-400">₹{fmt(newRegime.cess)}</td>
            </tr>
            <tr className="bg-surface-800/80">
              <td className="p-3 font-bold text-white">Total Tax</td>
              <td className={`p-3 font-bold text-lg ${recommendation.betterRegime === 'old' ? 'text-brand-400' : 'text-white'}`}>
                ₹{fmt(oldRegime.totalTax)}
              </td>
              <td className={`p-3 font-bold text-lg ${recommendation.betterRegime === 'new' ? 'text-brand-400' : 'text-white'}`}>
                ₹{fmt(newRegime.totalTax)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Accordion for Slabs Breakdown */}
      <details className="group shrink-0 mt-2 mb-8">
        <summary className="flex items-center gap-2 cursor-pointer outline-none">
          <svg className="w-5 h-5 text-surface-400 transition-transform group-open:rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-sm font-semibold text-surface-300 hover:text-white transition-colors">View Tax Slabs Breakdown</span>
        </summary>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 animate-fade-in">
          {/* Old Regime Slabs */}
          <div className="glass-card overflow-hidden border border-surface-800">
            <div className="bg-surface-800/80 p-2 px-3 text-xs font-bold text-white uppercase tracking-wider">Old Regime</div>
            {oldRegime.taxBeforeRebate > 0 ? (
              <table className="w-full text-left text-xs">
                <tbody className="divide-y divide-surface-800/50">
                  {oldRegime.slabBreakdown.filter(s => s.amountInSlab > 0).map((s, i) => (
                    <tr key={i}>
                      <td className="p-2 text-surface-300">{s.rate * 100}%</td>
                      <td className="p-2 text-white text-right">₹{fmt(s.amountInSlab)}</td>
                      <td className="p-2 text-brand-400 font-medium text-right">₹{fmt(s.tax)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="p-3 text-xs text-surface-400 text-center">No tax</div>
            )}
          </div>

          {/* New Regime Slabs */}
          <div className="glass-card overflow-hidden border border-surface-800">
            <div className="bg-surface-800/80 p-2 px-3 text-xs font-bold text-brand-300 uppercase tracking-wider">New Regime</div>
            {newRegime.taxBeforeRebate > 0 ? (
              <table className="w-full text-left text-xs">
                <tbody className="divide-y divide-surface-800/50">
                  {newRegime.slabBreakdown.filter(s => s.amountInSlab > 0).map((s, i) => (
                    <tr key={i}>
                      <td className="p-2 text-surface-300">{s.rate * 100}%</td>
                      <td className="p-2 text-white text-right">₹{fmt(s.amountInSlab)}</td>
                      <td className="p-2 text-brand-400 font-medium text-right">₹{fmt(s.tax)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="p-3 text-xs text-surface-400 text-center">No tax</div>
            )}
          </div>
        </div>
      </details>
    </div>
  );
}
