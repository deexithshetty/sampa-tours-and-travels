/**
 * Central Business Configuration – Sampa Tours and Travels
 * ---------------------------------------------------------
 * Single-source configuration for business identity, phone/WhatsApp links,
 * real Force Urbania photos, services, vehicle options, customer reviews, and developer credit.
 */

export interface UrbaniaPhoto {
  id: string;
  image: string;
  imageAlt: string;
}

export interface ServiceOffering {
  id: string;
  number: string;
  title: string;
  description: string;
  tripTypeValue: string;
}

export interface VehicleOption {
  id: string;
  name: string;
  isHighlighted?: boolean;
  subtitle: string;
  image?: string;
  imageAlt?: string;
  tripTypeValue: string;
}

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface GoogleReviewItem {
  id: string;
  reviewerName: string;
  rating: 5;
  dateLabel: string;
  reviewText: string;
}

const env = import.meta.env;

const rawPhone =
  (env.VITE_BUSINESS_PHONE as string | undefined) || '+91 9591308770';
const rawWhatsappDigits =
  ((env.VITE_WHATSAPP_NUMBER as string | undefined) || '916364674535').replace(
    /\D/g,
    ''
  );
const whatsappDisplay =
  (env.VITE_WHATSAPP_DISPLAY as string | undefined) || '+91 6364674535';

/** Actual uploaded Sampa Force Urbania photographs */
export const UPLOADED_URBANIA_PHOTOS = {
  frontSide:
    '/assets/aistudio/WhatsApp_Image_2026-12-05_at_7.45.38_PM_c4f6906a.jpeg',
  rearSide:
    '/assets/aistudio/WhatsApp_Image_2026-12-05_at_7.46.37_PM_e288a16f.jpeg',
  frontTemple:
    '/assets/aistudio/WhatsApp_Image_2026-12-05_at_7.46.46_PM_7bff9a0f.jpeg',
  frontStreet:
    '/assets/aistudio/WhatsApp_Image_2026-12-05_at_7.46.48_PM_468944b8.jpeg',
} as const;

export const BUSINESS_CONFIG = {
  name: 'Sampa Tours and Travels',
  tagline: 'Comfortable Journeys. Memorable Memories.',
  positioning:
    'Group Tours · Customised Travel · Force Urbania, Tempo Traveller, Bus & Cars',
  vehicleName: 'White Force Urbania Tempo Traveller',
  shortVehicleName: 'Force Urbania',

  hero: {
    headline: 'Every Journey Begins Together.',
    subheading:
      'From family holidays and group tours to pilgrimage journeys and customised travel packages, travel comfortably with Sampa Tours and Travels.',
    primaryCta: 'Explore Our Services',
    secondaryCta: 'Plan Your Trip',
    vehicleImageSrc: UPLOADED_URBANIA_PHOTOS.frontSide,
    vehicleCutoutSrc: '/assets/urbania-hero-cutout.png',
    vehicleImageAlt:
      'White Sampa Force Urbania Tempo Traveller front-side view',
  },

  marqueeItems: [
    'GROUP TOURS',
    'FAMILY TRIPS',
    'PILGRIMAGE TOURS',
    'CORPORATE TRAVEL',
    'WEEKEND GETAWAYS',
    'CUSTOMISED PACKAGES',
  ],

  about: {
    heading: 'More Than Just a Journey.',
    description:
      'At Sampa Tours and Travels, we bring people together through comfortable journeys and memorable travel experiences. From family outings and group tours to pilgrimage journeys and customised travel plans, we help make every trip special.',
    imageSrc: UPLOADED_URBANIA_PHOTOS.frontStreet,
    imageAlt:
      'White Sampa Force Urbania Tempo Traveller parked ahead of group travel',
  },

  contact: {
    phoneDisplay: '+91 9591308770',
    phoneHref: `tel:+${rawPhone.replace(/\D/g, '')}`,
    whatsappNumber: rawWhatsappDigits,
    whatsappDisplay,
    instagramUrl:
      (env.VITE_INSTAGRAM_URL as string | undefined) ||
      'https://www.instagram.com/tourtravelssampa/',
    instagramHandle: '@tourtravelssampa',
    googleReviewsUrl:
      (env.VITE_GOOGLE_REVIEWS_URL as string | undefined) ||
      'https://share.google/mCOHRpX8CqBQcSgvr',
    googleMapsUrl:
      (env.VITE_GOOGLE_MAPS_URL as string | undefined) ||
      'https://www.google.com/maps/place/Sampa+Tours+and+Travels/@13.57469,74.6978665,17z/',
    locationShort: 'Koteshwara, Kundapura, Karnataka.',
    addressLine1: 'Hitha Complex, NH 66, Gopadi',
    addressLine2: 'Koteshwara, Kundapura, Udupi, Karnataka – 576222',
    fullAddress:
      'Hitha Complex, NH 66, Gopadi, Koteshwara, Kundapura, Udupi, Karnataka – 576222',
  },

  developerCredit: {
    text: 'Designed & Developed by DG Web Studios',
    name: 'DG Web Studios',
    url: 'https://dgwebstudios.com',
  },

  navLinks: [
    { label: 'Home', href: '#home', sectionId: 'home' },
    { label: 'About', href: '#about', sectionId: 'about' },
    { label: 'Services', href: '#services', sectionId: 'services' },
    { label: 'Vehicles', href: '#vehicles', sectionId: 'vehicles' },
    { label: 'Gallery', href: '#gallery', sectionId: 'gallery' },
    { label: 'Contact', href: '#contact', sectionId: 'contact' },
  ] as NavItem[],

  /**
   * Unique white Force Urbania exterior photographs for the Gallery (no duplicate crops)
   */
  urbaniaPhotos: [
    {
      id: 'urbania-view-1',
      image: UPLOADED_URBANIA_PHOTOS.frontSide,
      imageAlt: 'White Sampa Force Urbania Tempo Traveller parked on street',
    },
    {
      id: 'urbania-view-2',
      image: UPLOADED_URBANIA_PHOTOS.frontTemple,
      imageAlt: 'White Sampa Force Urbania Tempo Traveller outside temple',
    },
    {
      id: 'urbania-view-3',
      image: UPLOADED_URBANIA_PHOTOS.rearSide,
      imageAlt: 'White Sampa Force Urbania Tempo Traveller with Sampa Travels branding',
    },
  ] as UrbaniaPhoto[],

  /**
   * 01-09 Travel services
   */
  services: [
    {
      id: 'group-tours',
      number: '01',
      title: 'Group Tours',
      description: 'Comfortable travel arrangements for groups.',
      tripTypeValue: 'Group Tours',
    },
    {
      id: 'family-trips',
      number: '02',
      title: 'Family Trips',
      description: 'Travel arrangements for family holidays and outings.',
      tripTypeValue: 'Family Trips',
    },
    {
      id: 'pilgrimage-tours',
      number: '03',
      title: 'Pilgrimage Tours',
      description: 'Trips to temples and religious destinations.',
      tripTypeValue: 'Pilgrimage Tours',
    },
    {
      id: 'corporate-travel',
      number: '04',
      title: 'Corporate Travel',
      description: 'Transport arrangements for company trips and group outings.',
      tripTypeValue: 'Corporate Travel',
    },
    {
      id: 'weekend-getaways',
      number: '05',
      title: 'Weekend Getaways',
      description: 'Travel for short holidays and weekend trips.',
      tripTypeValue: 'Weekend Getaways',
    },
    {
      id: 'customised-packages',
      number: '06',
      title: 'Customised Tour Packages',
      description: 'Travel plans based on customer requirements.',
      tripTypeValue: 'Customised Tour Packages',
    },
    {
      id: 'local-outstation',
      number: '07',
      title: 'Local and Outstation Travel',
      description: 'Travel for nearby destinations and longer journeys.',
      tripTypeValue: 'Local and Outstation Travel',
    },
    {
      id: 'airport-transfers',
      number: '08',
      title: 'Airport Transfers',
      description: 'Pickup and drop travel arrangements.',
      tripTypeValue: 'Airport Transfers',
    },
    {
      id: 'wedding-event-transport',
      number: '09',
      title: 'Wedding and Event Transport',
      description: 'Vehicle arrangements for events and group transportation.',
      tripTypeValue: 'Wedding and Event Transport',
    },
  ] as ServiceOffering[],

  /**
   * Vehicle options offered by Sampa Tours and Travels (no unconfirmed capacities or specs)
   */
  vehicleOptions: [
    {
      id: 'force-urbania',
      name: 'White Force Urbania Tempo Traveller',
      isHighlighted: true,
      subtitle:
        'Our primary highlight for group travel, family trips, pilgrimage journeys, and long-distance comfort.',
      image: UPLOADED_URBANIA_PHOTOS.rearSide,
      imageAlt:
        'White Sampa Force Urbania Tempo Traveller rear and side branding view',
      tripTypeValue: 'Force Urbania',
    },
    {
      id: 'tempo-traveller',
      name: 'Tempo Traveller',
      subtitle: 'Arranged for group travel, family tours, and outstation journeys.',
      tripTypeValue: 'Tempo Traveller',
    },
    {
      id: 'bus',
      name: 'Bus',
      subtitle: 'Coordinated for larger group travel, weddings, and institutional outings.',
      tripTypeValue: 'Bus',
    },
    {
      id: 'toyota-innova',
      name: 'Toyota Innova',
      subtitle: 'Available for family trips, corporate travel, and outstation journeys.',
      tripTypeValue: 'Toyota Innova',
    },
    {
      id: 'toyota-innova-crysta',
      name: 'Toyota Innova Crysta',
      subtitle: 'Arranged for family travel, executive trips, and airport transfers.',
      tripTypeValue: 'Toyota Innova Crysta',
    },
    {
      id: 'swift-dzire',
      name: 'Swift Dzire',
      subtitle: 'Suitable for local travel, airport transfers, and smaller trips.',
      tripTypeValue: 'Swift Dzire',
    },
  ] as VehicleOption[],

  whyChoosePoints: [
    {
      id: 'multiple-vehicles',
      title: 'Multiple Vehicle Options',
      description:
        'From our white Force Urbania Tempo Traveller to Tempo Travellers, Buses, and family cars.',
    },
    {
      id: 'group-arrangements',
      title: 'Group Travel Arrangements',
      description:
        'Well-coordinated transport planned around keeping families and travel groups together.',
    },
    {
      id: 'customised-planning',
      title: 'Customised Travel Planning',
      description:
        'Flexible itineraries tailored to your group’s destinations, schedule, and travel requirements.',
    },
    {
      id: 'families-and-groups',
      title: 'Journeys for Families and Groups',
      description:
        'Dependable arrangements for family vacations, temple tours, corporate trips, and celebrations.',
    },
  ] as const,

  /**
   * Exact customer reviews supplied from Google Reviews
   */
  googleReviews: [
    {
      id: 'review-rachithapriya',
      reviewerName: 'Rachithapriya_n poojary',
      rating: 5,
      dateLabel: '2 months ago',
      reviewText:
        'Excellent service and a very comfortable travel experience. The staff were friendly, professional, and helpful throughout the journey. The vehicle was clean and well-maintained, and everything was well organised. Really happy with the service.',
    },
    {
      id: 'review-betty',
      reviewerName: 'Betty Kanyiri Chesi',
      rating: 5,
      dateLabel: '1 month ago',
      reviewText:
        'The driver is cool, good, knowledgeable, professional. The vehicle was very clean and comfortable.',
    },
    {
      id: 'review-robs',
      reviewerName: 'Robs Dsouza',
      rating: 5,
      dateLabel: '3 months ago',
      reviewText:
        'Excellent service and a very comfortable journey. The vehicle was clean, well-maintained, and spacious. The driver was friendly, polite, and drove safely throughout the trip. The service was punctual and reliable. Overall, we had a wonderful travel experience. Highly recommended for anyone looking for a safe and comfortable journey.',
    },
    {
      id: 'review-pragathi',
      reviewerName: 'Pragathi Kotian',
      rating: 5,
      dateLabel: '2 months ago',
      reviewText:
        'I had a comfortable and well organised journey with Sampa Tours and Travels. The vehicle was very clean and driver was polite and professional. Overall service was very good.',
    },
    {
      id: 'review-akshata',
      reviewerName: 'Akshata Karkera',
      rating: 5,
      dateLabel: '4 months ago',
      reviewText:
        'Wonderful experience. Had an amazing trip. The vehicle was clean and very comfortable. The rider knew the route well and it was a safe journey. I highly recommend opting for Sampa Tours and Travels for a stress free and smooth journey.',
    },
  ] as GoogleReviewItem[],
} as const;

export interface TripEnquiryData {
  name: string;
  mobileNumber: string;
  pickupLocation: string;
  destination: string;
  travelDate: string;
  passengers: string;
  travelRequirements: string;
}

export function buildWhatsAppUrl(message: string): string {
  const digits = BUSINESS_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function formatQuickEnquiryMessage(topic?: string): string {
  if (topic) {
    return [
      `Hello ${BUSINESS_CONFIG.name},`,
      '',
      `I would like to enquire about ${topic}. Please share availability and travel details.`,
    ].join('\n');
  }

  return [
    `Hello ${BUSINESS_CONFIG.name},`,
    '',
    `I would like to enquire about travel and vehicle availability with ${BUSINESS_CONFIG.name}. Please share details.`,
  ].join('\n');
}

export function formatTripEnquiryMessage(data: TripEnquiryData): string {
  const formattedDate = data.travelDate
    ? new Date(`${data.travelDate}T00:00:00`).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : data.travelDate;

  const lines = [
    `*Trip Enquiry – ${BUSINESS_CONFIG.name}*`,
    `Tagline: ${BUSINESS_CONFIG.tagline}`,
    '',
    `Name: ${data.name.trim()}`,
    `Mobile Number: ${data.mobileNumber.trim()}`,
    `Pickup Location: ${data.pickupLocation.trim()}`,
    `Destination: ${data.destination.trim()}`,
    `Travel Date: ${formattedDate}`,
    `Number of Passengers: ${data.passengers}`,
  ];

  if (data.travelRequirements.trim()) {
    lines.push(`Travel Requirements: ${data.travelRequirements.trim()}`);
  }

  lines.push('', 'Please let us know availability and next steps. Thank you.');
  return lines.join('\n');
}
