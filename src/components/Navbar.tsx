import React, { useEffect, useState } from 'react';
import { Menu, Phone, X, MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS_INFO, NAV_LINKS, buildWhatsAppUrl } from '../data/yelagiriData';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const sections = NAV_LINKS.map((l) => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            setActiveHash(`#${sections[i]}`);
            break;
          }
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FBF9F4]/95 backdrop-blur-md border-b border-[#C8A86B]/25 shadow-[0_8px_30px_rgba(15,23,42,0.08)] py-3'
          : 'bg-gradient-to-b from-[#0F172A]/85 via-[#0F172A]/50 to-transparent py-4 sm:py-5'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A86B]"
          aria-label="Yelagiri Hills Cab Services Home"
        >
          <BrandLogo variant={scrolled ? 'dark' : 'light'} compact />
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-6 xl:gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative whitespace-nowrap py-1.5 text-sm font-medium tracking-wide transition-colors ${
                    scrolled
                      ? isActive
                        ? 'text-[#112A21]'
                        : 'text-[#254D3D] hover:text-[#112A21]'
                      : isActive
                        ? 'text-[#FBF9F4]'
                        : 'text-[#F7F3EA]/85 hover:text-[#FBF9F4]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-[#C8A86B] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={BUSINESS_INFO.phones[0].tel}
            className={`hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A86B] ${
              scrolled
                ? 'bg-[#112A21] text-[#FBF9F4] hover:bg-[#1A3B2E] shadow-sm'
                : 'bg-[#C8A86B] text-[#0F172A] hover:bg-[#DFC48C] shadow-md'
            }`}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex lg:hidden items-center justify-center rounded-full p-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A86B] ${
              scrolled
                ? 'text-[#112A21] hover:bg-[#EDE5D5]'
                : 'text-[#FBF9F4] bg-[#162238]/70 hover:bg-[#162238] border border-[#FBF9F4]/20'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-[480px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="mx-4 mt-3 rounded-2xl border border-[#C8A86B]/30 bg-[#FBF9F4] p-5 shadow-2xl">
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-[#112A21] hover:bg-[#EDE5D5]/70 transition-colors"
                >
                  <span>{link.label}</span>
                  <span className="text-[#C8A86B] text-xs">→</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-4 pt-4 border-t border-[#C8D6CB] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href={BUSINESS_INFO.phones[0].tel}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#112A21] px-4 py-3 text-sm font-semibold text-[#FBF9F4] hover:bg-[#1A3B2E] transition-colors"
            >
              <Phone className="h-4 w-4 text-[#D6B87C]" aria-hidden="true" />
              <span>{BUSINESS_INFO.phones[0].display}</span>
            </a>
            <a
              href={buildWhatsAppUrl(
                'Hello Yelagiri Hills Cab Services, I would like to enquire about your transportation services.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#5E7D6B]/40 bg-[#E7EEE8] px-4 py-3 text-sm font-semibold text-[#112A21] hover:bg-[#DCE6DD] transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-[#1A3B2E]" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
