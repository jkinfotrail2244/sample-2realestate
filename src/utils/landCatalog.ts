export type LandCategory =
  | 'Residential'
  | 'Commercial'
  | 'Investment'
  | 'Agricultural'
  | 'Coastal';

export type AvailabilityStatus = 'Available' | 'Limited Parcels' | 'Reserved Allocation';

export interface LandParcel {
  id: string;
  name: string;
  location: string;
  region: string;
  category: LandCategory;
  extentLabel: string;
  extentPerches: number;
  extentAcres: number;
  pricePerPerchUsd: number;
  totalPriceUsd: number;
  priceLabel: string;
  status: AvailabilityStatus;
  featured: boolean;
  image: string;
  summary: string;
  highlights: string[];
  deedType: string;
  roadFrontage: string;
  utilities: string;
  coordinatesLabel: string;
}

export interface ShowcaseCategory {
  id: string;
  category: LandCategory;
  title: string;
  subtitle: string;
  parcelCount: number;
  image: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  role: string;
  category: string;
  rating: number;
  quote: string;
  location: string;
}

export interface InquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  landType: string;
  preferredLocation: string;
  budgetRange: string;
  message: string;
  mode: 'inquiry' | 'visit';
  preferredDate?: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryFormData, string>>;
}

export interface SubmittedInquiry extends InquiryFormData {
  referenceId: string;
  submittedAt: string;
}

export const HERO_AERIAL_IMAGE = '/src/assets/images/hero_aerial_land_1796987306713.jpg';
export const RESIDENTIAL_LAND_IMAGE = '/src/assets/images/residential_land_plot_1796987306611.jpg';
export const COMMERCIAL_LAND_IMAGE = '/src/assets/images/commercial_land_corridor_1796987307375.jpg';
export const INVESTMENT_LAND_IMAGE = '/src/assets/images/investment_highland_acreage_1796987307388.jpg';
export const AGRICULTURAL_LAND_IMAGE = '/src/assets/images/agricultural_estate_land_1796987308496.jpg';
export const COASTAL_LAND_IMAGE = '/src/assets/images/coastal_scenic_land_1796987308799.jpg';

export const COMPANY_STATS = [
  { id: 'experience', label: 'Years of Experience', value: 18, suffix: '+' },
  { id: 'sold', label: 'Lands Successfully Sold', value: 420, suffix: '+' },
  { id: 'locations', label: 'Prime Locations', value: 24, suffix: '' },
] as const;

export const COMPANY_CONTACT = {
  officeName: 'LUXONN Land Advisory',
  address: '42 Horizon Ridge Boulevard, Ward Place District, Colombo 07',
  phone: '+94 11 268 4900',
  email: 'advisory@luxonn.estate',
  hours: 'Mon – Sat · 8:30 AM – 6:30 PM',
};

export const LAND_PARCELS: LandParcel[] = [
  {
    id: 'kensington-ridge-residential',
    name: 'Kensington Ridge Terraces',
    location: 'Horton Crest, Colombo 07 Corridor',
    region: 'Western Highlands',
    category: 'Residential',
    extentLabel: '28 Perches · 0.175 Acres',
    extentPerches: 28,
    extentAcres: 0.175,
    pricePerPerchUsd: 18500,
    totalPriceUsd: 518000,
    priceLabel: '$18,500 / Perch',
    status: 'Available',
    featured: true,
    image: RESIDENTIAL_LAND_IMAGE,
    summary:
      'Elevated, level residential plots bordered by mature canopy trees, paved 30-foot internal avenues, and clear single-owner freehold title ready for custom architectural construction.',
    highlights: [
      '30 ft asphalt access road with concealed drainage',
      'Three-phase grid power and municipal water ready at boundary',
      'Surveyed stone boundary monuments with 30-year title audit',
    ],
    deedType: 'First-Class Freehold Title (Bim Saviya Verified)',
    roadFrontage: '68 ft Frontage · 30 ft Paved Avenue',
    utilities: 'Three-Phase Power, Fiber Ducting & Municipal Water',
    coordinatesLabel: '6.9124° N, 79.8648° E',
  },
  {
    id: 'meridian-boulevard-commercial',
    name: 'Meridian Boulevard Frontage',
    location: 'Port Gateway Arterial, Colombo North',
    region: 'Metro Commercial Belt',
    category: 'Commercial',
    extentLabel: '85 Perches · 0.53 Acres',
    extentPerches: 85,
    extentAcres: 0.531,
    pricePerPerchUsd: 26000,
    totalPriceUsd: 2210000,
    priceLabel: '$2,210,000 Total',
    status: 'Available',
    featured: true,
    image: COMMERCIAL_LAND_IMAGE,
    summary:
      'High-visibility corner commercial land parcel fronting a four-lane arterial boulevard with dual entry curb cuts, ideal for corporate headquarters, flagship retail, or mixed-use development.',
    highlights: [
      'Direct 140 ft frontage along 4-lane express corridor',
      'Approved commercial zoning with high floor-area allowance',
      'Compact soil profile suited for multi-level basement excavation',
    ],
    deedType: 'Unencumbered Commercial Freehold Deed',
    roadFrontage: '140 ft Primary Boulevard · 75 ft Side Access',
    utilities: 'High-Tension Industrial Substation & Trunk Sewer Nearby',
    coordinatesLabel: '6.9497° N, 79.8542° E',
  },
  {
    id: 'aurelia-valley-investment',
    name: 'Aurelia Ridge Reserve',
    location: 'Victoria Basin Overlook, Central Highlands',
    region: 'Central Highland Corridor',
    category: 'Investment',
    extentLabel: '4.5 Acres · 720 Perches',
    extentPerches: 720,
    extentAcres: 4.5,
    pricePerPerchUsd: 2450,
    totalPriceUsd: 1764000,
    priceLabel: '$1,764,000 Total',
    status: 'Limited Parcels',
    featured: true,
    image: INVESTMENT_LAND_IMAGE,
    summary:
      'Commanding ridge acreage overlooking tranquil valley waters along an expanding tourism and wellness corridor, offering substantial land-banking appreciation and sub-division flexibility.',
    highlights: [
      'Unobstructed 270-degree lake and mountain ridge vistas',
      'Paved ridge access road directly bordering eastern boundary',
      'Approved master boundary survey permitting 4-parcel split',
    ],
    deedType: 'Clear Consolidated Estate Freehold',
    roadFrontage: '310 ft Ridge Highway Frontage',
    utilities: 'Ridge Power Line & Gravity Spring Water Rights',
    coordinatesLabel: '7.2411° N, 80.7856° E',
  },
  {
    id: 'solaris-coastal-headland',
    name: 'Solaris Headland Sanctuary',
    location: 'Thalpe Cliffline, Southern Coast',
    region: 'Southern Maritime Belt',
    category: 'Coastal',
    extentLabel: '1.8 Acres · 288 Perches',
    extentPerches: 288,
    extentAcres: 1.8,
    pricePerPerchUsd: 9200,
    totalPriceUsd: 2649600,
    priceLabel: '$9,200 / Perch',
    status: 'Reserved Allocation',
    featured: false,
    image: COASTAL_LAND_IMAGE,
    summary:
      'Elevated coastal headland land positioned cleanly above the shoreline setback zone, combining uninterrupted Indian Ocean panoramas with direct private coastal lane access.',
    highlights: [
      'Natural granite bluff elevation 28m above mean sea level',
      'Coast Conservation setback clearance documented',
      '15 minutes from Southern Expressway interchange',
    ],
    deedType: 'Verified Coastal Freehold Title',
    roadFrontage: '190 ft Private Coastal Access Lane',
    utilities: 'Grid Electricity & Municipal Water Line at Gate',
    coordinatesLabel: '5.9982° N, 80.2819° E',
  },
  {
    id: 'verdant-vale-agricultural',
    name: 'Verdant Vale Estate Acreage',
    location: 'Knuckles Foothills, Matale Basin',
    region: 'Northern Highland Basin',
    category: 'Agricultural',
    extentLabel: '12.0 Acres · 1,920 Perches',
    extentPerches: 1920,
    extentAcres: 12.0,
    pricePerPerchUsd: 680,
    totalPriceUsd: 1305600,
    priceLabel: '$108,800 / Acre',
    status: 'Available',
    featured: false,
    image: AGRICULTURAL_LAND_IMAGE,
    summary:
      'Fertile contoured valley estate featuring natural spring irrigation, stone-reinforced access tracks, and rich loamy soil suited for high-value agro-forestry or boutique eco-estates.',
    highlights: [
      'Year-round natural stream and gravity-fed irrigation channels',
      'All-weather compacted stone access road for transport vehicles',
      'Verified perimeter survey with zero boundary encroachments',
    ],
    deedType: 'Consolidated Agricultural Freehold Grant',
    roadFrontage: '480 ft Public Estate Road Frontage',
    utilities: 'Three-Phase Agricultural Line & Natural Water Source',
    coordinatesLabel: '7.4675° N, 80.6234° E',
  },
  {
    id: 'crestwood-terraces-residential',
    name: 'Crestwood Terraced Enclave',
    location: 'Hanwell Ridge, Western Foothills',
    region: 'Western Foothills',
    category: 'Residential',
    extentLabel: '42 Perches · 0.26 Acres',
    extentPerches: 42,
    extentAcres: 0.262,
    pricePerPerchUsd: 11200,
    totalPriceUsd: 470400,
    priceLabel: '$11,200 / Perch',
    status: 'Available',
    featured: false,
    image: HERO_AERIAL_IMAGE,
    summary:
      'Terraced hillside residential acreage engineered with dry-stone retaining walls, sweeping mountain horizon views, and serene privacy just 35 minutes from the financial center.',
    highlights: [
      'Pre-graded level building plateau with stone retaining walls',
      '24-foot paved internal loop with recessed storm drainage',
      'Direct panoramic aspect facing western mountain ridges',
    ],
    deedType: 'Clear Freehold Subdivision Title',
    roadFrontage: '82 ft Terraced Loop Frontage',
    utilities: 'Underground Power Conduit & Piped Water Connection',
    coordinatesLabel: '6.9052° N, 80.0841° E',
  },
];

export const SHOWCASE_CATEGORIES: ShowcaseCategory[] = [
  {
    id: 'showcase-residential',
    category: 'Residential',
    title: 'Residential Lands',
    subtitle: 'The perfect foundation for your dream home.',
    parcelCount: 2,
    image: RESIDENTIAL_LAND_IMAGE,
  },
  {
    id: 'showcase-commercial',
    category: 'Commercial',
    title: 'Commercial Lands',
    subtitle: 'Strategic locations for ambitious businesses.',
    parcelCount: 1,
    image: COMMERCIAL_LAND_IMAGE,
  },
  {
    id: 'showcase-investment',
    category: 'Investment',
    title: 'Investment Lands',
    subtitle: 'Exceptional opportunities for long-term value.',
    parcelCount: 1,
    image: INVESTMENT_LAND_IMAGE,
  },
  {
    id: 'showcase-agricultural',
    category: 'Agricultural',
    title: 'Agricultural Lands',
    subtitle: 'Expansive landscapes with natural potential.',
    parcelCount: 1,
    image: AGRICULTURAL_LAND_IMAGE,
  },
  {
    id: 'showcase-coastal',
    category: 'Coastal',
    title: 'Coastal & Scenic Lands',
    subtitle: 'Exclusive locations surrounded by extraordinary beauty.',
    parcelCount: 1,
    image: COASTAL_LAND_IMAGE,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'client-1',
    name: 'Rohan Wijesekera',
    initials: 'RW',
    role: 'Private Homebuilder · Residential Land',
    category: 'Residential Land Acquisition',
    rating: 5,
    location: 'Colombo 07',
    quote:
      'LUXONN delivered an extraordinary level of clarity from our very first site inspection. Every boundary survey, thirty-year deed extract, and utility clearance was verified before we signed, giving our family complete peace of mind.',
  },
  {
    id: 'client-2',
    name: 'Amaya De Silva',
    initials: 'AD',
    role: 'Managing Director, Meridian Logistics · Commercial Land',
    category: 'Commercial Land Acquisition',
    rating: 5,
    location: 'Port Gateway Corridor',
    quote:
      'Securing highway-fronting commercial acreage usually involves months of title uncertainty. LUXONN presented a fully vetted parcel with zoning approvals and soil reports ready, enabling our board to close in under three weeks.',
  },
  {
    id: 'client-3',
    name: 'Dr. Kavinda Perera',
    initials: 'KP',
    role: 'Principal Investor · Highland Investment Land',
    category: 'Strategic Land Investment',
    rating: 5,
    location: 'Central Highlands',
    quote:
      'Their advisory team focuses on fundamentals rather than sales pressure. They walked me through infrastructure corridors, topography, and long-term appreciation drivers before recommending our 4.5-acre highland reserve.',
  },
  {
    id: 'client-4',
    name: 'Nadia & Tariq Fernando',
    initials: 'NF',
    role: 'Estate Founders · Coastal & Scenic Land',
    category: 'Coastal Land Purchase',
    rating: 5,
    location: 'Southern Coast',
    quote:
      'From coastal setback documentation to transparent escrow coordination, every detail was handled with quiet professionalism. Purchasing vacant coastal land felt effortless and completely safeguarded.',
  },
];

export function formatCurrency(amountUsd: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amountUsd);
}

export function filterLandsByCategory(
  parcels: LandParcel[],
  category: LandCategory | 'All'
): LandParcel[] {
  if (category === 'All') {
    return parcels;
  }
  return parcels.filter((parcel) => parcel.category === category);
}

export function searchLands(parcels: LandParcel[], query: string): LandParcel[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return parcels;
  }
  return parcels.filter(
    (parcel) =>
      parcel.name.toLowerCase().includes(normalized) ||
      parcel.location.toLowerCase().includes(normalized) ||
      parcel.region.toLowerCase().includes(normalized) ||
      parcel.category.toLowerCase().includes(normalized) ||
      parcel.summary.toLowerCase().includes(normalized)
  );
}

export function calculateTotalLandPrice(perches: number, pricePerPerchUsd: number): number {
  if (perches <= 0 || pricePerPerchUsd <= 0) {
    return 0;
  }
  return Math.round(perches * pricePerPerchUsd);
}

export function validateInquiryForm(data: InquiryFormData): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormData, string>> = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email.trim() || !emailRegex.test(data.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }

  const digitsOnly = data.phone.replace(/\D/g, '');
  if (!data.phone.trim() || digitsOnly.length < 7) {
    errors.phone = 'Please enter a valid contact phone number.';
  }

  if (!data.landType.trim()) {
    errors.landType = 'Please select an interested land category.';
  }

  if (data.mode === 'visit' && !data.preferredDate?.trim()) {
    errors.preferredDate = 'Please select a preferred date for your site visit.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
