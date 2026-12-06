import React, { useState } from 'react';
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/yelagiriData';
import { useReveal } from '../hooks/useReveal';

const ROUTE_OPTIONS = [
  'Maruti Suzuki Swift — Small Family / Individual Journey',
  'Toyota Innova — Family & Group Journey',
  'Toyota Innova Crysta — Premium Comfort Journey',
  'Local Yelagiri / Outstation Travel',
  'Vehicle Availability Enquiry (Economy / Hatchback / MUV / Other)',
];

export const ContactSection: React.FC = () => {
  const { ref, visible } = useReveal();
  const [selectedRoute, setSelectedRoute] = useState(ROUTE_OPTIONS[0]);
  const [customerName, setCustomerName] = useState('');
  const [travelNotes, setTravelNotes] = useState('');
  const [selectedPhoneIdx, setSelectedPhoneIdx] = useState(0);

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = [
      'Hello Yelagiri Hills Cab Services,',
      `Enquiry: ${selectedRoute}`,
      customerName.trim() ? `Name: ${customerName.trim()}` : '',
      travelNotes.trim() ? `Details: ${travelNotes.trim()}` : '',
    ].filter(Boolean);

    const url = buildWhatsAppUrl(parts.join('\n'), selectedPhoneIdx);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="relative bg-[#FBF9F4] py-20 sm:py-28 border-t border-[#DFD4BE]/80"
    >
      <div
        ref={ref}
        className={`reveal-up ${visible ? 'is-visible' : ''} mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Direct Contact Details & Location Card */}
          <div className="lg:col-span-6 flex flex-col justify-between rounded-3xl bg-[#112A21] p-8 sm:p-10 text-[#FBF9F4] shadow-[0_24px_60px_rgba(17,42,33,0.18)]">
            <div>
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#C8A86B]" />
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D6B87C]">
                  Contact Us
                </span>
              </div>

              <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold leading-tight text-[#FBF9F4]">
                Plan Your Journey With Us.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#C8D6CB]">
                Speak directly with our team for prompt pickups, round-trip availability, and
                comfortable air-conditioned vehicles in Yelagiri Hills and beyond.
              </p>

              {/* Phone Numbers */}
              <div className="mt-8 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B87C]">
                  24/7 Telephone &amp; WhatsApp Lines
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {BUSINESS_INFO.phones.map((phone, idx) => (
                    <div
                      key={phone.display}
                      className="rounded-2xl border border-[#C8A86B]/30 bg-[#18392C] p-5 transition-colors hover:border-[#C8A86B]/65"
                    >
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8D6CB]">
                        {phone.label}
                      </span>
                      <a
                        href={phone.tel}
                        className="mt-1.5 block font-display text-2xl font-semibold text-[#FBF9F4] hover:text-[#DFC48C] transition-colors"
                      >
                        {phone.display}
                      </a>
                      <div className="mt-4 flex items-center gap-2">
                        <a
                          href={phone.tel}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#C8A86B] px-3.5 py-1.5 text-xs font-semibold text-[#0A1D16] hover:bg-[#DFC48C] transition-colors"
                        >
                          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Call</span>
                        </a>
                        <a
                          href={buildWhatsAppUrl(
                            'Hello Yelagiri Hills Cab Services, I would like to enquire about transportation.',
                            idx
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#F7F3EA]/25 px-3.5 py-1.5 text-xs font-semibold text-[#FBF9F4] hover:border-[#D6B87C] hover:bg-[#254D3D] transition-colors"
                        >
                          <MessageCircle className="h-3.5 w-3.5 text-[#D6B87C]" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Business Location & Service Hours */}
            <div className="mt-8 pt-7 border-t border-[#F7F3EA]/12 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C8A86B]/15 text-[#D6B87C]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D6B87C]">
                    Location
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#FBF9F4]">
                    {BUSINESS_INFO.location}
                  </p>
                  <a
                    href={BUSINESS_INFO.mapQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#DFC48C] hover:underline"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C8A86B]/15 text-[#D6B87C]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D6B87C]">
                    Availability
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#FBF9F4]">
                    24/7 Transportation &amp; Travel Assistance
                  </p>
                  <p className="mt-1 text-xs text-[#C8D6CB]">
                    Serving individuals, families &amp; corporate travellers
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive WhatsApp Enquiry Composer */}
          <div className="lg:col-span-6 rounded-3xl border border-[#DFD4BE] bg-[#F7F3EA] p-8 sm:p-10 shadow-[0_14px_40px_rgba(17,42,33,0.06)] flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5E7D6B]">
                Instant WhatsApp Enquiry
              </span>
              <h3 className="mt-2 font-display text-3xl font-semibold text-[#112A21]">
                Send Your Trip Details Directly
              </h3>
              <p className="mt-2 text-sm text-[#4A6856] leading-relaxed">
                Select your route or pickup requirement below and connect straight with Yelagiri
                Hills Cab Services on WhatsApp.
              </p>

              <form onSubmit={handleWhatsAppSubmit} className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="contact-route"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#254D3D]"
                  >
                    Service / Route
                  </label>
                  <select
                    id="contact-route"
                    value={selectedRoute}
                    onChange={(e) => setSelectedRoute(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#C8D6CB] bg-[#FFFFFF] px-4 py-3 text-sm font-medium text-[#112A21] focus:border-[#112A21] focus:outline-none focus:ring-2 focus:ring-[#C8A86B]/50"
                  >
                    {ROUTE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#254D3D]"
                    >
                      Your Name (Optional)
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Karthik"
                      className="mt-2 w-full rounded-xl border border-[#C8D6CB] bg-[#FFFFFF] px-4 py-3 text-sm text-[#112A21] placeholder:text-[#7B9986] focus:border-[#112A21] focus:outline-none focus:ring-2 focus:ring-[#C8A86B]/50"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-desk"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#254D3D]"
                    >
                      Preferred WhatsApp Desk
                    </label>
                    <select
                      id="contact-desk"
                      value={selectedPhoneIdx}
                      onChange={(e) => setSelectedPhoneIdx(Number(e.target.value))}
                      className="mt-2 w-full rounded-xl border border-[#C8D6CB] bg-[#FFFFFF] px-4 py-3 text-sm font-medium text-[#112A21] focus:border-[#112A21] focus:outline-none focus:ring-2 focus:ring-[#C8A86B]/50"
                    >
                      {BUSINESS_INFO.phones.map((p, idx) => (
                        <option key={p.display} value={idx}>
                          {p.display} ({p.label})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#254D3D]"
                  >
                    Pickup Location, Date or Notes (Optional)
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={3}
                    value={travelNotes}
                    onChange={(e) => setTravelNotes(e.target.value)}
                    placeholder="Share your pickup point, preferred date/time, or number of travellers..."
                    className="mt-2 w-full rounded-xl border border-[#C8D6CB] bg-[#FFFFFF] px-4 py-3 text-sm text-[#112A21] placeholder:text-[#7B9986] focus:border-[#112A21] focus:outline-none focus:ring-2 focus:ring-[#C8A86B]/50"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#112A21] px-6 py-4 text-sm sm:text-base font-semibold text-[#FBF9F4] shadow-md transition-all duration-300 hover:bg-[#1A3B2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A86B] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4 text-[#DFC48C]" aria-hidden="true" />
                  <span>Send WhatsApp Enquiry</span>
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            <p className="mt-6 text-xs text-[#5E7D6B] text-center">
              Opens WhatsApp directly with your pre-filled message to{' '}
              <span className="font-semibold text-[#112A21]">
                {BUSINESS_INFO.phones[selectedPhoneIdx]?.display}
              </span>
              . Browse{' '}
              <a
                href="#vehicles"
                className="font-semibold text-[#112A21] underline decoration-[#C8A86B] underline-offset-2"
              >
                our vehicles
              </a>{' '}
              or{' '}
              <a
                href="#travel-services"
                className="font-semibold text-[#112A21] underline decoration-[#C8A86B] underline-offset-2"
              >
                travel services
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
