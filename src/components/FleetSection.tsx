import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  VEHICLES,
  VEHICLE_CATEGORIES,
  VehicleCategoryItem,
  VehicleItem,
  buildWhatsAppUrl,
} from '../data/yelagiriData';
import { useReveal } from '../hooks/useReveal';

export const FleetSection: React.FC = () => {
  const { ref, visible } = useReveal();
  const gridCategories = VEHICLE_CATEGORIES.slice(0, 3);
  const onRequestCategory = VEHICLE_CATEGORIES[3];

  return (
    <section
      id="vehicles"
      className="relative bg-[#FFFFFF] py-20 sm:py-24 border-t border-[#DFD4BE]/70"
    >
      <div
        ref={ref}
        className={`reveal-up ${visible ? 'is-visible' : ''} mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
      >
        {/* Main Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center justify-center gap-3">
            <span className="h-[1.5px] w-8 bg-[#C8A86B]" />
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#5E7D6B]">
              Air-Conditioned Fleet
            </span>
            <span className="h-[1.5px] w-8 bg-[#C8A86B]" />
          </div>

          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#112A21]">
            Our Vehicles
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#4A6856] leading-relaxed">
            Travel comfortably with our well-maintained vehicles. Choose the right vehicle for your
            journey.
          </p>
        </div>

        {/* Tier 1: Featured Core Models */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {VEHICLES.map((vehicle: VehicleItem) => (
            <article
              key={vehicle.id}
              className="group flex flex-col justify-between rounded-3xl border border-[#DFD4BE] bg-[#F7F3EA] p-5 sm:p-6 shadow-[0_12px_32px_rgba(17,42,33,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C8A86B] hover:bg-[#FBF9F4] hover:shadow-[0_22px_48px_rgba(17,42,33,0.12)]"
            >
              <div>
                <div className="overflow-hidden rounded-2xl border border-[#DFD4BE]/80 bg-[#FFFFFF] aspect-[4/3]">
                  <img
                    src={vehicle.image}
                    alt={vehicle.imageAlt}
                    width={1200}
                    height={896}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="mt-6">
                  <div className="h-[2px] w-10 bg-[#C8A86B] transition-all duration-300 group-hover:w-16" />
                  <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-[#112A21]">
                    {vehicle.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[0.95rem] leading-relaxed text-[#254D3D]">
                    {vehicle.description}
                  </p>
                </div>
              </div>

              <div className="mt-7 pt-2">
                <a
                  href={buildWhatsAppUrl(vehicle.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#112A21] px-6 py-3.5 text-sm font-semibold text-[#FBF9F4] transition-all duration-300 hover:bg-[#1A3B2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A86B]"
                >
                  <MessageCircle className="h-4 w-4 text-[#DFC48C]" aria-hidden="true" />
                  <span>Enquire Now</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Tier 2: Additional Vehicle Categories (Subject to Availability) */}
        <div className="mt-20 pt-14 border-t border-[#DFD4BE]/80">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5E7D6B]">
                More Options · Subject to Vehicle Availability
              </span>
              <p className="mt-2 font-display text-2xl sm:text-4xl font-semibold text-[#112A21]">
                Explore Vehicle Categories
              </p>
            </div>
            <p className="max-w-md text-sm text-[#4A6856] leading-relaxed">
              Additional vehicle categories can be arranged based on trip requirements and current
              availability.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {gridCategories.map((cat: VehicleCategoryItem) => (
              <article
                key={cat.id}
                className="group flex flex-col justify-between rounded-3xl border border-[#DFD4BE] bg-[#FBF9F4] p-5 shadow-[0_8px_24px_rgba(17,42,33,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C8A86B] hover:shadow-[0_18px_40px_rgba(17,42,33,0.1)]"
              >
                <div>
                  <div className="overflow-hidden rounded-2xl border border-[#DFD4BE]/80 bg-[#FFFFFF] aspect-[4/3]">
                    <img
                      src={cat.image}
                      alt={cat.imageAlt}
                      width={1200}
                      height={896}
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="mt-5">
                    <span className="inline-flex items-center rounded-full bg-[#EFE8D8] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5E7D6B]">
                      {cat.availabilityNote}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-[#112A21]">
                      {cat.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#254D3D]">
                      {cat.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href={buildWhatsAppUrl(cat.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#112A21]/25 bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#112A21] transition-all duration-300 hover:border-[#112A21] hover:bg-[#112A21] hover:text-[#FBF9F4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A86B]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#A68649]" aria-hidden="true" />
                    <span>Enquire for Availability</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* 7th Category: Other Vehicles Available on Request */}
          {onRequestCategory && (
            <article className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center rounded-3xl border border-[#C8A86B]/45 bg-[#F7F3EA] p-5 sm:p-6 shadow-[0_10px_28px_rgba(17,42,33,0.05)] transition-all duration-300 hover:border-[#C8A86B]">
              <div className="md:col-span-4 overflow-hidden rounded-2xl border border-[#DFD4BE]/80 bg-[#FFFFFF] aspect-[4/3]">
                <img
                  src={onRequestCategory.image}
                  alt={onRequestCategory.imageAlt}
                  width={1200}
                  height={896}
                  className="h-full w-full object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="md:col-span-8 flex flex-col justify-between gap-5 md:pl-3">
                <div>
                  <span className="inline-flex items-center rounded-full bg-[#112A21] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DFC48C]">
                    {onRequestCategory.availabilityNote}
                  </span>
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-[#112A21]">
                    {onRequestCategory.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm sm:text-base leading-relaxed text-[#254D3D]">
                    {onRequestCategory.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(onRequestCategory.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#112A21] px-6 py-3 text-sm font-semibold text-[#FBF9F4] transition-colors hover:bg-[#1A3B2E]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#DFC48C]" aria-hidden="true" />
                    <span>Enquire for Availability</span>
                  </a>

                  <a
                    href={BUSINESS_INFO.phones[1].tel}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#112A21]/25 bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#112A21] transition-colors hover:bg-[#EFE8D8]"
                  >
                    <Phone className="h-4 w-4 text-[#A68649]" aria-hidden="true" />
                    <span>Call {BUSINESS_INFO.phones[1].display}</span>
                  </a>
                </div>
              </div>
            </article>
          )}
        </div>

        {/* Internal Cross-Link to Travel Services */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-[#4A6856]">
          <span>Looking for sightseeing or outstation options?</span>
          <a
            href="#travel-services"
            className="font-semibold text-[#112A21] underline decoration-[#C8A86B] decoration-2 underline-offset-4 hover:text-[#4A6856] transition-colors"
          >
            Explore Our Travel Services →
          </a>
          <a
            href="#contact"
            className="font-semibold text-[#112A21] underline decoration-[#C8A86B] decoration-2 underline-offset-4 hover:text-[#4A6856] transition-colors"
          >
            Contact 24/7 Dispatch →
          </a>
        </div>
      </div>
    </section>
  );
};
