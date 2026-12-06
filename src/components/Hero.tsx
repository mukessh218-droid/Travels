import React from 'react';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/yelagiriData';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[84vh] sm:min-h-[90vh] flex items-center overflow-hidden bg-[#0F172A]"
    >
      {/* Rich Midnight Navy & Warm Champagne Gold atmospheric background */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 78% 24%, rgba(44, 67, 105, 0.58) 0%, rgba(22, 34, 56, 0.94) 48%, rgba(15, 23, 42, 1) 100%)',
          }}
        />
        <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#C8A86B]/14 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-[#334155]/25 blur-3xl" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 pb-20 sm:pt-32 sm:pb-24">
        <div className="max-w-3xl">
          <div className="animate-hero-rise inline-flex items-center gap-2.5 rounded-full border border-[#C8A86B]/45 bg-[#162238]/80 px-4 py-1.5 backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5 text-[#DFC48C]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F7F3EA]">
              Athanavoor · Yelagiri Hills · Est. {BUSINESS_INFO.established}
            </span>
          </div>

          <h1 className="animate-hero-rise-delay-1 mt-6 font-display text-5xl sm:text-6xl lg:text-[4.75rem] font-semibold leading-[1.06] tracking-tight text-[#FBF9F4]">
            {BUSINESS_INFO.heroHeading}
          </h1>

          <p className="animate-hero-rise-delay-2 mt-6 max-w-2xl text-base sm:text-xl leading-relaxed text-[#E2E8F0]/90">
            {BUSINESS_INFO.heroDescription}
          </p>

          <div className="animate-hero-rise-delay-3 mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#vehicles"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#C8A86B] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#0F172A] shadow-lg transition-all duration-300 hover:bg-[#DFC48C] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF9F4]"
            >
              <span>Explore Our Vehicles</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href={BUSINESS_INFO.phones[0].tel}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#F7F3EA]/45 bg-[#162238]/65 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#FBF9F4] backdrop-blur-sm transition-all duration-300 hover:border-[#DFC48C] hover:bg-[#1E2E4A] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A86B]"
            >
              <Phone className="h-4 w-4 text-[#DFC48C]" aria-hidden="true" />
              <span>Call Now</span>
            </a>
          </div>

          {/* Direct verified dispatch strip */}
          <div className="animate-hero-rise-delay-3 mt-12 pt-8 border-t border-[#F7F3EA]/15 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-[#E2E8F0]/85">
            <span className="text-xs uppercase tracking-[0.2em] text-[#DFC48C] font-semibold">
              24/7 Travel Assistance
            </span>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {BUSINESS_INFO.phones.map((phone) => (
                <a
                  key={phone.display}
                  href={phone.tel}
                  className="font-medium text-[#FBF9F4] hover:text-[#DFC48C] transition-colors"
                >
                  {phone.display}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About Us section"
        className="hidden md:flex absolute bottom-7 right-8 z-10 flex-col items-center gap-2 text-[#F7F3EA]/70 hover:text-[#DFC48C] transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.28em]">Scroll</span>
        <span className="h-9 w-[1.5px] bg-gradient-to-b from-[#DFC48C] to-transparent origin-top animate-scroll-line" />
      </a>
    </section>
  );
};
