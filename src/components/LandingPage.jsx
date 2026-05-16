import React from 'react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-brand-500/30">
      {/* Hero Section */}
      <main className="flex-1 flex flex-col lg:flex-row items-center justify-center p-6 lg:p-16 max-w-7xl mx-auto w-full gap-12 lg:gap-24 relative z-10">
        
        {/* Left Column (60%) */}
        <div className="flex-1 space-y-8 animate-slide-up text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-800/50 border border-surface-700 text-brand-300 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse"></span>
            Updated for FY 2025-26 (AY 2026-27)
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] tracking-tight">
            Which tax regime <br className="hidden lg:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-brand-500">
              saves you more money?
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl text-surface-300 max-w-2xl leading-relaxed mx-auto lg:mx-0">
            Answer a few simple questions. Get your answer in 2 minutes. <br className="hidden sm:block"/>
            No sign-up. No data stored. Everything runs securely in your browser.
          </p>
          
          <div className="pt-4 flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
            <Link to="/wizard" className="btn-primary w-full sm:w-auto text-lg px-10 py-5">
              Calculate My Tax 
              <svg className="w-5 h-5 ml-1 -mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
            
            <div className="flex items-center gap-3 text-surface-400 text-sm font-medium">
              <svg className="w-5 h-5 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              100% Private & Secure
            </div>
          </div>
        </div>

        {/* Right Column (40%) - Result Card Mockup */}
        <div className="w-full lg:w-[450px] relative animate-fade-in" style={{ animationDelay: '0.2s' }}>
          {/* Decorative blur elements behind the card */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-500/20 blur-[100px] rounded-full z-0 pointer-events-none"></div>
          
          <div className="glass-card p-6 relative z-10 shadow-2xl border-surface-700/50 bg-surface-900/80 transform lg:-rotate-2 hover:rotate-0 transition-transform duration-500">
            
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-brand-500/20 text-brand-400 mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white">Pick the New Regime</h3>
              <p className="text-brand-400 font-semibold mt-1">You save ₹23,400</p>
            </div>

            <div className="space-y-4">
              {/* Old Regime Row */}
              <div className="flex items-center justify-between p-4 rounded-xl border border-surface-700 bg-surface-800/50 opacity-60">
                <div>
                  <div className="text-sm font-medium text-surface-400">Old Regime Tax</div>
                  <div className="text-lg font-bold text-white mt-1">₹1,20,900</div>
                </div>
                <div className="h-2 w-16 bg-surface-600 rounded-full overflow-hidden">
                  <div className="h-full bg-surface-400 w-full"></div>
                </div>
              </div>

              {/* New Regime Row (Winner) */}
              <div className="flex items-center justify-between p-4 rounded-xl border-2 border-brand-500/50 bg-brand-500/10 shadow-[inset_0_0_20px_rgba(39,163,102,0.1)] relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-500"></div>
                <div>
                  <div className="text-sm font-semibold text-brand-300">New Regime Tax</div>
                  <div className="text-2xl font-black text-white mt-1">₹97,500</div>
                </div>
                <div className="h-2 w-16 bg-surface-700 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-500 w-[75%]"></div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-surface-700/50 flex justify-center gap-2">
              <div className="w-2 h-2 rounded-full bg-surface-600"></div>
              <div className="w-2 h-2 rounded-full bg-surface-600"></div>
              <div className="w-8 h-2 rounded-full bg-brand-500"></div>
            </div>
            
            {/* Absolute floating element for "live" feel */}
            <div className="absolute -right-6 -bottom-6 glass-card p-4 flex items-center gap-3 shadow-xl animate-float">
               <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
               </div>
               <div>
                 <div className="text-xs text-surface-400 font-medium">Smart Comparison</div>
                 <div className="text-sm font-bold text-white">Live Updates</div>
               </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-surface-800 text-center text-surface-500 text-sm max-w-5xl mx-auto w-full relative z-10">
        <p>
          This calculator provides estimates based on publicly available Indian income tax rules for FY 2025-26. 
          It does not constitute tax advice. For complex situations (capital gains, business income), consult a CA.
        </p>
      </footer>
    </div>
  );
}
