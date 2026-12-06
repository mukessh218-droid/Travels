import React from 'react';
import {
  Clock,
  Compass,
  MapPin,
  MessageCircle,
  Phone,
  Repeat,
  SlidersHorizontal,
  Users,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  TRAVEL_SERVICES,
  TravelServiceItem,
  buildWhatsAppUrl,
} from '../data/yelagiriData';
import { useReveal } from '../hooks/useReveal';

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  'local-yelagiri': <MapPin className="h-5 w-5" aria-hidden="true" />,
  'outstation-travel': <Compass className="h-5 w-5" aria-hidden="true" />,
  'round-trip': <Repeat className="h-5 w-5" aria-hidden="true" />,
  'family-travel': <Users className="h-5 w-5" aria-hidden="true" />,
  '24-7-assistance': <Clock className="h-5 w-5" aria-hidden="true" />,
  'customized-travel': <SlidersHorizontal className="h-5 w-5" aria-hidden="true" />,
};

export const TravelServicesSection: React.FC = () => {
  const { ref, visible } = useReveal();

  return (
    <section
      id="travel-services"
      className="relative bg-[#112A21] py-20 sm:py-24 text-[#FBF9F4] overflow-hidden"
    >
      {/* Subtle deep forest ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-96 w-[760px] rounded-full bg-[#254D3D]/40 blur-3xl"
      />

      <div
        ref={ref}
        className={`reveal-up ${visible ? 'is-visible' : ''} relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center justify-center gap-3">
            <span className="h-[1.5px] w-8 bg-[#C8A86B]" />
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D6B87C]">
              Our Travel Services
            </span>
            <span className="h-[1.5px] w-8 bg-[#C8A86B]" />
          </div>

          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#FBF9F4]">
            Travel Services for Every Journey
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#C8D6CB] leading-relaxed">
            From local travel to long-distance journeys, we make every trip comfortable and
            convenient.
          </p>
        </div>

        {/* 6 Symmetrical Service Cards (3x2 on desktop) */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TRAVEL_SERVICES.map((service: TravelServiceItem) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-3xl border border-[#C8A86B]/25 bg-[#16362A] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C8A86B]/70 hover:bg-[#1A3F31] hover:shadow-[0_18px_45px_rgba(0,0,0,0.22)]"
            >
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#C8A86B]/15 text-[#DFC48C] border border-[#C8A86B]/30">
                  {SERVICE_ICONS[service.id]}
                </span>

                <h3 className="mt-5 font-display text-2xl font-semibold text-[#FBF9F4]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[0.95rem] leading-relaxed text-[#C8D6CB]">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#F7F3EA]/10">
                <a
                  href={buildWhatsAppUrl(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C8A86B] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0A1D16] transition-colors hover:bg-[#DFC48C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF9F4]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire Now</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Dual Phone Strip & Internal Links */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#C8D6CB]">
          <span className="uppercase tracking-[0.18em] text-[#D6B87C] font-semibold">
            Direct Travel Desk:
          </span>
          {BUSINESS_INFO.phones.map((phone) => (
            <a
              key={phone.display}
              href={phone.tel}
              className="inline-flex items-center gap-1.5 font-semibold text-[#FBF9F4] hover:text-[#DFC48C] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#D6B87C]" aria-hidden="true" />
              <span>{phone.display}</span>
            </a>
          ))}
          <a
            href="#vehicles"
            className="font-semibold text-[#DFC48C] underline decoration-[#C8A86B]/60 underline-offset-4 hover:text-[#FBF9F4] transition-colors"
          >
            Compare Vehicles →
          </a>
          <a
            href="#contact"
            className="font-semibold text-[#DFC48C] underline decoration-[#C8A86B]/60 underline-offset-4 hover:text-[#FBF9F4] transition-colors"
          >
            Contact Us →
          </a>
        </div>
      </div>
    </section>
  );
};
