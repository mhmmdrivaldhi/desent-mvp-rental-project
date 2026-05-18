'use client';

import React, { useState } from 'react';
import { useWorkspaceStore } from '@/store/useWorkspaceStore';
import { 
  CreditCard, 
  Wallet, 
  Building2, 
  MapPin, 
  User, 
  Mail, 
  Phone, 
  ArrowLeft, 
  ShieldCheck, 
  Sparkles
} from 'lucide-react';

const LoadingSteps = [
  'Validating custom workspace configurations...',
  'Securing premium handcrafted wood and mesh items from our Ubud hub...',
  'Scheduling delivery and calibration team (ETA 24-48 hours)...',
  'Finalizing carbon-neutral transport logistics and setup details...',
  'Generating your secure digital rental contract...'
];

export default function CheckoutForm() {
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
    updateBillingInfo,
    setStep
  } = useWorkspaceStore();

  const [isLoading, setIsLoading] = useState(false);
  const [loadingStepIdx, setLoadingStepIdx] = useState(0);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  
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
  const safetyDeposit = baseMonthly;

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!billingInfo.name.trim()) errors.name = 'Full name is required';
    if (!billingInfo.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(billingInfo.email)) {
      errors.email = 'Please enter a valid email';
    }
    if (!billingInfo.phone.trim()) errors.phone = 'Indonesian or international phone is required';
    if (!billingInfo.address.trim()) errors.address = 'Villa name or delivery address in Bali is required';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    setLoadingStepIdx(0);

    const stepInterval = setInterval(() => {
      setLoadingStepIdx((prev) => {
        if (prev >= LoadingSteps.length - 1) {
          clearInterval(stepInterval);
          setTimeout(() => {
            setIsLoading(false);
            setStep('success');
          }, 800);
          return prev;
        }
        return prev + 1;
      });
    }, 1200);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in-up">
      <button
        onClick={() => setStep('configurator')}
        className="flex items-center gap-2 text-sm font-semibold text-forest-green hover:text-accent-gold mb-6 transition-colors duration-200 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Configurator
      </button>
      {isLoading ? (
        <div className="bg-white border border-[#efebdf] rounded-3xl p-8 sm:p-16 max-w-2xl mx-auto flex flex-col items-center justify-center text-center premium-shadow-lg min-h-[460px]">
          <div className="relative mb-8">
            <div className="w-20 h-20 rounded-full border-4 border-[#efebdf] border-t-accent-gold animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center text-forest-green animate-pulse">
              <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current">
                <path d="M4 18h16V6H4v12zm2-10h12v8H6V8zm-4 12h20v2H2v-2z" />
              </svg>
            </div>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-forest-green mb-4">
            Creating Your Workspace Sanctuary
          </h3>
          <div className="h-2 bg-[#efebdf] w-full max-w-md rounded-full overflow-hidden mb-6 relative">
            {/* Dynamic Progress Bar */}
            <div 
              className="bg-forest-green h-full rounded-full transition-all duration-1000 ease-out" 
              style={{ width: `${((loadingStepIdx + 1) / LoadingSteps.length) * 100}%` }}
            />
          </div>
          <div className="min-h-[50px] flex items-center justify-center px-4">
            <p className="text-sm sm:text-base text-forest-green/70 font-semibold animate-pulse italic leading-relaxed max-w-lg">
              "{LoadingSteps[loadingStepIdx]}"
            </p>
          </div>
          <div className="mt-8 flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-4 py-2 rounded-full border border-emerald-100">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Eco-pledge active: 10 Bali trees registered to your order!</span>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form onSubmit={handleSubmit} className="lg:col-span-7 bg-white border border-[#efebdf] rounded-3xl p-6 sm:p-8 flex flex-col gap-6 premium-shadow-lg">
            <div>
              <h2 className="font-serif text-2xl font-bold text-forest-green">Island Delivery & Rental Agreement</h2>
              <p className="text-xs text-forest-green/50 mt-1">
                Provide villa information. No upfront payment required; pay during setup assembly.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5 col-span-2">
                <label className="text-xs font-bold text-forest-green/70 uppercase tracking-wide flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-accent-gold" />
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Liam Henderson"
                  value={billingInfo.name}
                  onChange={(e) => updateBillingInfo({ name: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border bg-[#faf8f5] text-sm text-forest-green font-medium focus:outline-none focus:ring-2 focus:ring-accent-gold/40 focus:bg-white transition-all ${
                    formErrors.name ? 'border-red-400 focus:ring-red-200' : 'border-[#efebdf]'
                  }`}
                />
                {formErrors.name && <span className="text-[10px] font-bold text-red-500">{formErrors.name}</span>}
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-forest-green/70 uppercase tracking-wide flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-accent-gold" />
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="e.g. liam@workspace.io"
                  value={billingInfo.email}
                  onChange={(e) => updateBillingInfo({ email: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border bg-[#faf8f5] text-sm text-forest-green font-medium focus:outline-none focus:ring-2 focus:ring-accent-gold/40 focus:bg-white transition-all ${
                    formErrors.email ? 'border-red-400 focus:ring-red-200' : 'border-[#efebdf]'
                  }`}
                />
                {formErrors.email && <span className="text-[10px] font-bold text-red-500">{formErrors.email}</span>}
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-forest-green/70 uppercase tracking-wide flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-accent-gold" />
                  WhatsApp / Phone
                </label>
                <input
                  type="tel"
                  placeholder="e.g. +62 812-3456-7890"
                  value={billingInfo.phone}
                  onChange={(e) => updateBillingInfo({ phone: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border bg-[#faf8f5] text-sm text-forest-green font-medium focus:outline-none focus:ring-2 focus:ring-accent-gold/40 focus:bg-white transition-all ${
                    formErrors.phone ? 'border-red-400 focus:ring-red-200' : 'border-[#efebdf]'
                  }`}
                />
                {formErrors.phone && <span className="text-[10px] font-bold text-red-500">{formErrors.phone}</span>}
              </div>
              <div className="flex flex-col gap-1.5 col-span-2">
                <label className="text-xs font-bold text-forest-green/70 uppercase tracking-wide flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-accent-gold" />
                  Bali Villa / Co-living / Studio Address
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g. Villa Hibiscus, Room B3, Jl. Batu Bolong No. 45, Canggu, Bali"
                  value={billingInfo.address}
                  onChange={(e) => updateBillingInfo({ address: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border bg-[#faf8f5] text-sm text-forest-green font-medium focus:outline-none focus:ring-2 focus:ring-accent-gold/40 focus:bg-white transition-all resize-none ${
                    formErrors.address ? 'border-red-400 focus:ring-red-200' : 'border-[#efebdf]'
                  }`}
                />
                {formErrors.address && <span className="text-[10px] font-bold text-red-500">{formErrors.address}</span>}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <label className="text-xs font-bold text-forest-green/70 uppercase tracking-wide">
                Simulated Payment Method
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div
                  onClick={() => updateBillingInfo({ paymentMethod: 'card' })}
                  className={`border-2 rounded-2xl p-4 flex flex-col justify-between gap-3 cursor-pointer transition-all ${
                    billingInfo.paymentMethod === 'card' 
                      ? 'border-accent-gold bg-accent-gold/5' 
                      : 'border-[#efebdf] hover:border-forest-green/20'
                  }`}
                >
                  <CreditCard className={`w-5 h-5 ${billingInfo.paymentMethod === 'card' ? 'text-accent-gold' : 'text-forest-green/60'}`} />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-forest-green">Card</span>
                    <span className="text-[10px] text-forest-green/50">Visa, MasterCard</span>
                  </div>
                </div>
                <div
                  onClick={() => updateBillingInfo({ paymentMethod: 'bank_transfer' })}
                  className={`border-2 rounded-2xl p-4 flex flex-col justify-between gap-3 cursor-pointer transition-all ${
                    billingInfo.paymentMethod === 'bank_transfer' 
                      ? 'border-accent-gold bg-accent-gold/5' 
                      : 'border-[#efebdf] hover:border-forest-green/20'
                  }`}
                >
                  <Building2 className={`w-5 h-5 ${billingInfo.paymentMethod === 'bank_transfer' ? 'text-accent-gold' : 'text-forest-green/60'}`} />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-forest-green">Bank Transfer</span>
                    <span className="text-[10px] text-forest-green/50">Indonesian Local BCA / Mandiri</span>
                  </div>
                </div>
                <div
                  onClick={() => updateBillingInfo({ paymentMethod: 'e_wallet' })}
                  className={`border-2 rounded-2xl p-4 flex flex-col justify-between gap-3 cursor-pointer transition-all ${
                    billingInfo.paymentMethod === 'e_wallet' 
                      ? 'border-accent-gold bg-accent-gold/5' 
                      : 'border-[#efebdf] hover:border-forest-green/20'
                  }`}
                >
                  <Wallet className={`w-5 h-5 ${billingInfo.paymentMethod === 'e_wallet' ? 'text-accent-gold' : 'text-forest-green/60'}`} />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-forest-green">E-Wallet</span>
                    <span className="text-[10px] text-forest-green/50">GoPay, OVO, QRIS QR code</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#faf8f5] border border-[#efebdf] rounded-2xl p-4 text-xs text-forest-green/70 font-medium">
              {billingInfo.paymentMethod === 'card' ? (
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between">
                    <span>Card Number</span>
                    <span>•••• •••• •••• 4890</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Expiration & CVC</span>
                    <span>08 / 29 · •••</span>
                  </div>
                  <p className="text-[10px] text-forest-green/45 mt-1">
                    *Fictional Sandbox Card. Your card will not be billed. Pay upon setup is also supported!
                  </p>
                </div>
              ) : billingInfo.paymentMethod === 'bank_transfer' ? (
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between">
                    <span>Indonesian BCA Virtual Account</span>
                    <span className="font-mono font-bold text-forest-green">8025 8123 4567 890</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Account Holder</span>
                    <span>DESENT BALI RENTALS</span>
                  </div>
                  <p className="text-[10px] text-forest-green/45 mt-1">
                    Please transfer exactly the grand total amount. We authorize upon receipt of confirmation.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 text-center py-2">
                  <div className="w-24 h-24 bg-white border border-[#efebdf] rounded-xl flex items-center justify-center p-1.5">
                    <svg viewBox="0 0 100 100" className="w-full h-full fill-forest-green">
                      <rect x="10" y="10" width="20" height="20" />
                      <rect x="70" y="10" width="20" height="20" />
                      <rect x="10" y="70" width="20" height="20" />
                      <rect x="40" y="40" width="20" height="20" />
                      <rect x="45" y="15" width="10" height="15" />
                      <rect x="15" y="45" width="15" height="10" />
                      <rect x="75" y="45" width="10" height="20" />
                      <rect x="45" y="75" width="25" height="10" />
                    </svg>
                  </div>
                  <span className="text-[10px] text-forest-green/50 uppercase tracking-widest font-bold">Scan to pay with GoPay or OVO</span>
                </div>
              )}
            </div>
            <div className="flex items-center gap-3 bg-emerald-50 text-emerald-800 p-4 rounded-2xl border border-emerald-100">
              <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <p className="text-xs leading-relaxed font-semibold">
                <strong>Zero-risk Guarantee:</strong> Cancellations are completely free. If you're not satisfied, we will swap items or refund your deposit on the spot.
              </p>
            </div>
            <button
              type="submit"
              className="w-full bg-forest-green hover:bg-secondary-green text-soft-cream py-4.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-md transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <span>Confirm & Rent Workspace</span>
            </button>
          </form>
          <section className="lg:col-span-5 bg-white border border-[#efebdf] rounded-3xl p-6 sm:p-8 flex flex-col gap-6 premium-shadow-lg w-full">
            <div className="border-b border-[#efebdf]/50 pb-4">
              <h3 className="font-serif text-lg font-bold text-forest-green">Workspace Setup Summary</h3>
              <p className="text-xs text-forest-green/50 mt-0.5">Summary of elements being shipped.</p>
            </div>
            <div className="flex flex-col gap-3.5 max-h-[300px] overflow-y-auto pr-1.5 custom-scrollbar border-b border-[#efebdf]/50 pb-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-forest-green">{selectedDesk.name}</span>
                  <span className="text-[10px] text-accent-gold font-semibold uppercase">
                    Wood Stain: {selectedDesk.colors?.find(c => c.hex === selectedDeskColor)?.name}
                  </span>
                </div>
                <span className="font-mono text-sm text-forest-green/70">${selectedDesk.monthlyPrice}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-forest-green">{selectedChair.name}</span>
                  <span className="text-[10px] text-accent-gold font-semibold uppercase">
                    Seat Base: {selectedChair.colors?.find(c => c.hex === selectedChairColor)?.name}
                  </span>
                </div>
                <span className="font-mono text-sm text-forest-green/70">${selectedChair.monthlyPrice}</span>
              </div>
              {selectedMonitor && (
                <div className="flex items-center justify-between gap-4">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-forest-green">{selectedMonitor.name}</span>
                    <span className="text-[10px] text-forest-green/50">Display Overlay</span>
                  </div>
                  <span className="font-mono text-sm text-forest-green/70">${selectedMonitor.monthlyPrice}</span>
                </div>
              )}
              {selectedLighting && (
                <div className="flex items-center justify-between gap-4">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-forest-green">{selectedLighting.name}</span>
                    <span className="text-[10px] text-forest-green/50">Ambient Lighting</span>
                  </div>
                  <span className="font-mono text-sm text-forest-green/70">${selectedLighting.monthlyPrice}</span>
                </div>
              )}
              {selectedAccessories.map((acc) => (
                <div key={acc.id} className="flex items-center justify-between gap-4">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-forest-green">{acc.name}</span>
                    <span className="text-[10px] text-forest-green/50">Custom Add-on</span>
                  </div>
                  <span className="font-mono text-sm text-forest-green/70">${acc.monthlyPrice}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs font-medium text-forest-green/60">
                <span>Lease Contract Duration</span>
                <span className="font-bold text-forest-green">{rentalDuration} Months ({rentalDuration === 1 ? 'Flexible' : 'Leased'})</span>
              </div>
              <div className="flex items-center justify-between text-xs font-medium text-forest-green/60">
                <span>Setup Sets Quantity</span>
                <span className="font-bold text-forest-green">{quantity} Setups</span>
              </div>
              <div className="bg-[#faf8f5] border border-[#efebdf]/50 rounded-2xl p-4 flex flex-col gap-2 mt-2">
                <div className="flex justify-between text-xs font-medium text-forest-green/60">
                  <span>Standard Base Rent</span>
                  <span className="font-mono">${baseMonthly}/mo</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-xs font-bold text-emerald-700">
                    <span>Lease Term Discount ({discountPercent}%)</span>
                    <span className="font-mono">-${discountAmount}/mo</span>
                  </div>
                )}
                <div className="flex justify-between text-xs font-medium text-forest-green/60">
                  <span>Refundable Safety Deposit</span>
                  <span className="font-mono">${safetyDeposit}</span>
                </div>
                <div className="flex justify-between text-xs font-medium text-forest-green/60">
                  <span>Delivery, Setup & Calibration</span>
                  <span className="text-emerald-700 font-bold uppercase">FREE IN BALI</span>
                </div>
                <div className="h-px bg-[#efebdf] my-1" />
                <div className="flex justify-between items-baseline pt-1">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-forest-green">Total Rent Payment</span>
                    <span className="text-[10px] text-forest-green/50 font-medium">Pay monthly, starting post-setup</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="font-mono text-lg font-extrabold text-forest-green">
                      ${grandTotal}
                    </span>
                    <span className="text-[9px] uppercase tracking-wider text-forest-green/45 font-bold -mt-0.5">/ month</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
