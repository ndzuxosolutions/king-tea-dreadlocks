import fs from 'fs';
import path from 'path';

export interface ServiceLocation {
  id: string;
  service: string;
  serviceSlug: string;
  location: string;
  locationSlug: string;
  serviceNiche: string;
  businessName: string;
  pageTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  description: string;
  shortDescription: string;
  pricing: {
    basePrice: string;
    priceRange: string;
    currency: string;
    pricingNote: string;
  };
  duration: string;
  availability: string;
  benefits: string[];
  process: Array<{
    step: number;
    title: string;
    description: string;
  }>;
  whatToExpect: {
    consultation: string;
    preparation: string;
    duringService: string;
    aftercare: string;
  };
  qualifications: string[];
  yearsExperience: string;
  guarantees: string[];
  images: {
    heroImage: {
      url: string;
      alt: string;
      caption: string;
    };
    gallery: Array<{
      url: string;
      alt: string;
      caption: string;
    }>;
  };
  h2Headings: string[];
  faq: Array<{
    question: string;
    answer: string;
  }>;
  keywords: string[];
  localKeywords: string[];
  serviceArea: string;
  nearbyLandmarks: string[];
  ctaPhone: string;
  ctaWhatsApp: string;
  ctaText: string;
  ctaSecondary: string;
  testimonials: Array<{
    name: string;
    location: string;
    text: string;
    rating: number;
    service: string;
  }>;
  relatedServices: string[];
  aftercareInstructions: string[];
  contraindications: string[];
  bookingInfo: {
    depositRequired: boolean;
    depositAmount: string;
    cancellationPolicy: string;
    reschedulingPolicy: string;
  };
  seasonalNotes: string;
  specialOffers: string;
  schema: any;
}

export interface Service {
  id: number;
  name: string;
  slug: string;
  category: string;
  shortDescription: string;
  pricing: {
    basePrice: number;
    currency: string;
    displayPrice: string;
  };
  duration: {
    minutes: number;
    displayDuration: string;
  };
  tags: string[];
  seoKeywords: string[];
  benefits: string[];
  targetAudience: string;
}

export interface Location {
  id: string;
  name: string;
  type: string;
  isMainCity: boolean;
  distanceFromCenter: {
    value: number;
    unit: string;
  };
  region: string;
  population: number;
  demographics: string;
  notes: string;
}

export interface BusinessProfile {
  businessName: string;
  tagline: string;
  serviceNiche: string;
  serviceArea: string;
  yearsExperience: number;
  contact: {
    phone: string;
    email: string;
    socialMedia: string[];
  };
  locations: Array<{
    name: string;
    address: string;
    area: string;
  }>;
  services: Array<{
    name: string;
    price: string;
    duration: string;
    description: string;
  }>;
  about: {
    story: string;
    philosophy: string;
    uniqueSellingPoints: string[];
  };
  testimonials: Array<{
    quote: string;
    author: string;
    location: string;
  }>;
  certifications?: Array<{
    name: string;
    issuer: string;
    year: number;
  }>;
}

// Get all service+location pages
export async function getAllServiceLocationPages(): Promise<ServiceLocation[]> {
  const pagesDir = path.join(process.cwd(), 'public', 'data', 'pages');
  const filenames = fs.readdirSync(pagesDir);

  const pages: ServiceLocation[] = [];

  for (const filename of filenames) {
    if (!filename.endsWith('.json')) continue;

    const filePath = path.join(pagesDir, filename);
    let fileContents = fs.readFileSync(filePath, 'utf8');
    // Remove BOM if present
    if (fileContents.charCodeAt(0) === 0xFEFF) {
      fileContents = fileContents.slice(1);
    }
    // Clean control characters that break JSON parsing
    fileContents = fileContents.replace(/[\x00-\x1F\x7F]/g, (char) => {
      if (char === '\n' || char === '\r' || char === '\t') return char;
      return ' ';
    });
    try {
      const page = JSON.parse(fileContents) as ServiceLocation;
      if (page && page.id) {
        pages.push(page);
      }
    } catch (e) {
      console.warn(`Skipping invalid JSON file ${filename}`);
    }
  }

  return pages;
}

// Get a single service+location page by slug
export async function getServiceLocationPage(slug: string): Promise<ServiceLocation | null> {
  try {
    const filePath = path.join(process.cwd(), 'public', 'data', 'pages', `${slug}.json`);
    let fileContents = fs.readFileSync(filePath, 'utf8');
    // Remove BOM if present
    if (fileContents.charCodeAt(0) === 0xFEFF) {
      fileContents = fileContents.slice(1);
    }
    // Clean control characters that break JSON parsing
    fileContents = fileContents.replace(/[\x00-\x1F\x7F]/g, (char) => {
      if (char === '\n' || char === '\r' || char === '\t') return char;
      return ' ';
    });
    return JSON.parse(fileContents) as ServiceLocation;
  } catch (error) {
    return null;
  }
}

// Get all services
export async function getAllServices(): Promise<Service[]> {
  const filePath = path.join(process.cwd(), 'public', 'data', 'services-list.json');
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const data = JSON.parse(fileContents);
  return data.services;
}

// Get a single service by slug
export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const services = await getAllServices();
  return services.find(service => service.slug === slug) || null;
}

// Get all locations
export async function getAllLocations(): Promise<Location[]> {
  const filePath = path.join(process.cwd(), 'public', 'data', 'locations.json');
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const data = JSON.parse(fileContents);
  return data.locations;
}

// Get a single location by slug
export async function getLocationBySlug(slug: string): Promise<Location | null> {
  const locations = await getAllLocations();
  return locations.find(location => location.id === slug) || null;
}

// Get business profile
export async function getBusinessProfile(): Promise<BusinessProfile> {
  const filePath = path.join(process.cwd(), 'public', 'data', 'business-profile.json');
  const fileContents = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(fileContents) as BusinessProfile;
}

// Get pages by service slug
export async function getPagesByService(serviceSlug: string): Promise<ServiceLocation[]> {
  const allPages = await getAllServiceLocationPages();
  return allPages.filter(page => page.serviceSlug === serviceSlug);
}

// Get pages by location slug
export async function getPagesByLocation(locationSlug: string): Promise<ServiceLocation[]> {
  const allPages = await getAllServiceLocationPages();
  return allPages.filter(page => page.locationSlug === locationSlug);
}

// Get all unique service slugs
export async function getAllServiceSlugs(): Promise<string[]> {
  const allPages = await getAllServiceLocationPages();
  const slugs = new Set(allPages.map(page => page.serviceSlug));
  return Array.from(slugs);
}

// Get all unique location slugs
export async function getAllLocationSlugs(): Promise<string[]> {
  const allPages = await getAllServiceLocationPages();
  const slugs = new Set(allPages.map(page => page.locationSlug));
  return Array.from(slugs);
}

// Get all page slugs for dynamic routing
export async function getAllPageSlugs(): Promise<string[]> {
  const allPages = await getAllServiceLocationPages();
  return allPages.map(page => page.id);
}
