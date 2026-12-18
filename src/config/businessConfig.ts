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
  caption: string;
  category: 'exterior' | 'interior';
  orientation?: 'portrait' | 'landscape';
  width: number;
  height: number;
}

export interface ServiceOffering {
  id: string;
  number: string;
  title: string;
  description: string;
  popularRoutes?: string;
  tripTypeValue: string;
}

export interface VehicleOption {
  id: string;
  name: string;
  isHighlighted?: boolean;
  subtitle: string;
  suitability: string;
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
  (env.VITE_BUSINESS_PHONE as string | undefined) || '+91 6364674535';
const rawWhatsappDigits =
  ((env.VITE_WHATSAPP_NUMBER as string | undefined) || '919591308770').replace(
    /\D/g,
    ''
  );
const whatsappDisplay =
  (env.VITE_WHATSAPP_DISPLAY as string | undefined) || '+91 9591308770';

/** Actual uploaded Sampa Force Urbania photographs (optimised WebP) */
export const UPLOADED_URBANIA_PHOTOS = {
  frontSide: '/images/urbania/force-urbania-kundapura-street-front.webp',
  rearSide: '/images/urbania/force-urbania-sampa-travels-rear-side.webp',
  frontTemple: '/images/urbania/force-urbania-temple-pilgrimage-udupi.webp',
  frontStreet: '/images/urbania/force-urbania-group-tour-kundapura.webp',
  cabinSeats: '/images/urbania/force-urbania-cream-leatherette-seats.webp',
  cabinAisle: '/images/urbania/force-urbania-spacious-cabin-aisle.webp',
  frontThreeQuarterLeft:
    '/images/urbania/force-urbania-front-three-quarter-left.webp',
  sideProfileBranding:
    '/images/urbania/force-urbania-sampa-travels-side-profile.webp',
  frontThreeQuarterRight:
    '/images/urbania/force-urbania-front-three-quarter-right.webp',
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
      'Trusted travel agency in Kundapura and Udupi for family holidays, group tours, pilgrimage journeys, and customised travel packages with our white Force Urbania and Tempo Travellers.',
    primaryCta: 'Explore Our Services',
    secondaryCta: 'Plan Your Trip',
    vehicleImageSrc: '/images/urbania/sampa-white-force-urbania-western-ghats.webp',
    vehicleCutoutSrc: '/assets/urbania-hero-cutout.png',
    vehicleImageAlt:
      'White Force Urbania Tempo Traveller by Sampa Tours and Travels driving through scenic Western Ghats mountains',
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
      'Based in Koteshwara, Kundapura, Sampa Tours and Travels is a dedicated travel agency in Kundapura bringing families and groups together across Udupi, Karnataka, and outstation routes. From group travel services in Kundapura and pilgrimage tours from Udupi to family holidays, we help make every journey comfortable.',
    imageSrc: UPLOADED_URBANIA_PHOTOS.frontStreet,
    imageAlt:
      'White Force Urbania Tempo Traveller from Sampa Tours and Travels parked in Koteshwara, Kundapura for group travel',
  },

  contact: {
    phoneDisplay: '+91 6364674535',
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
   * Genuine white Force Urbania exterior & cabin interior photographs for the Gallery
   */
  urbaniaPhotos: [
    {
      id: 'urbania-cabin-seats',
      image: UPLOADED_URBANIA_PHOTOS.cabinSeats,
      imageAlt:
        'Cream perforated leatherette seats with embroidered SAMPA headrests and 3-point seatbelts inside the Force Urbania cabin',
      caption: 'Cream Leatherette Seating & SAMPA Headrests',
      category: 'interior',
      orientation: 'portrait',
      width: 900,
      height: 1600,
    },
    {
      id: 'urbania-side-profile',
      image: UPLOADED_URBANIA_PHOTOS.sideProfileBranding,
      imageAlt:
        'Full side profile of the white Force Urbania displaying SAMPA TRAVELS lettering and wide passenger windows',
      caption: 'Full Side Profile with SAMPA TRAVELS Branding',
      category: 'exterior',
      orientation: 'landscape',
      width: 1600,
      height: 900,
    },
    {
      id: 'urbania-cabin-aisle',
      image: UPLOADED_URBANIA_PHOTOS.cabinAisle,
      imageAlt:
        'Wide interior walkway of the Sampa Force Urbania showing dual overhead AC ducts, curtains, and passenger seating',
      caption: 'Spacious Cabin Aisle, Dual AC & Curtains',
      category: 'interior',
      orientation: 'portrait',
      width: 900,
      height: 1600,
    },
    {
      id: 'urbania-front-three-quarter-left',
      image: UPLOADED_URBANIA_PHOTOS.frontThreeQuarterLeft,
      imageAlt:
        'Front-three-quarter exterior view of the white Force Urbania with SAMPA windshield banner',
      caption: 'Front-Three-Quarter Stance with SAMPA Banner',
      category: 'exterior',
      orientation: 'portrait',
      width: 900,
      height: 1600,
    },
    {
      id: 'urbania-front-three-quarter-right',
      image: UPLOADED_URBANIA_PHOTOS.frontThreeQuarterRight,
      imageAlt:
        'Right-side front three-quarter view of the white Force Urbania parked ahead of outstation travel',
      caption: 'Right-Side Exterior View Ready for Outstation Trips',
      category: 'exterior',
      orientation: 'portrait',
      width: 900,
      height: 1600,
    },
    {
      id: 'urbania-view-1',
      image: UPLOADED_URBANIA_PHOTOS.frontSide,
      imageAlt:
        'White Force Urbania Tempo Traveller ready for group pickup in Kundapura',
      caption: 'Prepared for Group Pickup in Kundapura',
      category: 'exterior',
      orientation: 'portrait',
      width: 900,
      height: 1200,
    },
    {
      id: 'urbania-view-2',
      image: UPLOADED_URBANIA_PHOTOS.frontTemple,
      imageAlt:
        'White Sampa Force Urbania parked outside a temple during a Karnataka pilgrimage trip',
      caption: 'Temple & Pilgrimage Tour Arrival',
      category: 'exterior',
      orientation: 'portrait',
      width: 900,
      height: 1200,
    },
    {
      id: 'urbania-view-3',
      image: UPLOADED_URBANIA_PHOTOS.rearSide,
      imageAlt:
        'Rear and side angle of the white Force Urbania featuring Sampa Travels branding',
      caption: 'Rear & Side Profile on Coastal Route',
      category: 'exterior',
      orientation: 'portrait',
      width: 900,
      height: 1200,
    },
  ] as UrbaniaPhoto[],

  urbaniaHighlights: [
    'Cream perforated leatherette seats with SAMPA headrests',
    'Individual 3-point seatbelts & foldable armrests',
    'Dual overhead AC ducts & ambient cabin lighting',
    'Wide central aisle with full privacy curtains',
  ] as const,

  /**
   * 01-09 Travel services
   */
  services: [
    {
      id: 'group-tours',
      number: '01',
      title: 'Group Tours',
      description:
        'Comfortable group travel services in Kundapura and across Udupi district.',
      popularRoutes:
        'Popular circuits: Chikmagalur · Coorg · Goa · Wayanad · Mysuru',
      tripTypeValue: 'Group Tours',
    },
    {
      id: 'family-trips',
      number: '02',
      title: 'Family Trips',
      description:
        'Tailored family tour packages from Kundapura for holidays and weekend outings.',
      popularRoutes:
        'Popular destinations: Gokarna · Murudeshwar · Jog Falls · Ooty',
      tripTypeValue: 'Family Trips',
    },
    {
      id: 'pilgrimage-tours',
      number: '03',
      title: 'Pilgrimage Tours',
      description:
        'Organised pilgrimage tours from Udupi and Kundapura to temples and sacred destinations.',
      popularRoutes:
        'Popular circuits: Kollur Mookambika · Udupi · Dharmasthala · Kukke Subramanya · Sringeri',
      tripTypeValue: 'Pilgrimage Tours',
    },
    {
      id: 'corporate-travel',
      number: '04',
      title: 'Corporate Travel',
      description:
        'Reliable transport arrangements for company trips, conferences, and group outings.',
      popularRoutes:
        'Team offsites, conferences & intercity executive transfers',
      tripTypeValue: 'Corporate Travel',
    },
    {
      id: 'weekend-getaways',
      number: '05',
      title: 'Weekend Getaways',
      description: 'Comfortable travel for short holidays and coastal weekend trips.',
      popularRoutes:
        'Popular escapes: Agumbe · Sakleshpur · Madikeri · South Goa',
      tripTypeValue: 'Weekend Getaways',
    },
    {
      id: 'customised-packages',
      number: '06',
      title: 'Customised Tour Packages',
      description:
        'Customised tour itineraries planned around your group size and travel schedule.',
      popularRoutes:
        'Multi-day coastal Karnataka, Malnad & South India itineraries',
      tripTypeValue: 'Customised Tour Packages',
    },
    {
      id: 'local-outstation',
      number: '07',
      title: 'Local and Outstation Travel',
      description:
        'Dependable local and outstation taxi service in Kundapura for nearby and longer journeys.',
      popularRoutes:
        'Kundapura & Udupi local trips to Bengaluru, Mysuru, Kerala & Maharashtra',
      tripTypeValue: 'Local and Outstation Travel',
    },
    {
      id: 'airport-transfers',
      number: '08',
      title: 'Airport Transfers',
      description: 'Punctual airport pickup and drop travel arrangements.',
      popularRoutes:
        'Mangalore (IXE) · Goa (GOI / GOX) · Bengaluru (BLR) transfers',
      tripTypeValue: 'Airport Transfers',
    },
    {
      id: 'wedding-event-transport',
      number: '09',
      title: 'Wedding and Event Transport',
      description:
        'Tourist vehicle rental in Udupi and Kundapura for weddings, functions, and group transportation.',
      popularRoutes:
        'Guest shuttles, Baraat convoys & family function transport across Udupi & Dakshina Kannada',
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
        'Preferred choice for Urbania rental in Kundapura and Udupi for group travel, family trips, pilgrimage journeys, and long-distance comfort.',
      suitability: 'Group Tours · Family Trips · Pilgrimage Journeys',
      image: UPLOADED_URBANIA_PHOTOS.rearSide,
      imageAlt:
        'White Force Urbania Tempo Traveller by Sampa Tours and Travels in Kundapura',
      tripTypeValue: 'Force Urbania',
    },
    {
      id: 'tempo-traveller',
      name: 'Tempo Traveller',
      subtitle:
        'Tempo Traveller rental in Udupi and Kundapura for group travel, family tours, and outstation journeys.',
      suitability: 'Group Outings · Outstation Tours',
      tripTypeValue: 'Tempo Traveller',
    },
    {
      id: 'bus',
      name: 'Bus',
      subtitle:
        'Coordinated tourist vehicle rental in Udupi for larger groups, weddings, and institutional outings.',
      suitability: 'Large Groups · Weddings · Colleges',
      tripTypeValue: 'Bus',
    },
    {
      id: 'toyota-innova',
      name: 'Toyota Innova',
      subtitle:
        'Available for family trips, corporate travel, and outstation taxi service in Kundapura.',
      suitability: 'Family Holidays · Outstation Comfort',
      tripTypeValue: 'Toyota Innova',
    },
    {
      id: 'toyota-innova-crysta',
      name: 'Toyota Innova Crysta',
      subtitle:
        'Arranged for comfortable family travel, executive trips, and airport transfers across Udupi district.',
      suitability: 'Executive Travel · Airport Transfers',
      tripTypeValue: 'Toyota Innova Crysta',
    },
    {
      id: 'swift-dzire',
      name: 'Swift Dzire',
      subtitle:
        'Suitable for local travel, airport transfers, and smaller outstation trips from Kundapura.',
      suitability: 'Local Trips · Solo & Couple Transfers',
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
