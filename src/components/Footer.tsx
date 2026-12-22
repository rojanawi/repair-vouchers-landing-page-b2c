import { Leaf, ArrowRight } from 'lucide-react';

interface FooterProps {
  onBuyClick: () => void;
}

export default function Footer({ onBuyClick }: FooterProps) {
  return (
    <>
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#143D30] text-[#FBF8F3]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300 mb-3">
            Give Something That Lasts
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-5">
            Ready to gift a second life to something loved?
          </h2>
          <p className="text-base sm:text-lg text-emerald-100/90 max-w-2xl mx-auto mb-9">
            Order a personalized RepairGift voucher in under two minutes—valid at any local repair
            shop for 12 months.
          </p>
          <button
            onClick={onBuyClick}
            className="inline-flex items-center justify-center gap-2 bg-[#FBF8F3] text-[#143D30] px-9 py-4 rounded-full hover:bg-white transition-colors font-semibold text-base shadow-lg"
          >
            Personalize a Voucher
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      <footer className="bg-[#0F2A21] text-emerald-100/75 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 pb-10 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <Leaf className="w-5 h-5 text-emerald-300" />
                <span className="font-serif-display text-xl font-semibold text-white">
                  RepairGift
                </span>
              </div>
              <p className="text-sm leading-relaxed text-emerald-100/70">
                Making sustainable gifting joyful, practical, and supportive of local craftspeople.
              </p>
            </div>

            <div>
              <h4 className="font-sans text-white font-semibold text-sm mb-3">Explore</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#repairs" className="hover:text-white transition-colors">
                    What It Covers
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-white transition-colors">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#configure" className="hover:text-white transition-colors">
                    Choose a Voucher
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-sans text-white font-semibold text-sm mb-3">Community</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#impact" className="hover:text-white transition-colors">
                    Environmental Impact
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-sans text-white font-semibold text-sm mb-3">Built On</h4>
              <p className="text-sm text-emerald-100/70 leading-relaxed">
                Powered by Repair Wallet receipt verification &amp; transparent CO₂ accounting.
              </p>
            </div>
          </div>

          <div className="pt-8 text-center text-xs sm:text-sm text-emerald-100/55">
            &copy; 2026 RepairGift. Crafted for circular living.
          </div>
        </div>
      </footer>
    </>
  );
}
