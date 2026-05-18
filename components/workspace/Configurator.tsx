'use client';

import { useState } from 'react';
import { useWorkspaceStore } from '@/store/useWorkspaceStore';
import { products } from '@/data/products';
import { Product } from '@/types';
import WorkspacePreview from './WorkspacePreview';
import { 
  Check, 
  Plus, 
  Minus, 
  Calendar, 
  Truck,
  ChevronRight,
  Sparkles,
  Sliders,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = [
  { id: 'desks', label: 'Desks', icon: '🪑' },
  { id: 'chairs', label: 'Chairs', icon: '🛋️' },
  { id: 'monitors', label: 'Displays', icon: '🖥️' },
  { id: 'lighting', label: 'Lighting', icon: '💡' },
  { id: 'accessories', label: 'Add-ons', icon: '🌿' }
] as const;

const DURATIONS = [
  { months: 1, discount: 0, label: 'Flexible' },
  { months: 3, discount: 5, label: '3 Months' },
  { months: 6, discount: 15, label: '6 Months' },
  { months: 12, discount: 25, label: '12 Months' },
  { months: 24, discount: 35, label: '24 Months' }
];

export default function Configurator() {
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
    selectProduct,
    deselectProduct,
    setDeskColor,
    setChairColor,
    setRentalDuration,
    setQuantity,
    setStep
  } = useWorkspaceStore();

  const [activeCategory, setActiveCategory] = useState<typeof CATEGORIES[number]['id']>('desks');

  const filteredProducts = products.filter(p => p.category === activeCategory);

  const isAccessorySelected = (id: string) => {
    return selectedAccessories.some(acc => acc.id === id);
  };

  const isProductSelected = (product: Product) => {
    if (product.category === 'desks') return selectedDesk.id === product.id;
    if (product.category === 'chairs') return selectedChair.id === product.id;
    if (product.category === 'monitors') return selectedMonitor?.id === product.id;
    if (product.category === 'lighting') return selectedLighting?.id === product.id;
    if (product.category === 'accessories') return isAccessorySelected(product.id);
    return false;
  };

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
  const selectedDurationObj = DURATIONS.find(d => d.months === rentalDuration) || DURATIONS[2];
  const discountAmount = Math.round(baseMonthly * (selectedDurationObj.discount / 100));
  const finalMonthly = baseMonthly - discountAmount;
  const grandTotal = finalMonthly * quantity;
  const safetyDeposit = baseMonthly; 

  const handleProductClick = (product: Product) => {
    if (product.category === 'accessories') {
      if (isAccessorySelected(product.id)) {
        deselectProduct('accessories', product.id);
      } else {
        selectProduct(product);
      }
    } else if (product.category === 'monitors') {
      if (selectedMonitor?.id === product.id) {
        deselectProduct('monitors');
      } else {
        selectProduct(product);
      }
    } else if (product.category === 'lighting') {
      if (selectedLighting?.id === product.id) {
        deselectProduct('lighting');
      } else {
        selectProduct(product);
      }
    } else {
      selectProduct(product);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in-up">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">  
        <section className="lg:col-span-4 flex flex-col gap-6 w-full">
          <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar scroll-smooth snap-x border-b border-[#efebdf]/50">
            {CATEGORIES.map(category => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold tracking-wide uppercase transition-all duration-300 whitespace-nowrap cursor-pointer snap-start ${
                    isActive 
                      ? 'bg-forest-green text-soft-cream shadow-sm' 
                      : 'bg-white text-forest-green/60 border border-[#efebdf] hover:border-forest-green/20 hover:text-forest-green'
                  }`}
                >
                  <span>{category.icon}</span>
                  <span>{category.label}</span>
                </button>
              );
            })}
          </div>
          <div className="flex flex-col gap-4 max-h-[580px] overflow-y-auto pr-1.5 custom-scrollbar">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-4"
              >
                {filteredProducts.map(product => {
                  const isSelected = isProductSelected(product);
                  return (
                    <div
                      key={product.id}
                      onClick={() => handleProductClick(product)}
                      className={`group relative rounded-2xl p-5 border-2 transition-all duration-300 cursor-pointer flex flex-col justify-between gap-3 bg-white ${
                        isSelected 
                          ? 'border-accent-gold shadow-md shadow-accent-gold/5' 
                          : 'border-[#efebdf]/60 hover:border-forest-green/20 hover:shadow-sm'
                      }`}
                    >
                      <div className="flex justify-between gap-4 items-start">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-serif text-base font-bold text-forest-green group-hover:text-secondary-green transition-colors">
                              {product.name}
                            </h3>
                            {isSelected && (
                              <div className="w-5 h-5 rounded-full bg-accent-gold flex items-center justify-center text-white scale-110">
                                <Check className="w-3.5 h-3.5" />
                              </div>
                            )}
                          </div>
                          <p className="text-xs text-forest-green/60 line-clamp-2 leading-relaxed">
                            {product.description}
                          </p>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="font-mono text-base font-bold text-forest-green">
                            ${product.monthlyPrice}
                          </span>
                          <span className="text-[9px] uppercase tracking-wider text-forest-green/40 font-bold">/mo</span>
                        </div>
                      </div>
                      {product.features && (
                        <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1 border-t border-[#efebdf]/40 pt-2.5">
                          {product.features.slice(0, 2).map((feat, idx) => (
                            <span key={idx} className="text-[10px] font-medium text-forest-green/50 flex items-center gap-1">
                              <Sparkles className="w-3 h-3 text-accent-gold" />
                              {feat}
                            </span>
                          ))}
                        </div>
                      )}
                      {isSelected && product.colors && (
                        <div className="mt-2 pt-2 border-t border-[#efebdf]/40 flex flex-col gap-2" onClick={e => e.stopPropagation()}>
                          <span className="text-[10px] uppercase tracking-wider font-bold text-forest-green/50">
                            Configure finish:
                          </span>
                          <div className="flex gap-2.5 items-center">
                            {product.colors.map(color => {
                              const isColorActive = product.category === 'desks' 
                                ? selectedDeskColor === color.hex 
                                : selectedChairColor === color.hex;
                              return (
                                <button
                                  key={color.name}
                                  onClick={() => {
                                    if (product.category === 'desks') setDeskColor(color.hex);
                                    if (product.category === 'chairs') setChairColor(color.hex);
                                  }}
                                  title={color.name}
                                  className={`w-6 h-6 rounded-full border-2 transition-all duration-300 relative ${
                                    isColorActive 
                                      ? 'border-forest-green scale-110 shadow-sm' 
                                      : 'border-transparent hover:scale-105'
                                  }`}
                                  style={{ backgroundColor: color.hex }}
                                >
                                  {isColorActive && (
                                    <span className="absolute inset-0 flex items-center justify-center">
                                      <span className="w-1.5 h-1.5 rounded-full bg-white mix-blend-difference" />
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                            <span className="text-[11px] font-bold text-accent-gold uppercase ml-1">
                              {product.category === 'desks' 
                                ? product.colors.find(c => c.hex === selectedDeskColor)?.name 
                                : product.colors.find(c => c.hex === selectedChairColor)?.name
                              }
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
        <section className="lg:col-span-5 flex flex-col gap-6 w-full items-center">
          <WorkspacePreview />
          <div className="w-full max-w-2xl bg-white/50 border border-[#efebdf] rounded-2xl p-4 flex justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Truck className="w-4.5 h-4.5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-forest-green">Free Setup & Install</span>
                <span className="text-[10px] text-forest-green/60">Island-wide delivered & calibrated</span>
              </div>
            </div>

            <div className="w-px bg-[#efebdf]" />

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <ShieldCheck className="w-4.5 h-4.5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-forest-green">Care & Swaps</span>
                <span className="text-[10px] text-forest-green/60">Swap items or modify specs anytime</span>
              </div>
            </div>
          </div>
        </section>
        <section className="lg:col-span-3 bg-white border border-[#efebdf] rounded-3xl p-6 flex flex-col gap-6 premium-shadow-lg w-full">
          <div className="border-b border-[#efebdf]/50 pb-4">
            <h2 className="font-serif text-lg font-bold text-forest-green flex items-center gap-2">
              <Sliders className="w-4.5 h-4.5 text-accent-gold" />
              Configuration Summary
            </h2>
            <p className="text-xs text-forest-green/50 mt-1">Review your selections & choose rental terms.</p>
          </div>
          <div className="flex flex-col gap-3.5 border-b border-[#efebdf]/50 pb-4">
            <div className="flex justify-between items-start gap-4">
              <div className="flex flex-col">
                <span className="text-xs font-bold text-forest-green">{selectedDesk.name}</span>
                <span className="text-[10px] text-forest-green/50">Desk Base</span>
              </div>
              <span className="font-mono text-sm text-forest-green/70">${selectedDesk.monthlyPrice}</span>
            </div>

            <div className="flex justify-between items-start gap-4">
              <div className="flex flex-col">
                <span className="text-xs font-bold text-forest-green">{selectedChair.name}</span>
                <span className="text-[10px] text-forest-green/50">Chair Base</span>
              </div>
              <span className="font-mono text-sm text-forest-green/70">${selectedChair.monthlyPrice}</span>
            </div>

            {selectedMonitor && (
              <div className="flex justify-between items-start gap-4">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-forest-green">{selectedMonitor.name}</span>
                  <span className="text-[10px] text-forest-green/50">Display</span>
                </div>
                <span className="font-mono text-sm text-forest-green/70">${selectedMonitor.monthlyPrice}</span>
              </div>
            )}

            {selectedLighting && (
              <div className="flex justify-between items-start gap-4">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-forest-green">{selectedLighting.name}</span>
                  <span className="text-[10px] text-forest-green/50">Lighting</span>
                </div>
                <span className="font-mono text-sm text-forest-green/70">${selectedLighting.monthlyPrice}</span>
              </div>
            )}

            {selectedAccessories.map(acc => (
              <div key={acc.id} className="flex justify-between items-start gap-4">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-forest-green">{acc.name}</span>
                  <span className="text-[10px] text-forest-green/50">Add-on</span>
                </div>
                <span className="font-mono text-sm text-forest-green/70">${acc.monthlyPrice}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <label className="text-xs uppercase tracking-wider font-bold text-forest-green/60 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-accent-gold" />
              Rental Duration
            </label>
            <div className="grid grid-cols-5 gap-1.5 bg-[#faf8f5] p-1 rounded-xl border border-[#efebdf]/50">
              {DURATIONS.map(d => {
                const isActive = rentalDuration === d.months;
                return (
                  <button
                    key={d.months}
                    onClick={() => setRentalDuration(d.months)}
                    title={d.label}
                    className={`py-2 rounded-lg text-xs font-bold transition-all duration-300 flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                      isActive 
                        ? 'bg-forest-green text-soft-cream shadow-sm scale-[1.03]' 
                        : 'text-forest-green/50 hover:text-forest-green hover:bg-white'
                    }`}
                  >
                    <span>{d.months}m</span>
                    {d.discount > 0 && (
                      <span className={`text-[8px] font-bold uppercase ${isActive ? 'text-accent-gold' : 'text-emerald-600'}`}>
                        -{d.discount}%
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <p className="text-[10px] text-forest-green/50 font-medium">
              Commit longer for heavier volume discounts. Swapping items during contract is fully free!
            </p>
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-b border-[#efebdf]/50 py-3.5">
            <span className="text-xs font-bold text-forest-green">Total Setups Quantity</span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(quantity - 1)}
                disabled={quantity <= 1}
                className="w-8 h-8 rounded-full border border-[#efebdf] hover:border-forest-green/30 flex items-center justify-center text-forest-green disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#faf8f5] transition-colors"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono text-sm font-bold text-forest-green w-4 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 rounded-full border border-[#efebdf] hover:border-forest-green/30 flex items-center justify-center text-forest-green hover:bg-[#faf8f5] transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-2 bg-[#faf8f5] p-4 rounded-2xl border border-[#efebdf]/50 text-xs">
            <div className="flex justify-between font-medium">
              <span className="text-forest-green/60">Base Monthly Rent</span>
              <span className="font-mono text-forest-green/80">${baseMonthly}/mo</span>
            </div>

            {selectedDurationObj.discount > 0 && (
              <div className="flex justify-between font-bold text-emerald-700">
                <span>Duration Discount ({selectedDurationObj.discount}%)</span>
                <span className="font-mono">-${discountAmount}/mo</span>
              </div>
            )}

            <div className="flex justify-between font-medium">
              <span className="text-forest-green/60">Refundable Security Deposit</span>
              <span className="font-mono text-forest-green/80" title="100% refundable upon lease termination">${safetyDeposit}</span>
            </div>

            <div className="flex justify-between font-medium">
              <span className="text-forest-green/60">Delivery & Setup</span>
              <span className="font-bold text-emerald-700 uppercase">FREE IN BALI</span>
            </div>

            <div className="h-px bg-[#efebdf] my-1" />

            {quantity > 1 && (
              <div className="flex justify-between font-bold text-forest-green/60">
                <span>Subtotal (1 Setup)</span>
                <span className="font-mono">${finalMonthly}/mo</span>
              </div>
            )}

            <div className="flex justify-between items-baseline pt-1">
              <span className="text-sm font-bold text-forest-green">Total Rent</span>
              <div className="flex flex-col items-end">
                <span className="font-mono text-lg font-extrabold text-forest-green">
                  ${grandTotal}
                </span>
                <span className="text-[9px] uppercase tracking-wider text-forest-green/40 font-bold -mt-0.5">/ month</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setStep('checkout')}
            className="w-full bg-forest-green hover:bg-secondary-green text-soft-cream py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-md transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group cursor-pointer"
          >
            <span>Proceed to Rent</span>
            <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </section>
      </div>
    </div>
  );
}
