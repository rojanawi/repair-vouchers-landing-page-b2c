import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RepairGallery from './components/RepairGallery';
import HowItWorks from './components/HowItWorks';
import VoucherConfigurator, { type VoucherSelection } from './components/VoucherConfigurator';
import ImpactSection from './components/ImpactSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import GiftOrderModal from './components/GiftOrderModal';

function App() {
  const [orderSelection, setOrderSelection] = useState<VoucherSelection | null>(null);

  const scrollToConfigurator = () => {
    const el = document.getElementById('configure');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF8F3] text-[#1C2420]">
      <Navbar onBuyClick={scrollToConfigurator} />
      <main>
        <Hero onBuyClick={scrollToConfigurator} />
        <RepairGallery />
        <HowItWorks />
        <VoucherConfigurator onProceed={(selection) => setOrderSelection(selection)} />
        <ImpactSection />
        <FAQSection />
      </main>
      <Footer onBuyClick={scrollToConfigurator} />
      <GiftOrderModal
        selection={orderSelection}
        onClose={() => setOrderSelection(null)}
      />
    </div>
  );
}

export default App;
