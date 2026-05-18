'use client';

import React, { useRef } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Configurator from '@/components/workspace/Configurator';
import CheckoutForm from '@/components/checkout/CheckoutForm';
import SuccessScreen from '@/components/checkout/SuccessScreen';
import { useWorkspaceStore } from '@/store/useWorkspaceStore';
import { ArrowRight, Leaf, Sparkles, CheckCircle2, RotateCcw, ShieldCheck, Heart } from 'lucide-react';

export default function Home() {
  const { step } = useWorkspaceStore();
  const configuratorRef = useRef<HTMLDivElement>(null);

  const scrollToConfigurator = () => {
    configuratorRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#faf8f5]">
      <Navbar />
      {step === 'configurator' && (
        <section className="relative overflow-hidden py-16 sm:py-24 border-b border-[#efebdf]/50 bg-gradient-to-b from-[#faf8f5] to-[#f6f3eb]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 flex flex-col gap-6 items-start text-left">
                {/* Eco Tagline */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-100/50">
                  <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Consciously Designed · delivered in 24 Hours Across Bali</span>
                </div>
                {/* Hero Title */}
                <h1 className="font-serif text-4xl sm:text-6xl font-extrabold tracking-tight text-forest-green leading-[1.1] max-w-2xl">
                  Build Your Dream <span className="underline decoration-accent-gold decoration-4 underline-offset-4">Workspace</span> in Bali
                </h1>
                {/* Hero Subtitle */}
                <p className="text-base sm:text-lg text-forest-green/75 max-w-xl leading-relaxed font-medium">
                  Select premium solid Bali teak desks, ergonomic mesh task chairs, ultrawide curved displays, and lush monsteras. Custom build your setup in real-time and rent from $28/mo.
                </p>
                {/* Hero Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mt-2">
                  <button
                    onClick={scrollToConfigurator}
                    className="w-full sm:w-auto bg-forest-green hover:bg-secondary-green text-soft-cream px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 shadow-md transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] group cursor-pointer"
                  >
                    <span>Start Customizing</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                  <a
                    href="#sustainability-promise"
                    className="w-full sm:w-auto border border-forest-green/20 hover:border-forest-green hover:bg-white text-forest-green px-8 py-4 rounded-full font-bold text-center transition-all duration-300"
                  >
                    Our Carbon-Neutral Pledge
                  </a>
                </div>
                <div className="grid grid-cols-3 gap-6 w-full max-w-lg mt-4 border-t border-[#efebdf]/60 pt-6">
                  <div className="flex flex-col">
                    <span className="font-serif text-xl sm:text-2xl font-bold text-forest-green">100%</span>
                    <span className="text-[10px] uppercase tracking-wider text-forest-green/50 font-bold">Solid Bali Teak</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-serif text-xl sm:text-2xl font-bold text-forest-green">48hr</span>
                    <span className="text-[10px] uppercase tracking-wider text-forest-green/50 font-bold">Island Setup</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-serif text-xl sm:text-2xl font-bold text-forest-green">Free</span>
                    <span className="text-[10px] uppercase tracking-wider text-forest-green/50 font-bold">Maintenance</span>
                  </div>
                </div>
              </div>
              {/* Right Column Interactive Workspace Teaser */}
              <div className="lg:col-span-5 relative w-full aspect-[4/3] max-w-md mx-auto">
                <div className="absolute inset-0 bg-accent-gold/10 rounded-[32px] rotate-3 scale-95 blur-sm" />
                <div className="absolute inset-0 bg-[#faf8f5] border-2 border-[#efebdf] rounded-[32px] p-6 shadow-xl relative overflow-hidden flex flex-col justify-between">
                  <div className="absolute top-10 right-10 w-24 h-24 rounded-full bg-amber-100/50 blur-xl" />
                  
                  <div className="flex justify-between items-center z-10">
                    <div className="flex items-center gap-1.5 bg-[#efebdf] px-2.5 py-1 rounded-full text-[10px] font-bold text-forest-green">
                      <Sparkles className="w-3 h-3 text-accent-gold" />
                      Premium Setup
                    </div>
                    <span className="text-xs font-mono font-bold text-forest-green/60">$45/mo</span>
                  </div>
                  <div className="flex-grow flex items-center justify-center -my-2 relative z-10">
                    <svg viewBox="0 0 200 120" className="w-full max-h-[140px] drop-shadow-md">
                      <path d="M 30,75 L 170,75 L 180,82 L 20,82 Z" fill="#8c6239" />
                      <rect x="40" y="82" width="6" height="25" fill="#2c2c2c" />
                      <rect x="154" y="82" width="6" height="25" fill="#2c2c2c" />
                      <rect x="65" y="42" width="70" height="28" rx="1.5" fill="#121212" />
                      <rect x="67" y="44" width="66" height="24" rx="0.5" fill="url(#hero-screen-gradient)" />
                      <rect x="97" y="70" width="6" height="6" fill="#2c2c2c" />
                      <path d="M 80,68 C 76,82 82,90 85,92 L 115,92 C 118,90 124,82 120,68 Z" fill="#2d3d33" opacity="0.8" />
                      <rect x="80" y="92" width="40" height="4" fill="#1a1a1a" />
                      <polygon points="26,85 32,85 30,95 28,95" fill="#d37e5c" />
                      <circle cx="29" cy="81" r="5" fill="#274830" />
                      <circle cx="33" cy="83" r="4" fill="#315b3e" />
                    </svg>
                    <svg className="hidden">
                      <defs>
                        <linearGradient id="hero-screen-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#382635" />
                          <stop offset="100%" stopColor="#ffb07c" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  <div className="border-t border-[#efebdf] pt-3.5 flex justify-between items-center z-10">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-forest-green">Teakwood Desk</span>
                      <span className="text-[9px] text-forest-green/50">Stain: Golden Amber</span>
                    </div>
                    <button 
                      onClick={scrollToConfigurator}
                      className="bg-forest-green hover:bg-secondary-green text-[#faf8f5] px-3.5 py-1.5 rounded-full text-[10px] font-bold transition-all hover:scale-105 cursor-pointer"
                    >
                      Customize
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
      <div 
        ref={configuratorRef} 
        id="workspace-builder" 
        className="flex-grow bg-[#faf8f5] transition-all duration-300"
      >
        {step === 'configurator' && <Configurator />}
        {step === 'checkout' && <CheckoutForm />}
        {step === 'success' && <SuccessScreen />}
      </div>
      {step === 'configurator' && (
        <section id="sustainability-promise" className="bg-[#f3eee3] border-t border-b border-[#efebdf] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="font-serif text-3xl font-bold text-forest-green">Consciously Designed for Bali Creators</h2>
              <p className="text-sm text-forest-green/70 mt-2 leading-relaxed">
                We believe productivity shouldn't cost the planet. Our custom rentals combine top-tier ergonomic wellness with natural materials handcrafted right here in Bali.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white rounded-2xl p-6 border border-[#efebdf]/60 flex flex-col gap-4 text-left shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-forest-green/5 flex items-center justify-center text-forest-green border border-forest-green/10">
                  <Leaf className="w-5 h-5 text-accent-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-forest-green">Reclaimed Bali Woods</h3>
                  <p className="text-xs text-forest-green/60 mt-1.5 leading-relaxed">
                    Our wood surfaces are crafted in Ubud from certified sustainable plantation teakwood. Rich, natural oil rubs completely avoid toxic VOC lacquers.
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-[#efebdf]/60 flex flex-col gap-4 text-left shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-forest-green/5 flex items-center justify-center text-forest-green border border-forest-green/10">
                  <ShieldCheck className="w-5 h-5 text-accent-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-forest-green">Rigorous Sanitization</h3>
                  <p className="text-xs text-forest-green/60 mt-1.5 leading-relaxed">
                    Every mesh chair back, cushion, and keyboard keycap undergoes full multi-point ultrasonic sterilization and sanitization before delivery.
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-[#efebdf]/60 flex flex-col gap-4 text-left shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-forest-green/5 flex items-center justify-center text-forest-green border border-forest-green/10">
                  <RotateCcw className="w-5 h-5 text-accent-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-forest-green">Flexible Rent-to-Own</h3>
                  <p className="text-xs text-forest-green/60 mt-1.5 leading-relaxed">
                    Love your desk setup? Convert your rental subscription into a direct purchase at any time with a 70% credit of your paid rental monthly fees.
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-[#efebdf]/60 flex flex-col gap-4 text-left shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-forest-green/5 flex items-center justify-center text-forest-green border border-forest-green/10">
                  <Sparkles className="w-5 h-5 text-accent-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-forest-green">10 Trees Registered</h3>
                  <p className="text-xs text-forest-green/60 mt-1.5 leading-relaxed">
                    For every single contract signed, we plant 10 native trees in Bedugul to restore forest covers. Track your growth progress directly via satellite pins.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
      <Footer />
    </div>
  );
}
