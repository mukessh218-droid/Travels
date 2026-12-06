import React from 'react';
import { Calendar, MapPin, UserCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/yelagiriData';
import { useReveal } from '../hooks/useReveal';

export const AboutSection: React.FC = () => {
  const { ref, visible } = useReveal();

  return (
    <section
      id="about"
      className="relative bg-[#F7F3EA] py-20 sm:py-28 overflow-hidden"
    >
      {/* Subtle decorative sage glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#5E7D6B]/10 blur-3xl"
      />

      <div
        ref={ref}
        className={`reveal-up ${visible ? 'is-visible' : ''} mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Split Photographic Collage */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(17,42,33,0.16)] aspect-[4/3] bg-[#1A3B2E]">
              <img
                src="./images/yelagiri-mountain-road.webp"
                alt="Scenic winding mountain ghat road in Yelagiri Hills for Yelagiri sightseeing taxi and car rental journeys"
                width={1200}
                height={896}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D16]/45 via-transparent to-transparent" />
            </div>

            {/* Overlapping secondary frame */}
            <div className="hidden sm:block absolute -bottom-8 -right-4 lg:-right-8 w-56 md:w-64 rounded-2xl overflow-hidden border-4 border-[#F7F3EA] shadow-[0_18px_40px_rgba(17,42,33,0.22)] bg-[#112A21]">
              <img
                src="./images/vehicle-sedan.webp"
                alt="Well-maintained air-conditioned sedan for cab service in Yelagiri Hills"
                width={1200}
                height={896}
                className="h-44 w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>

            {/* Heritage emblem badge */}
            <div className="mt-5 sm:mt-0 sm:absolute sm:top-6 sm:-left-5 inline-flex items-center gap-3 rounded-2xl border border-[#C8A86B]/50 bg-[#112A21] px-5 py-3.5 text-[#FBF9F4] shadow-xl">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C8A86B]/15 text-[#D6B87C] font-display text-lg font-bold">
                ’98
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#D6B87C] font-semibold">
                  Established
                </p>
                <p className="text-sm font-semibold text-[#FBF9F4]">
                  Serving Since {BUSINESS_INFO.established}
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Story & Business Facts */}
          <div className="lg:col-span-6 lg:pl-4">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-[#C8A86B]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#5E7D6B]">
                About Yelagiri Hills Cab Services
              </span>
            </div>

            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold leading-[1.12] text-[#112A21]">
              Rooted in Yelagiri Hills Since 1998.
            </h2>

            <div className="mt-6 space-y-5 text-base sm:text-[1.05rem] leading-relaxed text-[#254D3D]">
              {BUSINESS_INFO.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Verified Business Credentials Strip */}
            <dl className="mt-9 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#DFD4BE] pt-7">
              <div className="rounded-2xl bg-[#EFE8D8]/75 p-4 border border-[#DFD4BE]/80">
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5E7D6B]">
                  <UserCheck className="h-3.5 w-3.5 text-[#A68649]" aria-hidden="true" />
                  <span>Founder</span>
                </dt>
                <dd className="mt-1.5 font-display text-xl font-semibold text-[#112A21]">
                  {BUSINESS_INFO.founder}
                </dd>
              </div>

              <div className="rounded-2xl bg-[#EFE8D8]/75 p-4 border border-[#DFD4BE]/80">
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5E7D6B]">
                  <Calendar className="h-3.5 w-3.5 text-[#A68649]" aria-hidden="true" />
                  <span>Established</span>
                </dt>
                <dd className="mt-1.5 font-display text-xl font-semibold text-[#112A21]">
                  {BUSINESS_INFO.established}
                </dd>
              </div>

              <div className="rounded-2xl bg-[#EFE8D8]/75 p-4 border border-[#DFD4BE]/80">
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5E7D6B]">
                  <MapPin className="h-3.5 w-3.5 text-[#A68649]" aria-hidden="true" />
                  <span>Location</span>
                </dt>
                <dd className="mt-1.5 font-display text-xl font-semibold text-[#112A21]">
                  Athanavoor
                </dd>
              </div>
            </dl>

            {/* Internal Navigation Links */}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
              <a
                href="#vehicles"
                className="text-[#112A21] underline decoration-[#C8A86B] decoration-2 underline-offset-4 hover:text-[#4A6856] transition-colors"
              >
                View Our Vehicles →
              </a>
              <a
                href="#travel-services"
                className="text-[#112A21] underline decoration-[#C8A86B] decoration-2 underline-offset-4 hover:text-[#4A6856] transition-colors"
              >
                Explore Travel Services →
              </a>
              <a
                href="#contact"
                className="text-[#112A21] underline decoration-[#C8A86B] decoration-2 underline-offset-4 hover:text-[#4A6856] transition-colors"
              >
                Book 24/7 Taxi →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
