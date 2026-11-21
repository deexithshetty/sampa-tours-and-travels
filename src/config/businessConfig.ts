/**
 * Central Business Configuration for Sampa Tours and Travels
 * ----------------------------------------------------------
 * Update business contact details, WhatsApp number, services,
 * vehicles, destinations, and About copy here. Changes made in
 * this file automatically update across the entire website.
 */

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  bookingNote: string;
}

export interface VehicleCategory {
  id: string;
  name: string;
  summary: string;
  /** Editable placeholder: replace with actual vehicle models once confirmed by the owner */
  modelsPlaceholder: string;
  /** Editable placeholder: replace with confirmed seating capacities once ready */
  capacityPlaceholder: string;
  /** Editable placeholder: replace with confirmed pricing or tariff notes once ready */
  pricingPlaceholder: string;
  image: string;
  imageAlt: string;
}

export interface DestinationItem {
  id: string;
  name: string;
  region: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const BUSINESS_CONFIG = {
  name: 'Sampa Tours and Travels',
  heroHeading: 'Your Journey, Our Responsibility.',
  heroSubheading:
    'Reliable taxi services for local travel, outstation trips and memorable journeys.',
  regionLabel: 'Kundapura · Udupi · Coastal Karnataka',

  /**
   * Business contact details.
   * `whatsappNumber` must be digits only with country code (e.g., 919632494070).
   */
  contact: {
    phoneDisplay: '+91 96324 94070',
    phoneHref: 'tel:+919632494070',
    whatsappNumber: '919632494070',
    isPlaceholderNumber: false,
    email: 'enquiry@sampatours.example',
    serviceHours: 'Open for bookings — confirm operating hours with owner',
    addressLine1: 'Hitha Complex, NH 66, Gopadi',
    addressLine2: 'Koteshwara, Kundapura, Udupi, Karnataka – 576222',
    fullAddress:
      'Hitha Complex, NH 66, Gopadi, Koteshwara, Kundapura, Udupi, Karnataka – 576222',
    googleMapsUrl:
      'https://www.google.com/maps/place/Sampa+Tours+and+Travels/@13.57469,74.6978665,17z/',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=13.57469,74.6978665+(Sampa+Tours+and+Travels)&t=&z=17&ie=UTF8&iwloc=B&output=embed',
    coordinates: {
      lat: 13.57469,
      lng: 74.6978665,
    },
  },

  heroImage: {
    src: '/src/assets/images/hero_scenic_taxi_1795257318939.jpg',
    alt: 'White passenger taxi travelling along a scenic palm-lined coastal Karnataka highway at golden hour',
  },

  /**
   * Editable Services List
   * Add, edit, or reorder services here.
   */
  services: [
    {
      id: 'local-taxi',
      number: '01',
      title: 'Local Taxi Services',
      description:
        'Convenient point-to-point pickups, town errands, hospital visits, and daily travel across Kundapura, Koteshwara, Udupi, and nearby areas.',
      image: '/src/assets/images/service_local_taxi_1795257320394.jpg',
      imageAlt: 'Clean white sedan taxi travelling through a sunlit coastal town street',
      bookingNote: 'Enquiry for Local Taxi Service',
    },
    {
      id: 'outstation-taxi',
      number: '02',
      title: 'Outstation Taxi Services',
      description:
        'Comfortable one-way drops and round-trip highway journeys connecting coastal Karnataka with destinations across the state and neighbouring regions.',
      image: '/src/assets/images/service_outstation_trip_1795257319699.jpg',
      imageAlt: 'Passenger car travelling along a scenic green coastal highway at golden hour',
      bookingNote: 'Enquiry for Outstation Taxi Service',
    },
    {
      id: 'airport-transfers',
      number: '03',
      title: 'Airport Transfers',
      description:
        'Planned pickups and timely drop-offs for Mangalore International Airport and regional railway stations so your schedule stays stress-free.',
      image: '/src/assets/images/service_airport_transfer_1795257319775.jpg',
      imageAlt: 'White sedan waiting neatly at an airport arrivals pickup curbside',
      bookingNote: 'Enquiry for Airport Transfer',
    },
    {
      id: 'family-trips',
      number: '04',
      title: 'Family Trips',
      description:
        'Relaxed, private vehicle bookings suited for family visits, temple pilgrimages, functions, and weekend getaways at your own pace.',
      image: '/src/assets/images/service_family_trip_1795257320054.jpg',
      imageAlt: 'Family enjoying a coastal sunset viewpoint beside a parked white SUV',
      bookingNote: 'Enquiry for Family Trip',
    },
    {
      id: 'tourist-sightseeing',
      number: '05',
      title: 'Tourist Sightseeing',
      description:
        'Flexible coastal and Western Ghats sightseeing itineraries covering beaches, heritage temples, viewpoints, and local landmarks.',
      image: '/src/assets/images/service_sightseeing_1795257319195.jpg',
      imageAlt: 'Coastal Karnataka backwaters and historic riverside stone architecture',
      bookingNote: 'Enquiry for Tourist Sightseeing',
    },
    {
      id: 'group-travel',
      number: '06',
      title: 'Group Travel and Van Rentals',
      description:
        'Spacious van and traveller rentals for group pilgrimages, wedding guests, corporate outings, and extended family tours.',
      image: '/src/assets/images/service_group_travel_1795257319445.jpg',
      imageAlt: 'White tourist van travelling along a palm-lined coastal highway',
      bookingNote: 'Enquiry for Group Travel / Van Rental',
    },
  ] as ServiceItem[],

  /**
   * Editable Vehicle Showcase
   * Placeholders are intentionally kept editable until the owner provides exact
   * models, seating capacities, and fare details.
   */
  vehicles: [
    {
      id: 'sedan',
      name: 'Sedan',
      summary:
        'Well-suited for solo travellers, couples, airport transfers, and comfortable point-to-point city or highway rides.',
      modelsPlaceholder: 'Available models confirmed on enquiry',
      capacityPlaceholder: 'Seating capacity editable by owner',
      pricingPlaceholder: 'Fare details shared based on route',
      image: '/src/assets/images/vehicle_sedan_1795257318979.jpg',
      imageAlt: 'Sample pearl-white sedan parked neatly on a coastal promenade',
    },
    {
      id: 'suv',
      name: 'SUV',
      summary:
        'Extra cabin space and luggage room for family road trips, temple circuits, and multi-day outstation travel.',
      modelsPlaceholder: 'Available models confirmed on enquiry',
      capacityPlaceholder: 'Seating capacity editable by owner',
      pricingPlaceholder: 'Fare details shared based on route',
      image: '/src/assets/images/vehicle_suv_1795257319332.jpg',
      imageAlt: 'Sample spacious white SUV parked at a scenic coastal overlook',
    },
    {
      id: 'tempo-traveller',
      name: 'Tempo Traveller',
      summary:
        'Designed for larger groups travelling together for pilgrimages, weddings, coastal sightseeing, and outstation tours.',
      modelsPlaceholder: 'Available configurations confirmed on enquiry',
      capacityPlaceholder: 'Group seating capacity editable by owner',
      pricingPlaceholder: 'Fare details shared based on itinerary',
      image: '/src/assets/images/vehicle_tempo_traveller_1795257319574.jpg',
      imageAlt: 'Sample white high-roof tourist Tempo Traveller parked on a palm-lined driveway',
    },
    {
      id: 'other-vehicles',
      name: 'Other Available Vehicles',
      summary:
        'Additional passenger vehicles arranged according to your travel distance, luggage needs, and group size.',
      modelsPlaceholder: 'Custom options available upon request',
      capacityPlaceholder: 'Matched to passenger count on enquiry',
      pricingPlaceholder: 'Custom quote provided via WhatsApp',
      image: '/src/assets/images/vehicle_other_options_1795257319808.jpg',
      imageAlt: 'Sample compact car and multi-purpose passenger vehicle on a sunlit driveway',
    },
  ] as VehicleCategory[],

  /**
   * Popular Coastal Karnataka Destinations
   */
  destinations: [
    {
      id: 'udupi',
      name: 'Udupi',
      region: 'Udupi District',
      description:
        'Renowned for Sri Krishna Matha, Malpe Beach, St. Mary’s Island, and peaceful coastal culture.',
      image: '/src/assets/images/dest_udupi_1795257319276.jpg',
      imageAlt: 'Malpe Beach and St. Marys Island shoreline in Udupi at golden hour',
    },
    {
      id: 'kundapura',
      name: 'Kundapura',
      region: 'Udupi District',
      description:
        'Home to Kodi Beach, tranquil river backwaters, and a convenient coastal gateway along NH 66.',
      image: '/src/assets/images/dest_kundapura_1795257318625.jpg',
      imageAlt: 'Kundapura backwaters and Kodi Beach meeting the Arabian Sea at sunset',
    },
    {
      id: 'kollur',
      name: 'Kollur',
      region: 'Western Ghats Foothills',
      description:
        'A revered pilgrimage destination set amid the misty hills near Sri Mookambika Temple and Kodachadri.',
      image: '/src/assets/images/dest_kollur_1795257318880.jpg',
      imageAlt: 'Misty green Western Ghats valley surrounding Kollur in morning sunlight',
    },
    {
      id: 'murudeshwar',
      name: 'Murudeshwar',
      region: 'Uttara Kannada Coast',
      description:
        'Scenic coastal headland famed for its temple tower overlooking the Arabian Sea and sunlit beaches.',
      image: '/src/assets/images/dest_murudeshwar_1795257319018.jpg',
      imageAlt: 'Murudeshwar temple headland and curved golden sandy beach along the Arabian Sea',
    },
    {
      id: 'mangalore',
      name: 'Mangalore',
      region: 'Dakshina Kannada',
      description:
        'Major coastal port city, airport hub, beaches, temples, and business destination along the coast.',
      image: '/src/assets/images/dest_mangalore_1795257318998.jpg',
      imageAlt: 'Mangalore coastline and palm-lined beach glowing at sunset',
    },
    {
      id: 'dharmasthala',
      name: 'Dharmasthala',
      region: 'Dakshina Kannada',
      description:
        'Peaceful pilgrimage town nestled beside the lush green valley of the Netravati River.',
      image: '/src/assets/images/dest_dharmasthala_1795257319016.jpg',
      imageAlt: 'Lush forested valley and calm Netravati riverbank near Dharmasthala',
    },
  ] as DestinationItem[],

  /**
   * About Us — Short, honest introduction without invented history or metrics.
   */
  about: {
    heading: 'Dependable Travel Support Across Coastal Karnataka',
    paragraphs: [
      'Sampa Tours and Travels is based along NH 66 in Koteshwara, Kundapura, serving travellers across Udupi, Kundapura, and the wider coastal Karnataka region. We arrange private taxis and group travel vehicles for local errands, airport transfers, family visits, pilgrimage circuits, and outstation journeys.',
      'Our focus is straightforward: clear communication from your first enquiry, clean and comfortable travel arrangements, and punctual pickup coordination so you can focus on your destination with peace of mind.',
    ],
    commitments: [
      {
        title: 'Direct WhatsApp Coordination',
        description:
          'Share your pickup, destination, and timing directly with us for straightforward trip confirmation without complicated booking portals.',
      },
      {
        title: 'Local Route Familiarity',
        description:
          'Well-acquainted with coastal Karnataka highways, temple towns, beaches, railway stations, and Mangalore airport routes.',
      },
      {
        title: 'Flexible Trip Planning',
        description:
          'Whether you need a short local drop, a full-day sightseeing plan, or a multi-day family tour, trips are arranged around your schedule.',
      },
    ],
  },

  navLinks: [
    { label: 'Services', href: '#services' },
    { label: 'Vehicles', href: '#vehicles' },
    { label: 'Destinations', href: '#destinations' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
} as const;

export interface BookingFormData {
  customerName: string;
  mobileNumber: string;
  pickupLocation: string;
  dropLocation: string;
  travelDate: string;
  pickupTime: string;
  passengers: string;
  vehiclePreference: string;
  additionalRequirements: string;
}

export interface ContactEnquiryData {
  name: string;
  phone: string;
  email: string;
  message: string;
}

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = BUSINESS_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function formatQuickWhatsAppMessage(): string {
  return [
    `Hello ${BUSINESS_CONFIG.name},`,
    '',
    'I would like to enquire about booking a taxi. Please share availability and details.',
  ].join('\n');
}

export function formatBookingWhatsAppMessage(data: BookingFormData): string {
  const formattedDate = data.travelDate
    ? new Date(`${data.travelDate}T00:00:00`).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : data.travelDate;

  const lines = [
    `*Taxi Booking Enquiry – ${BUSINESS_CONFIG.name}*`,
    '',
    `Customer Name: ${data.customerName.trim()}`,
    `Mobile Number: ${data.mobileNumber.trim()}`,
    `Pickup Location: ${data.pickupLocation.trim()}`,
    `Drop Location: ${data.dropLocation.trim()}`,
    `Travel Date: ${formattedDate}`,
    `Pickup Time: ${data.pickupTime}`,
    `Number of Passengers: ${data.passengers}`,
    `Vehicle Preference: ${data.vehiclePreference}`,
  ];

  if (data.additionalRequirements.trim()) {
    lines.push(`Additional Requirements: ${data.additionalRequirements.trim()}`);
  }

  lines.push('', 'Please confirm availability and trip details. Thank you.');
  return lines.join('\n');
}

export function formatContactWhatsAppMessage(data: ContactEnquiryData): string {
  const lines = [
    `*General Enquiry – ${BUSINESS_CONFIG.name}*`,
    '',
    `Name: ${data.name.trim()}`,
    `Phone: ${data.phone.trim()}`,
  ];

  if (data.email.trim()) {
    lines.push(`Email: ${data.email.trim()}`);
  }

  lines.push(`Message: ${data.message.trim()}`);
  return lines.join('\n');
}
