import { Leaf, RefreshCw, Heart } from 'lucide-react';

export default function ImpactSection() {
  return (
    <section id="impact" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FBF8F3]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] overflow-hidden shadow-lg border border-stone-200/80 bg-stone-200">
              <img
                src="./images/impact-community.jpg"
                alt="Happy customer picking up her freshly restored sage-green bicycle from a local neighborhood repair shop owner"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C4633E] mb-3">
              Real Impact, Local Craft
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C2420] mb-5">
              Every repaired item keeps waste out of landfills—and money in your neighborhood.
            </h2>
            <p className="text-base sm:text-lg text-[#525E58] mb-8 leading-relaxed">
              Extending the life of a laptop, espresso maker, or pair of leather boots avoids
              manufacturing emissions while supporting skilled local workshops.
            </p>

            <div className="space-y-5">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#EEF4F0] text-[#143D30] flex items-center justify-center flex-shrink-0">
                  <Leaf size={20} />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-[#1C2420] text-base">
                    Measurable CO₂ tracking
                  </h3>
                  <p className="text-sm text-[#525E58] mt-0.5">
                    Recipients receive a personalized carbon-savings summary after every claim.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#EEF4F0] text-[#143D30] flex items-center justify-center flex-shrink-0">
                  <RefreshCw size={20} />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-[#1C2420] text-base">
                    Independent workshops first
                  </h3>
                  <p className="text-sm text-[#525E58] mt-0.5">
                    Local artisans keep 100% of their repair fee with zero platform commission.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#EEF4F0] text-[#143D30] flex items-center justify-center flex-shrink-0">
                  <Heart size={20} />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-[#1C2420] text-base">
                    A gift people genuinely remember
                  </h3>
                  <p className="text-sm text-[#525E58] mt-0.5">
                    95% recipient satisfaction—practical, clutter-free, and deeply personal.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Community voices */}
        <div className="grid md:grid-cols-2 gap-6">
          <blockquote className="bg-white rounded-3xl p-8 border border-stone-200/90 shadow-sm">
            <p className="font-serif-display text-xl sm:text-2xl text-[#1C2420] leading-relaxed mb-5">
              &ldquo;Best birthday gift I&apos;ve received in years. I finally fixed my 6-year-old
              espresso machine at a tiny shop two blocks away instead of throwing it out.&rdquo;
            </p>
            <footer className="text-sm text-[#525E58] font-medium">
              — Sarah M., Zürich · Repaired espresso machine (~42 kg CO₂e saved)
            </footer>
          </blockquote>

          <blockquote className="bg-[#143D30] text-[#FBF8F3] rounded-3xl p-8 shadow-sm">
            <p className="font-serif-display text-xl sm:text-2xl text-white leading-relaxed mb-5">
              &ldquo;We replaced branded swag with RepairGift vouchers for our team. People fixed
              bikes, winter boots, and laptops—and shared their stories all week.&rdquo;
            </p>
            <footer className="text-sm text-emerald-200/90 font-medium">
              — People &amp; Sustainability Lead, European Tech Team
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
