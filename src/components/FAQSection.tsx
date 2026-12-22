import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'How long are RepairGift vouchers valid?',
    a: 'Every voucher is valid for 12 months from the date of purchase, giving recipients plenty of time to bring in an item when it needs care.',
  },
  {
    q: 'What types of repairs are covered?',
    a: 'Almost any everyday repair: electronics, laptops, phones, cameras, kitchen appliances, bicycles, shoes, bags, clothing, and furniture. If a licensed local shop repairs it, it qualifies.',
  },
  {
    q: 'Does the repair shop need to be a RepairGift partner?',
    a: 'No. Your recipient simply pays the shop as usual, snaps a photo of the receipt in RepairGift, and receives fast reimbursement directly to their account.',
  },
  {
    q: 'Can I buy vouchers in bulk for our company or team?',
    a: 'Yes! We offer custom-branded corporate bundles for employee milestones, client appreciation, and annual green benefits—with an aggregated CO₂ impact summary.',
  },
  {
    q: 'What if a repair costs less than the voucher value?',
    a: 'The remaining balance stays in the recipient’s RepairGift account for future repairs until the voucher expires.',
  },
];

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-stone-200/80">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C4633E] mb-3">
            Good To Know
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C2420]">
            Frequently asked questions
          </h2>
        </div>

        <div className="divide-y divide-stone-200 border-y border-stone-200">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={faq.q}>
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex justify-between items-center py-6 text-left group"
                >
                  <span className="font-semibold text-base sm:text-lg text-[#1C2420] pr-6 group-hover:text-[#143D30] transition-colors">
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`text-stone-400 flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#143D30]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-6 pr-6 text-sm sm:text-base text-[#525E58] leading-relaxed">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
