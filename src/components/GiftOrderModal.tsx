import { useState, FormEvent } from 'react';
import { X, CheckCircle2, Gift, Mail } from 'lucide-react';
import type { VoucherSelection } from './VoucherConfigurator';

interface GiftOrderModalProps {
  selection: VoucherSelection | null;
  onClose: () => void;
}

export default function GiftOrderModal({ selection, onClose }: GiftOrderModalProps) {
  const [buyerEmail, setBuyerEmail] = useState('');
  const [deliveryMode, setDeliveryMode] = useState<'email' | 'print'>('email');
  const [completed, setCompleted] = useState(false);

  if (!selection) return null;

  const formattedAmount =
    selection.currency === 'CHF' ? `CHF ${selection.amount}` : `€${selection.amount}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setCompleted(true);
  };

  const handleClose = () => {
    setCompleted(false);
    setBuyerEmail('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C2420]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gift-modal-title"
      onClick={handleClose}
    >
      <div
        className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-stone-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 sm:p-7 bg-[#FBF8F3] border-b border-stone-200 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C4633E] mb-1">
              {selection.occasion} Gift Voucher
            </p>
            <h3 id="gift-modal-title" className="font-serif-display text-2xl font-semibold text-[#1C2420]">
              {completed ? 'Voucher reserved!' : `Reserve ${formattedAmount} RepairGift`}
            </h3>
          </div>
          <button
            onClick={handleClose}
            className="p-2 rounded-full text-stone-500 hover:bg-stone-200/70 transition-colors"
            aria-label="Close dialog"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 sm:p-7">
          {completed ? (
            <div className="text-center py-6">
              <div className="w-14 h-14 rounded-full bg-[#EEF4F0] text-[#143D30] flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={28} />
              </div>
              <p className="text-base text-[#1C2420] font-semibold mb-2">
                Your {formattedAmount} gift for {selection.recipientName} is ready
              </p>
              <p className="text-sm text-[#525E58] mb-6 leading-relaxed">
                We&apos;ve sent a preview copy and checkout link to{' '}
                <span className="font-medium text-[#1C2420]">{buyerEmail}</span>.
              </p>
              <button
                onClick={handleClose}
                className="bg-[#143D30] text-white px-7 py-3 rounded-full text-sm font-semibold hover:bg-[#1D5442] transition-colors"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="bg-[#FBF8F3] rounded-2xl p-4 border border-stone-200 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#143D30] text-emerald-100 flex items-center justify-center flex-shrink-0">
                  <Gift size={20} />
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-sm text-[#1C2420]">
                    {formattedAmount} for {selection.recipientName}
                  </div>
                  <p className="text-xs text-[#525E58] truncate">&ldquo;{selection.message}&rdquo;</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#525E58] mb-2">
                  Delivery Format
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryMode('email')}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all ${
                      deliveryMode === 'email'
                        ? 'border-[#143D30] bg-[#EEF4F0] text-[#143D30]'
                        : 'border-stone-200 text-[#525E58]'
                    }`}
                  >
                    Instant Email Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMode('print')}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all ${
                      deliveryMode === 'print'
                        ? 'border-[#143D30] bg-[#EEF4F0] text-[#143D30]'
                        : 'border-stone-200 text-[#525E58]'
                    }`}
                  >
                    Printable Folded PDF
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="buyer-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#525E58] mb-2"
                >
                  Your Email Address *
                </label>
                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400"
                  />
                  <input
                    id="buyer-email"
                    type="email"
                    required
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-3 text-sm rounded-xl border border-stone-300 bg-[#FBF8F3] focus:bg-white focus:border-[#143D30] outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#143D30] text-[#FBF8F3] py-3.5 rounded-full font-semibold text-sm hover:bg-[#1D5442] transition-colors shadow-sm"
              >
                Send {formattedAmount} Gift Preview
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
