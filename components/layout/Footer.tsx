import { ShieldCheck, Truck, RefreshCw, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-forest-green text-[#faf8f5]/90 border-t border-secondary-green py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-[#faf8f5]/10">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-secondary-green rounded-xl text-accent-gold">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-semibold text-soft-cream">Island-Wide Delivery</h4>
              <p className="text-sm text-[#faf8f5]/60 mt-1">We deliver, assemble, and perfectly calibrate your custom workspace right to your villa, apartment, or studio within 24-48 hours across Bali.</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="p-3 bg-secondary-green rounded-xl text-accent-gold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-semibold text-soft-cream">Premium Quality & Care</h4>
              <p className="text-sm text-[#faf8f5]/60 mt-1">Each wooden desk is handcrafted in Bali and every ergonomic chair is thoroughly sanitized and tested. Free maintenance throughout your rental.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-secondary-green rounded-xl text-accent-gold">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-semibold text-soft-cream">Flexible Subscriptions</h4>
              <p className="text-sm text-[#faf8f5]/60 mt-1">Rent from 1 to 24 months. Upgrade, swap, or return items anytime as your projects, location, or team setup evolves.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-12">
          <div className="md:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-secondary-green flex items-center justify-center text-accent-gold border border-accent-gold/20">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M4 18h16V6H4v12zm2-10h12v8H6V8zm-4 12h20v2H2v-2z" />
                </svg>
              </div>
              <span className="font-serif text-lg font-semibold text-soft-cream tracking-wider">DESENT</span>
            </div>
            <p className="text-sm text-[#faf8f5]/65 max-w-sm">
              Consciously designed workspace setups delivered and assembled directly to your Bali villa or office. Empowering remote creators with ergonomic, natural, and premium productivity sanctuaries.
            </p>
            <div className="text-xs text-[#faf8f5]/40 mt-2">
              © {new Date().getFullYear()} DESENT Rental Ltd. All rights reserved.
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h5 className="text-xs uppercase tracking-widest text-accent-gold font-bold">Delivery Zones</h5>
            <ul className="text-sm text-[#faf8f5]/65 flex flex-col gap-2">
              <li>Canggu & Pererenan</li>
              <li>Ubud & Sayan</li>
              <li>Seminyak & Kerobokan</li>
              <li>Uluwatu & Bingin</li>
              <li>Sanur & Denpasar</li>
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <h5 className="text-xs uppercase tracking-widest text-accent-gold font-bold">Conscious Promise</h5>
            <p className="text-sm text-[#faf8f5]/65">
              Every wooden element is sourced from certified sustainable plantations (SVTK certificated). We plant 10 native trees in Bedugul for every workspace rented.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-accent-gold font-semibold mt-2">
              <span>Made with</span>
              <Heart className="w-3.5 h-3.5 fill-current text-red-400" />
              <span>in Ubud, Bali</span>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
}
