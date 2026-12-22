import { Gift, Wrench, Receipt } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Gift,
    title: 'Personalize & gift',
    description:
      'Choose a voucher amount, add a warm personal note, and send instantly by email or print a folded gift card at home.',
  },
  {
    number: '02',
    icon: Wrench,
    title: 'Repair at any local shop',
    description:
      'Your recipient activates their voucher code and takes their item to any neighborhood repair shop, tailor, cobbler, or technician.',
  },
  {
    number: '03',
    icon: Receipt,
    title: 'Upload receipt & get reimbursed',
    description:
      'Snap a quick photo of the repair receipt. Our system verifies it automatically, reimburses the balance, and celebrates the CO₂ saved.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FBF8F3]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C4633E] mb-3">
            Simple For Everyone
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C2420] mb-4">
            How RepairGift works
          </h2>
          <p className="text-lg text-[#525E58]">
            Effortless to give, delightful to redeem, and zero hassle for local repair shops.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="bg-white rounded-3xl p-8 border border-stone-200/90 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-7">
                  <div className="w-12 h-12 rounded-2xl bg-[#EEF4F0] text-[#143D30] flex items-center justify-center">
                    <Icon size={22} />
                  </div>
                  <span className="font-serif-display text-3xl font-medium text-stone-300">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-2xl font-semibold text-[#1C2420] mb-3">{step.title}</h3>
                <p className="text-sm sm:text-base text-[#525E58] leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
