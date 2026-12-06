import React from 'react';
import { CarFront, Clock, HeartHandshake, ShieldCheck } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/yelagiriData';
import { useReveal } from '../hooks/useReveal';

const ICON_MAP: Record<string, React.ReactNode> = {
  'reliable-service': <ShieldCheck className="h-6 w-6" aria-hidden="true" />,
  '24-7-assistance': <Clock className="h-6 w-6" aria-hidden="true" />,
  'customer-satisfaction': <HeartHandshake className="h-6 w-6" aria-hidden="true" />,
  'comfortable-vehicles': <CarFront className="h-6 w-6" aria-hidden="true" />,
};

export const WhyChooseUs: React.FC = () => {
  const { ref, visible } = useReveal();

  return (
    <section
      id="why-choose-us"
      className="relative bg-[#F7F3EA] py-20 sm:py-24 border-t border-[#DFD4BE]/70"
    >
      <div
        ref={ref}
        className={`reveal-up ${visible ? 'is-visible' : ''} mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-[#C8A86B]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#5E7D6B]">
                Why Choose Us
              </span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#112A21]">
              Dependable Hill Travel, Built on Trust.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#4A6856] leading-relaxed">
            Every journey across Yelagiri Hills and beyond is backed by well-maintained vehicles
            and dedicated personal care.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item) => (
            <article
              key={item.id}
              className="group relative flex flex-col justify-between rounded-3xl border border-[#DFD4BE] bg-[#FFFFFF] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C8A86B] hover:shadow-[0_18px_45px_rgba(17,42,33,0.09)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#112A21] text-[#D6B87C] transition-colors duration-300 group-hover:bg-[#1A3B2E]">
                    {ICON_MAP[item.id]}
                  </span>
                  <span className="font-display text-3xl font-semibold text-[#C8A86B]/55 transition-colors group-hover:text-[#C8A86B]">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-semibold text-[#112A21]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[0.95rem] leading-relaxed text-[#254D3D]">
                  {item.description}
                </p>
              </div>

              <div className="mt-7 h-[1.5px] w-12 bg-[#C8A86B]/50 transition-all duration-300 group-hover:w-full group-hover:bg-[#C8A86B]" />
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-[#4A6856]">
          <a
            href="#vehicles"
            className="font-semibold text-[#112A21] underline decoration-[#C8A86B] decoration-2 underline-offset-4 hover:text-[#4A6856] transition-colors"
          >
            Browse Yelagiri Car Rental Fleet →
          </a>
          <a
            href="#travel-services"
            className="font-semibold text-[#112A21] underline decoration-[#C8A86B] decoration-2 underline-offset-4 hover:text-[#4A6856] transition-colors"
          >
            Explore Taxi Services →
          </a>
          <a
            href="#contact"
            className="font-semibold text-[#112A21] underline decoration-[#C8A86B] decoration-2 underline-offset-4 hover:text-[#4A6856] transition-colors"
          >
            Contact 24/7 Cab Desk →
          </a>
        </div>
      </div>
    </section>
  );
};
