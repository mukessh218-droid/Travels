export interface PhoneContact {
  display: string;
  tel: string;
  whatsappNumber: string;
  label: string;
}

export interface WhyChooseUsItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface VehicleItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export interface VehicleCategoryItem {
  id: string;
  title: string;
  description: string;
  availabilityNote: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export interface TravelServiceItem {
  id: string;
  title: string;
  description: string;
  whatsappMessage: string;
}

export const BUSINESS_INFO = {
  name: 'Yelagiri Hills Cab Services',
  founder: 'Subramani R',
  established: 1998,
  location: 'Athanavoor, Yelagiri Hills, Tamil Nadu.',
  shortLocation: 'Athanavoor, Yelagiri Hills',
  heroHeading: 'Yelagiri Hills Cab Services',
  heroDescription:
    'Experience comfortable journeys, reliable transportation and memorable travel experiences with Yelagiri Hills Cab Services.',
  aboutParagraphs: [
    'Yelagiri Hills Cab Services (Yelagiri Travels) was founded by Subramani R in 1998 in Yelagiri Hills. With years of experience in the travel industry, we are dedicated to providing comfortable, reliable and affordable taxi service in Yelagiri and car rental solutions.',
    'We take pride in offering well-maintained, air-conditioned vehicles and dependable cab service in Yelagiri. Our primary focus is customer satisfaction, professional service and comfortable journeys for individuals, families and corporate customers.',
  ],
  phones: [
    {
      display: '+91 77080 90770',
      tel: 'tel:+917708090770',
      whatsappNumber: '917708090770',
      label: 'Primary Desk',
    },
    {
      display: '+91 94423 15796',
      tel: 'tel:+919442315796',
      whatsappNumber: '919442315796',
      label: '24/7 Dispatch',
    },
  ] as PhoneContact[],
  mapQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Athanavoor+Yelagiri+Hills+Tamil+Nadu',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Vehicles', href: '#vehicles' },
  { label: 'Travel Services', href: '#travel-services' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Contact', href: '#contact' },
];

export const VEHICLES: VehicleItem[] = [
  {
    id: 'swift',
    title: 'Maruti Suzuki Swift',
    description:
      'A comfortable and economical choice for small families and individual journeys.',
    image: './images/car-swift.webp',
    imageAlt:
      'Maruti Suzuki Swift air-conditioned car available with Yelagiri Hills Cab Services for Yelagiri car rental and sightseeing taxi',
    whatsappMessage:
      'Hello Yelagiri Hills Cab Services, I would like to enquire about your Maruti Suzuki Swift and available travel options. Please share the available options.',
  },
  {
    id: 'toyota-innova',
    title: 'Toyota Innova',
    description:
      'Spacious and comfortable travel for families and group journeys.',
    image: './images/car-innova.webp',
    imageAlt:
      'Silver Toyota Innova 7-seater vehicle for family cab service in Yelagiri and outstation travel',
    whatsappMessage:
      'Hello Yelagiri Hills Cab Services, I would like to enquire about your Toyota Innova and travel services. Please share the available options.',
  },
  {
    id: 'toyota-innova-crysta',
    title: 'Toyota Innova Crysta',
    description:
      'Enjoy premium comfort and spacious seating for longer journeys.',
    image: './images/car-innova-crysta.webp',
    imageAlt:
      'Pearl white Toyota Innova Crysta MPV for premium Yelagiri outstation taxi and hill-station tours',
    whatsappMessage:
      'Hello Yelagiri Hills Cab Services, I would like to enquire about your Toyota Innova Crysta and travel services. Please share the available options.',
  },
];

export const VEHICLE_CATEGORIES: VehicleCategoryItem[] = [
  {
    id: 'economy-cars',
    title: 'Economy Cars',
    description:
      'Practical and comfortable air-conditioned rides suited for solo travellers and everyday hill station drops.',
    availabilityNote: 'Subject to vehicle availability',
    image: './images/cat-economy.webp',
    imageAlt:
      'Silver compact economy car for affordable taxi service in Yelagiri Hills, Tamil Nadu',
    whatsappMessage:
      'Hello Yelagiri Hills Cab Services, I would like to enquire about Economy Cars and your travel services. Please share the available options.',
  },
  {
    id: 'hatchback-cars',
    title: 'Hatchback Cars',
    description:
      'Nimble, well-maintained hatchbacks ideal for winding mountain roads, couples, and short family outings.',
    availabilityNote: 'Subject to vehicle availability',
    image: './images/cat-hatchback.webp',
    imageAlt:
      'Slate-blue 5-door hatchback car for Yelagiri sightseeing taxi and local hill travel',
    whatsappMessage:
      'Hello Yelagiri Hills Cab Services, I would like to enquire about Hatchback Cars and your travel services. Please share the available options.',
  },
  {
    id: 'muv-family',
    title: 'MUV / Family Vehicles',
    description:
      'Generous multi-passenger seating and luggage room designed for comfortable family and group travel.',
    availabilityNote: 'Subject to vehicle availability',
    image: './images/cat-muv.webp',
    imageAlt:
      'Spacious 7-seater MUV family vehicle for Yelagiri car rental and group journeys',
    whatsappMessage:
      'Hello Yelagiri Hills Cab Services, I would like to enquire about MUV / Family Vehicles and your travel services. Please share the available options.',
  },
  {
    id: 'other-on-request',
    title: 'Other Vehicles Available on Request',
    description:
      'Need a larger group vehicle or specific seating arrangement? Reach out to check current options for your trip.',
    availabilityNote: 'Arranged on prior enquiry & availability',
    image: './images/cat-on-request.webp',
    imageAlt:
      'White air-conditioned group travel van available on request from Yelagiri Hills Cab Services',
    whatsappMessage:
      'Hello Yelagiri Hills Cab Services, I would like to enquire about other vehicle options available on request. Please share the available options.',
  },
];

export const TRAVEL_SERVICES: TravelServiceItem[] = [
  {
    id: 'local-yelagiri',
    title: 'Local Yelagiri Travel',
    description:
      'Reliable Yelagiri sightseeing taxi and local cab service around Yelagiri Hills, covering hill viewpoints and pickups from Athanavoor.',
    whatsappMessage:
      'Hello Yelagiri Hills Cab Services, I would like to enquire about Local Yelagiri Travel and your vehicles. Please share the available options.',
  },
  {
    id: 'outstation-travel',
    title: 'Outstation Travel',
    description:
      'Dependable Yelagiri outstation taxi and cab service from Yelagiri Hills to your preferred destination across Tamil Nadu and neighbouring cities.',
    whatsappMessage:
      'Hello Yelagiri Hills Cab Services, I would like to enquire about Outstation Travel from Yelagiri and available vehicles. Please share the available options.',
  },
  {
    id: 'round-trip',
    title: 'Round-Trip Packages',
    description:
      'Convenient round-trip cab service in Yelagiri with punctual pickup, waiting flexibility, and comfortable return transportation.',
    whatsappMessage:
      'Hello Yelagiri Hills Cab Services, I would like to enquire about Round-Trip Packages and your vehicles. Please share the available options.',
  },
  {
    id: 'family-travel',
    title: 'Family Travel',
    description:
      'Spacious Yelagiri car rental options including Swift, Toyota Innova, and Toyota Innova Crysta tailored for families and groups.',
    whatsappMessage:
      'Hello Yelagiri Hills Cab Services, I would like to enquire about Family Travel vehicle options and services. Please share the available options.',
  },
  {
    id: '24-7-assistance',
    title: '24/7 Travel Assistance',
    description:
      'Round-the-clock taxi service in Yelagiri with reliable pickup arrangements and dedicated customer support whenever travellers need assistance.',
    whatsappMessage:
      'Hello Yelagiri Hills Cab Services, I would like to enquire about 24/7 Travel Assistance and pickup arrangements. Please share the available options.',
  },
  {
    id: 'customized-travel',
    title: 'Customized Travel',
    description:
      'Tailored Yelagiri sightseeing taxi or outstation cab plans—contact Yelagiri Hills Cab Services to discuss your route and travel requirements.',
    whatsappMessage:
      'Hello Yelagiri Hills Cab Services, I would like to enquire about your vehicles and customized travel services. Please share the available options.',
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'reliable-service',
    number: '01',
    title: 'Reliable Service',
    description: 'Trusted travel assistance and dependable transportation.',
  },
  {
    id: '24-7-assistance',
    number: '02',
    title: '24/7 Assistance',
    description: 'Dedicated customer support whenever travellers need assistance.',
  },
  {
    id: 'customer-satisfaction',
    number: '03',
    title: 'Customer Satisfaction',
    description: 'Building long-lasting relationships through quality service.',
  },
  {
    id: 'comfortable-vehicles',
    number: '04',
    title: 'Comfortable Vehicles',
    description: 'Well-maintained and air-conditioned vehicles for enjoyable journeys.',
  },
];

export function buildWhatsAppUrl(message: string, phoneIndex = 0): string {
  const contact = BUSINESS_INFO.phones[phoneIndex] ?? BUSINESS_INFO.phones[0];
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
