import { useState } from 'react';
import { Leaf, Menu, X } from 'lucide-react';

interface NavbarProps {
  onBuyClick: () => void;
}

export default function Navbar({ onBuyClick }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: '#repairs', label: 'What It Covers' },
    { href: '#how-it-works', label: 'How It Works' },
    { href: '#configure', label: 'Choose Voucher' },
    { href: '#impact', label: 'Impact' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#FBF8F3]/95 backdrop-blur-md border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-full bg-[#143D30] flex items-center justify-center group-hover:bg-[#1E5946] transition-colors">
              <Leaf className="w-4 h-4 text-[#E6F2EC]" />
            </div>
            <span className="font-serif-display text-2xl font-semibold text-[#1C2420]">
              RepairGift
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#46534C]">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#143D30] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <button
              id="nav-buy-voucher-btn"
              onClick={onBuyClick}
              className="bg-[#143D30] text-[#FBF8F3] px-5 py-2.5 rounded-full hover:bg-[#1D5442] transition-colors text-sm font-semibold shadow-sm"
            >
              Gift a Voucher
            </button>
          </div>

          <button
            className="md:hidden p-2 rounded-lg text-[#1C2420] hover:bg-stone-200/60"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#FBF8F3] border-t border-stone-200 px-4 py-4 space-y-2 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-[#1C2420] font-medium hover:bg-stone-200/50"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <button
              onClick={() => {
                setMenuOpen(false);
                onBuyClick();
              }}
              className="w-full bg-[#143D30] text-[#FBF8F3] py-3 rounded-full font-semibold text-sm"
            >
              Gift a Voucher
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
