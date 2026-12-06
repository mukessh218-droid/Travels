import { MessageCircle, Phone } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { FleetSection } from './components/FleetSection';
import { TravelServicesSection } from './components/TravelServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BUSINESS_INFO, buildWhatsAppUrl } from './data/yelagiriData';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EA] text-[#112A21]">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <AboutSection />
        <FleetSection />
        <TravelServicesSection />
        <WhyChooseUs />
        <ContactSection />
      </main>

      <Footer />

      {/* Mobile Sticky Action Bar for instant 1-tap Call & WhatsApp */}
      <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden border-t border-[#C8A86B]/30 bg-[#112A21]/95 backdrop-blur-md px-4 py-2.5 shadow-[0_-8px_25px_rgba(10,29,22,0.28)]">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={BUSINESS_INFO.phones[0].tel}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C8A86B] px-4 py-2.5 text-xs font-semibold text-[#0A1D16]"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <a
            href={buildWhatsAppUrl(
              'Hello Yelagiri Hills Cab Services, I would like to enquire about your vehicles and travel services. Please share the available options.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F7F3EA]/30 bg-[#1A3B2E] px-4 py-2.5 text-xs font-semibold text-[#FBF9F4]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#DFC48C]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default App;
