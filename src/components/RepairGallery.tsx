import { Leaf } from 'lucide-react';

const categories = [
  {
    title: 'Electronics & Cameras',
    image: './images/cat-electronics.jpg',
    imageAlt: 'Craftsperson repairing a classic silver analog camera beside a laptop on a walnut desk',
    examples: 'Laptop batteries, cracked phone screens, headphones, vintage cameras',
    co2: '45–120 kg CO₂e saved',
  },
  {
    title: 'Footwear, Leather & Textiles',
    image: './images/cat-fashion.jpg',
    imageAlt: 'Cobbler hand-stitching a cognac leather boot next to a folded cream wool sweater',
    examples: 'Resoling leather boots, zipper replacements, winter coats, knitwear mending',
    co2: '12–28 kg CO₂e saved',
  },
  {
    title: 'Home Appliances & Bicycles',
    image: './images/cat-home.jpg',
    imageAlt: 'Restored copper espresso machine, stand mixer, and commuter bicycle in a sunlit repair studio',
    examples: 'Espresso machines, kitchen mixers, vacuums, commuter & e-bike tune-ups',
    co2: '25–65 kg CO₂e saved',
  },
];

export default function RepairGallery() {
  return (
    <section id="repairs" className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-stone-200/80">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C4633E] mb-3">
              Works Everywhere
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C2420]">
              One voucher for every craftsperson in town.
            </h2>
          </div>
          <p className="text-base sm:text-lg text-[#525E58] max-w-md">
            Your recipient isn&apos;t locked into a tiny partner list. Any legitimate local repair
            shop, cobbler, tailor, or bike mechanic counts.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <article
              key={cat.title}
              className="group rounded-3xl overflow-hidden bg-[#FBF8F3] border border-stone-200/80 hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-stone-200">
                <img
                  src={cat.image}
                  alt={cat.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-semibold text-[#1C2420] mb-2.5">{cat.title}</h3>
                  <p className="text-sm text-[#525E58] leading-relaxed mb-5">{cat.examples}</p>
                </div>
                <div className="pt-4 border-t border-stone-200/80 flex items-center gap-2 text-xs font-semibold text-[#143D30]">
                  <Leaf size={14} className="text-[#1E7A56]" />
                  <span>Typical impact: {cat.co2}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
