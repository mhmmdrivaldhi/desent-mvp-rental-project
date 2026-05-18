'use client';

import { useWorkspaceStore } from '@/store/useWorkspaceStore';
import { Compass, ShoppingBag } from 'lucide-react';

export default function Navbar() {
  const { selectedDesk, selectedChair, selectedMonitor, selectedLighting, selectedAccessories, step, setStep } = useWorkspaceStore();

  const calculateMonthlyTotal = () => {
    let total = selectedDesk.monthlyPrice + selectedChair.monthlyPrice;
    if (selectedMonitor) total += selectedMonitor.monthlyPrice;
    if (selectedLighting) total += selectedLighting.monthlyPrice;
    selectedAccessories.forEach((acc) => {
      total += acc.monthlyPrice;
    });
    return total;
  };

  const monthlyPrice = calculateMonthlyTotal();

  return (
    <header className="sticky top-0 z-50 w-full bg-[#faf8f5]/85 backdrop-blur-md border-b border-[#efebdf]/50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setStep('configurator')}>
          <div className="w-10 h-10 rounded-xl bg-forest-green flex items-center justify-center text-[#faf8f5] shadow-md transition-transform duration-300 hover:scale-105">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
              <path d="M4 18h16V6H4v12zm2-10h12v8H6V8zm-4 12h20v2H2v-2z" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl font-bold tracking-tight text-forest-green">DESENT</span>
            <span className="text-[10px] uppercase tracking-widest font-semibold text-accent-gold -mt-1">Bali Workspaces</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-forest-green/80">
          <button 
            onClick={() => setStep('configurator')}
            className={`transition-colors duration-200 hover:text-forest-green flex items-center gap-1.5 ${step === 'configurator' ? 'text-forest-green font-bold' : ''}`}
          >
            <Compass className="w-4 h-4 text-accent-gold" />
            Workspace Configurator
          </button>
        </nav>
        <div className="flex items-center gap-4">
          <div className="glassmorphism rounded-full px-4 py-2 flex items-center gap-2 border border-forest-green/10 shadow-sm transition-all duration-300 hover:border-accent-gold hover:shadow-md">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <div className="text-xs text-forest-green/70 font-medium">
              <span className="hidden sm:inline">Monthly: </span>
              <span className="text-sm font-bold text-forest-green font-mono">${monthlyPrice}</span>
              <span className="text-[10px]">/mo</span>
            </div>
          </div>
          {step === 'configurator' ? (
            <button
              onClick={() => setStep('checkout')}
              className="bg-forest-green hover:bg-secondary-green text-soft-cream px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 shadow-sm transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group"
            >
              <ShoppingBag className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              <span>Rent Setup</span>
            </button>
          ) : (
            <button
              onClick={() => setStep('configurator')}
              className="border border-forest-green/20 hover:border-forest-green text-forest-green px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300"
            >
              Back to Editor
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
