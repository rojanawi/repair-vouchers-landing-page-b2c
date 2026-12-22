import { ArrowRight, Gift, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onBuyClick: () => void;
}

export default function Hero({ onBuyClick }: HeroProps) {
  return (
    <header className="relative overflow-hidden bg-[#FBF8F3] pt-12 pb-20 lg:pt-20 lg:pb-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Editorial copy */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C4633E] mb-4">
              Thoughtful Gifting · Circular Living
            </p>

            <h1 className="text-5xl sm:text-6xl lg:text-[4.1rem] font-semibold text-[#1C2420] leading-[1.05] mb-6 text-balance">
              Give the gift of keeping what they love.
            </h1>

            <p className="text-lg sm:text-xl text-[#525E58] mb-9 leading-relaxed max-w-xl">
              Instead of another object destined for a drawer, gift a RepairGift voucher—redeemable
              at any neighborhood repair shop for electronics, espresso machines, bikes, boots, and
              more.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 items-stretch sm:items-center mb-10">
              <button
                id="hero-gift-btn"
                onClick={onBuyClick}
                className="group inline-flex items-center justify-center gap-2 bg-[#143D30] text-[#FBF8F3] px-8 py-4 rounded-full hover:bg-[#1D5442] transition-all font-semibold text-base shadow-md hover:shadow-lg"
              >
                Personalize a Voucher
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </button>

              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center bg-white text-[#1C2420] px-8 py-4 rounded-full hover:bg-stone-50 transition-colors font-semibold text-base border border-stone-300"
              >
                How It Works
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-stone-200 max-w-md">
              <div>
                <div className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#143D30]">
                  10k+
                </div>
                <div className="text-xs sm:text-sm text-[#525E58] mt-0.5">Vouchers gifted</div>
              </div>
              <div>
                <div className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#143D30]">
                  50 t
                </div>
                <div className="text-xs sm:text-sm text-[#525E58] mt-0.5">CO₂ avoided</div>
              </div>
              <div>
                <div className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#143D30]">
                  12 mo
                </div>
                <div className="text-xs sm:text-sm text-[#525E58] mt-0.5">Validity window</div>
              </div>
            </div>
          </div>

          {/* Warm lifestyle photo + tactile voucher overlay */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="rounded-[2rem] overflow-hidden shadow-[0_28px_64px_-24px_rgba(20,61,48,0.28)] border border-stone-200/80 bg-stone-200">
                <img
                  src="./images/hero-gifting.jpg"
                  alt="Two people sharing a botanical cotton-paper RepairGift envelope tied with twine over coffee"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>

              {/* Tactile voucher callout card */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl border border-stone-200/90 max-w-xs">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#EEF4F0] text-[#143D30] flex items-center justify-center flex-shrink-0">
                    <Gift size={22} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-serif-display font-semibold text-[#1C2420] text-lg">
                        CHF 50 Voucher
                      </span>
                    </div>
                    <p className="text-xs text-[#525E58] mt-0.5 leading-relaxed">
                      Works at any repair shop—just upload the receipt for fast reimbursement.
                    </p>
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#143D30] mt-2">
                      <CheckCircle2 size={13} />
                      Instant digital or printable card
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
