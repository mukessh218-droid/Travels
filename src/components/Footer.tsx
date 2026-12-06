import React from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import {
  BUSINESS_INFO,
  NAV_LINKS,
  TRAVEL_SERVICES,
  VEHICLES,
  buildWhatsAppUrl,
} from '../data/yelagiriData';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A1D16] text-[#E7EEE8] border-t border-[#C8A86B]/20 pb-20 sm:pb-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Introduction */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label="Yelagiri Hills Cab Services Top">
              <BrandLogo variant="light" />
            </a>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#C8D6CB]">
              Founded by {BUSINESS_INFO.founder} in {BUSINESS_INFO.established},{' '}
              {BUSINESS_INFO.name} is committed to comfortable, reliable and affordable
              air-conditioned transportation from Athanavoor, Yelagiri Hills.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-[#D6B87C]">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{BUSINESS_INFO.location}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B87C]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#C8D6CB] hover:text-[#FBF9F4] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Vehicles & Travel Services */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B87C]">
              Vehicles &amp; Services
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {VEHICLES.map((vehicle) => (
                <li key={vehicle.id}>
                  <a
                    href="#vehicles"
                    className="text-[#C8D6CB] hover:text-[#FBF9F4] transition-colors"
                  >
                    {vehicle.title}
                  </a>
                </li>
              ))}
              {TRAVEL_SERVICES.slice(0, 4).map((svc) => (
                <li key={svc.id}>
                  <a
                    href="#travel-services"
                    className="text-[#C8D6CB] hover:text-[#FBF9F4] transition-colors"
                  >
                    {svc.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B87C]">
              24/7 Contact
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              {BUSINESS_INFO.phones.map((phone) => (
                <li key={phone.display}>
                  <a
                    href={phone.tel}
                    className="inline-flex items-center gap-2.5 font-medium text-[#FBF9F4] hover:text-[#DFC48C] transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#D6B87C]" aria-hidden="true" />
                    <span>{phone.display}</span>
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={buildWhatsAppUrl(
                    'Hello Yelagiri Hills Cab Services, I would like to enquire about your vehicles and travel services. Please share the available options.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C8A86B]/45 bg-[#112A21] px-4 py-2 text-xs font-semibold text-[#DFC48C] hover:bg-[#1A3B2E] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#F7F3EA]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7B9986]">
          <p>
            © {currentYear} {BUSINESS_INFO.name}. Founded by {BUSINESS_INFO.founder} in{' '}
            {BUSINESS_INFO.established}.
          </p>
          <p>{BUSINESS_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
};
