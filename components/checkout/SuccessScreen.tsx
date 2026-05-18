'use client';

import { useWorkspaceStore } from '@/store/useWorkspaceStore';
import { Check, Calendar, Truck, RefreshCw, Leaf, PhoneCall } from 'lucide-react';

export default function SuccessScreen() {
  const {
    selectedDesk,
    selectedChair,
    selectedMonitor,
    selectedLighting,
    selectedAccessories,
    selectedDeskColor,
    selectedChairColor,
    rentalDuration,
    quantity,
    billingInfo,
    resetWorkspace
  } = useWorkspaceStore();

  const calculateBasePrice = () => {
    let total = selectedDesk.monthlyPrice + selectedChair.monthlyPrice;
    if (selectedMonitor) total += selectedMonitor.monthlyPrice;
    if (selectedLighting) total += selectedLighting.monthlyPrice;
    selectedAccessories.forEach(acc => {
      total += acc.monthlyPrice;
    });
    return total;
  };

  const baseMonthly = calculateBasePrice();
  const getDiscountPercent = (months: number) => {
    if (months === 3) return 5;
    if (months === 6) return 15;
    if (months === 12) return 25;
    if (months === 24) return 35;
    return 0;
  };

  const discountPercent = getDiscountPercent(rentalDuration);
  const discountAmount = Math.round(baseMonthly * (discountPercent / 100));
  const finalMonthly = baseMonthly - discountAmount;
  const grandTotal = finalMonthly * quantity;

  const getDeliveryDateStr = () => {
    const date = new Date();
    date.setDate(date.getDate() + 2);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in-up">
      <div className="bg-white border border-[#efebdf] rounded-3xl p-6 sm:p-10 text-center premium-shadow-lg flex flex-col items-center justify-center mb-8">
        <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-6 relative">
          <div className="absolute inset-0 rounded-full border-4 border-emerald-500/20 animate-ping" />
          <Check className="w-8 h-8" />
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-forest-green mb-3">
          Your Workspace is Ready!
        </h1>
        <p className="text-sm sm:text-base text-forest-green/75 max-w-lg leading-relaxed mb-6 font-medium">
          Congratulations, <strong>{billingInfo.name || 'Creator'}</strong>! Your premium, consciously-crafted productivity sanctuary has been secured and registered for carbon-neutral delivery.
        </p>
        <div className="flex items-center gap-2.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-100 px-4 py-2.5 rounded-full mb-2">
          <Leaf className="w-4 h-4 text-emerald-600 animate-pulse" />
          <span>10 Native Trees planted in Bedugul, Bali under your name!</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white border border-[#efebdf] rounded-3xl p-6 premium-shadow-lg flex flex-col justify-between gap-5">
          <div>
            <h3 className="font-serif text-lg font-bold text-forest-green flex items-center gap-2">
              <Truck className="w-4.5 h-4.5 text-accent-gold" />
              Delivery Details
            </h3>
            <p className="text-xs text-forest-green/50 mt-0.5">Where your desk is heading in Bali.</p>
          </div>
          <div className="flex flex-col gap-3 text-xs">
            <div className="flex flex-col gap-0.5">
              <span className="font-bold text-forest-green/60 uppercase tracking-wide text-[10px]">Contact Person</span>
              <span className="font-bold text-forest-green">{billingInfo.name || 'Liam Henderson'}</span>
              <span className="text-forest-green/70">{billingInfo.email}</span>
            </div>
            <div className="flex flex-col gap-0.5 border-t border-[#efebdf]/50 pt-2.5">
              <span className="font-bold text-forest-green/60 uppercase tracking-wide text-[10px]">WhatsApp Phone</span>
              <span className="font-bold text-forest-green">{billingInfo.phone || '+62 812-3456-7890'}</span>
            </div>
            <div className="flex flex-col gap-0.5 border-t border-[#efebdf]/50 pt-2.5">
              <span className="font-bold text-forest-green/60 uppercase tracking-wide text-[10px]">Villa / Shipping Address</span>
              <span className="font-bold text-forest-green leading-relaxed">{billingInfo.address || 'Villa Sunset, Room A, Canggu, Bali'}</span>
            </div>
          </div>
          <div className="bg-[#faf8f5] border border-[#efebdf] p-3.5 rounded-2xl flex items-start gap-2.5 text-[11px] font-semibold text-forest-green/80">
            <PhoneCall className="w-4.5 h-4.5 text-accent-gold flex-shrink-0" />
            <p className="leading-relaxed">
              We've dispatched a coordination SMS. Our assembly specialist will WhatsApp you tomorrow to confirm gate access and villa arrival timing!
            </p>
          </div>
        </div>
        <div className="bg-white border border-[#efebdf] rounded-3xl p-6 premium-shadow-lg flex flex-col justify-between gap-5">
          <div>
            <h3 className="font-serif text-lg font-bold text-forest-green flex items-center gap-2">
              <Calendar className="w-4.5 h-4.5 text-accent-gold" />
              Schedule & Rental Terms
            </h3>
            <p className="text-xs text-forest-green/50 mt-0.5">Estimated timeline & pricing contract.</p>
          </div>
          <div className="flex flex-col gap-3 text-xs border-b border-[#efebdf]/50 pb-3">
            <div className="flex justify-between">
              <span className="font-medium text-forest-green/60">Estimated Assembly Date</span>
              <span className="font-bold text-forest-green text-right">{getDeliveryDateStr()}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium text-forest-green/60">Delivery Window</span>
              <span className="font-bold text-forest-green text-right">10:00 AM - 12:00 PM</span>
            </div>
            <div className="flex justify-between border-t border-[#efebdf]/50 pt-2.5">
              <span className="font-medium text-forest-green/60">Rental Lease Period</span>
              <span className="font-bold text-forest-green text-right">{rentalDuration} Months</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium text-forest-green/60">Quantity of Setups</span>
              <span className="font-bold text-forest-green text-right">{quantity} {quantity === 1 ? 'Unit' : 'Units'}</span>
            </div>
          </div>
          <div className="bg-[#faf8f5] border border-[#efebdf] p-4 rounded-2xl flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-forest-green/50 uppercase tracking-widest">Monthly Rent Total</span>
              <span className="text-[9px] text-[#2b4239]/65">Payable monthly starting post-setup</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="font-mono text-xl font-extrabold text-forest-green">
                ${grandTotal}
              </span>
              <span className="text-[9px] uppercase tracking-wider text-forest-green/40 font-bold -mt-1">/ month</span>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white border border-[#efebdf] rounded-3xl p-6 sm:p-8 premium-shadow-lg mb-8">
        <h3 className="font-serif text-base font-bold text-forest-green mb-4">Workspace Assembly Inventory</h3> 
        <div className="flex flex-col gap-3.5 text-sm">
          <div className="flex justify-between border-b border-[#efebdf]/40 pb-2">
            <div className="flex flex-col">
              <span className="font-bold text-forest-green">{selectedDesk.name}</span>
              <span className="text-xs text-forest-green/60">Wood grain stain: <span className="font-semibold text-accent-gold">{selectedDesk.colors?.find(c => c.hex === selectedDeskColor)?.name}</span></span>
            </div>
            <span className="font-mono text-forest-green/60">${selectedDesk.monthlyPrice}/mo</span>
          </div>
          <div className="flex justify-between border-b border-[#efebdf]/40 pb-2">
            <div className="flex flex-col">
              <span className="font-bold text-forest-green">{selectedChair.name}</span>
              <span className="text-xs text-forest-green/60">Seat styling color: <span className="font-semibold text-accent-gold">{selectedChair.colors?.find(c => c.hex === selectedChairColor)?.name}</span></span>
            </div>
            <span className="font-mono text-forest-green/60">${selectedChair.monthlyPrice}/mo</span>
          </div>
          {selectedMonitor && (
            <div className="flex justify-between border-b border-[#efebdf]/40 pb-2">
              <span className="font-bold text-forest-green">{selectedMonitor.name}</span>
              <span className="font-mono text-forest-green/60">${selectedMonitor.monthlyPrice}/mo</span>
            </div>
          )}
          {selectedLighting && (
            <div className="flex justify-between border-b border-[#efebdf]/40 pb-2">
              <span className="font-bold text-forest-green">{selectedLighting.name}</span>
              <span className="font-mono text-forest-green/60">${selectedLighting.monthlyPrice}/mo</span>
            </div>
          )}
          {selectedAccessories.map(acc => (
            <div key={acc.id} className="flex justify-between border-b border-[#efebdf]/40 pb-2">
              <span className="font-bold text-forest-green">{acc.name}</span>
              <span className="font-mono text-forest-green/60">${acc.monthlyPrice}/mo</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          onClick={resetWorkspace}
          className="w-full sm:w-auto bg-forest-green hover:bg-secondary-green text-soft-cream px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-md transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group cursor-pointer"
        >
          <RefreshCw className="w-4 h-4 transition-transform duration-500 group-hover:rotate-180" />
          <span>Configure Another Workspace</span>
        </button>
      </div>
    </div>
  );
}
