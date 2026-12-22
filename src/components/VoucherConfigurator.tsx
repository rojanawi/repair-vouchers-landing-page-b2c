import { useState } from 'react';
import { Leaf, CheckCircle2, ArrowRight, ShieldCheck, Clock, Mail } from 'lucide-react';

export interface VoucherSelection {
  currency: 'CHF' | 'EUR';
  amount: number;
  occasion: string;
  recipientName: string;
  message: string;
}

interface VoucherConfiguratorProps {
  onProceed: (selection: VoucherSelection) => void;
}

const presetAmounts = [25, 50, 100, 200];
const occasions = ['Birthday', 'Thank You', 'Housewarming', 'Just Because'];

export default function VoucherConfigurator({ onProceed }: VoucherConfiguratorProps) {
  const [currency, setCurrency] = useState<'CHF' | 'EUR'>('CHF');
  const [amount, setAmount] = useState<number>(50);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [occasion, setOccasion] = useState<string>('Birthday');
  const [recipientName, setRecipientName] = useState<string>('');
  const [message, setMessage] = useState<string>(
    'For fixing something you love instead of replacing it.'
  );

  const effectiveAmount = customAmount
    ? Math.min(500, Math.max(10, Number(customAmount) || 50))
    : amount;

  const formattedAmount =
    currency === 'CHF' ? `CHF ${effectiveAmount}` : `€${effectiveAmount}`;

  const handleSubmit = () => {
    onProceed({
      currency,
      amount: effectiveAmount,
      occasion,
      recipientName: recipientName.trim() || 'A Favorite Person',
      message: message.trim() || 'Redeemable for any local repair service.',
    });
  };

  return (
    <section
      id="configure"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-stone-200/80"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C4633E] mb-3">
              Personalize Your Gift
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C2420]">
              Choose an amount &amp; craft your card.
            </h2>
          </div>

          <div className="inline-flex bg-[#FBF8F3] border border-stone-200 rounded-full p-1 self-start">
            {(['CHF', 'EUR'] as const).map((curr) => (
              <button
                key={curr}
                onClick={() => setCurrency(curr)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  currency === curr
                    ? 'bg-[#143D30] text-white shadow-sm'
                    : 'text-[#525E58] hover:text-[#1C2420]'
                }`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Controls */}
          <div className="lg:col-span-6 space-y-7">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#525E58] mb-3">
                1. Select Voucher Value
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {presetAmounts.map((val) => {
                  const isSelected = !customAmount && amount === val;
                  return (
                    <button
                      key={val}
                      onClick={() => {
                        setAmount(val);
                        setCustomAmount('');
                      }}
                      className={`relative py-4 px-3 rounded-2xl border text-center transition-all ${
                        isSelected
                          ? 'bg-[#143D30] text-white border-[#143D30] shadow-md'
                          : 'bg-[#FBF8F3] text-[#1C2420] border-stone-200 hover:border-[#143D30]/50'
                      }`}
                    >
                      {val === 50 && (
                        <span
                          className={`absolute -top-2.5 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                            isSelected
                              ? 'bg-[#C4633E] text-white'
                              : 'bg-[#143D30] text-white'
                          }`}
                        >
                          Popular
                        </span>
                      )}
                      <div className="font-serif-display text-2xl font-semibold">
                        {currency === 'CHF' ? `${val}` : `€${val}`}
                      </div>
                      {currency === 'CHF' && (
                        <div
                          className={`text-[11px] mt-0.5 ${
                            isSelected ? 'text-emerald-200' : 'text-[#525E58]'
                          }`}
                        >
                          CHF
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center gap-3">
                <label htmlFor="custom-amount" className="text-xs font-medium text-[#525E58]">
                  Or custom ({currency} 10–500):
                </label>
                <input
                  id="custom-amount"
                  type="number"
                  min={10}
                  max={500}
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  placeholder="e.g. 75"
                  className="w-28 px-3 py-1.5 text-sm rounded-lg border border-stone-300 bg-[#FBF8F3] focus:bg-white focus:border-[#143D30] outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#525E58] mb-3">
                2. Occasion
              </label>
              <div className="flex flex-wrap gap-2">
                {occasions.map((occ) => (
                  <button
                    key={occ}
                    onClick={() => setOccasion(occ)}
                    className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                      occasion === occ
                        ? 'bg-[#EEF4F0] text-[#143D30] border-[#143D30]/40'
                        : 'bg-white text-[#525E58] border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    {occ}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="recipient-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#525E58] mb-2"
                >
                  3. Recipient Name
                </label>
                <input
                  id="recipient-name"
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="e.g. Maya"
                  className="w-full px-4 py-3 text-sm rounded-xl border border-stone-300 bg-[#FBF8F3] focus:bg-white focus:border-[#143D30] outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="personal-note"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#525E58] mb-2"
                >
                  4. Personal Note
                </label>
                <input
                  id="personal-note"
                  type="text"
                  maxLength={90}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a warm note..."
                  className="w-full px-4 py-3 text-sm rounded-xl border border-stone-300 bg-[#FBF8F3] focus:bg-white focus:border-[#143D30] outline-none"
                />
              </div>
            </div>

            <button
              id="configure-order-btn"
              onClick={handleSubmit}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#143D30] text-[#FBF8F3] px-8 py-4 rounded-full hover:bg-[#1D5442] transition-all font-semibold text-base shadow-md"
            >
              Continue with {formattedAmount} Voucher
              <ArrowRight size={18} />
            </button>

            <div className="grid sm:grid-cols-3 gap-4 pt-5 border-t border-stone-200 text-xs text-[#525E58]">
              <div className="flex items-center gap-2">
                <Mail size={15} className="text-[#143D30]" />
                <span>Instant digital &amp; print PDF</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={15} className="text-[#143D30]" />
                <span>Valid for 12 months</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={15} className="text-[#143D30]" />
                <span>Encrypted checkout</span>
              </div>
            </div>
          </div>

          {/* Live tactile voucher preview */}
          <div className="lg:col-span-6">
            <div className="rounded-[2rem] bg-[#FBF8F3] border border-stone-200 p-6 sm:p-10">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#525E58] mb-5">
                <span>Live Voucher Preview</span>
                <span>{occasion} Edition</span>
              </div>

              <div className="rounded-3xl bg-[#143D30] text-[#FBF8F3] p-7 sm:p-9 shadow-[0_24px_50px_-18px_rgba(20,61,48,0.45)] relative overflow-hidden">
                <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-white/[0.04] pointer-events-none" />
                <div className="absolute -left-10 -bottom-16 w-52 h-52 rounded-full bg-[#C4633E]/20 pointer-events-none" />

                <div className="relative flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2">
                    <Leaf size={18} className="text-emerald-200" />
                    <span className="font-serif-display text-lg font-medium">RepairGift</span>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-emerald-200/90 font-semibold">
                    {occasion}
                  </span>
                </div>

                <div className="relative mb-8">
                  <div className="text-xs uppercase tracking-[0.16em] text-emerald-200/80 mb-1">
                    Repair Credit For {recipientName.trim() || 'Someone Special'}
                  </div>
                  <div className="font-serif-display text-5xl sm:text-6xl font-semibold text-white">
                    {formattedAmount}
                  </div>
                </div>

                <p className="relative text-sm sm:text-base italic text-emerald-100/95 leading-relaxed pb-7 mb-6 border-b border-white/15">
                  &ldquo;{message || 'For fixing something you love instead of replacing it.'}&rdquo;
                </p>

                <div className="relative flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-200/85">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 size={14} />
                    Redeemable at any local repair shop
                  </span>
                  <span className="font-mono tracking-wider opacity-80">RG-{effectiveAmount}-XXXX</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
