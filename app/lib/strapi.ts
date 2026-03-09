/**
 * Strapi v5 API client
 * Set STRAPI_URL and STRAPI_TOKEN in your .env file
 */

const STRAPI_URL = process.env.STRAPI_URL ?? "http://localhost:1337";
const STRAPI_TOKEN = process.env.STRAPI_TOKEN ?? "";

interface StrapiResponse<T> {
  data: T;
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

async function strapi<T>(path: string): Promise<T> {
  const url = `${STRAPI_URL}/api${path}`;
  const res = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...(STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {}),
    },
  });
  if (!res.ok) {
    throw new Error(`Strapi request failed: ${res.status} ${res.statusText} — ${url}`);
  }
  return res.json() as Promise<T>;
}

// ─── Content Types ──────────────────────────────────────────────────────────

export interface HeroBlock {
  headline: string;
  subheadline: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface ServiceItem {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  icon: string;
}

export interface TeamMember {
  id: number;
  name: string;
  title: string;
  bio: string;
  photo?: { url: string; alternativeText?: string };
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  company: string;
  rating: number;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  linkedinUrl?: string;
}

// ─── Fetchers ────────────────────────────────────────────────────────────────

export async function getServices(): Promise<ServiceItem[]> {
  try {
    const res = await strapi<StrapiResponse<ServiceItem[]>>("/services?populate=*&sort=id:asc");
    return res.data;
  } catch {
    // Return static fallback when Strapi is not available
    return STATIC_SERVICES;
  }
}

export async function getServiceBySlug(slug: string): Promise<ServiceItem | null> {
  try {
    const res = await strapi<StrapiResponse<ServiceItem[]>>(
      `/services?filters[slug][$eq]=${slug}&populate=*`
    );
    return res.data[0] ?? null;
  } catch {
    return STATIC_SERVICES.find((s) => s.slug === slug) ?? null;
  }
}

export async function getTeam(): Promise<TeamMember[]> {
  try {
    const res = await strapi<StrapiResponse<TeamMember[]>>("/team-members?populate=*&sort=id:asc");
    return res.data;
  } catch {
    return STATIC_TEAM;
  }
}

export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const res = await strapi<StrapiResponse<Testimonial[]>>("/testimonials?sort=id:asc");
    return res.data;
  } catch {
    return STATIC_TESTIMONIALS;
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const res = await strapi<StrapiResponse<SiteSettings>>("/site-setting?populate=*");
    return res.data;
  } catch {
    return STATIC_SETTINGS;
  }
}

// ─── Static Fallback Data ────────────────────────────────────────────────────

export const STATIC_SERVICES: ServiceItem[] = [
  {
    id: 1,
    slug: "outsourcing",
    title: "Outsourcing",
    excerpt: "Reduce costs and increase efficiency by delegating non-core functions to our expert teams.",
    icon: "🌐",
    body: "We help organisations identify which business functions can be effectively outsourced and manage the transition seamlessly. Our outsourcing solutions cover finance, HR, IT support, customer service, and back-office operations — freeing your team to focus on what matters most.",
  },
  {
    id: 2,
    slug: "business-development",
    title: "Business Development & Strategic Marketing",
    excerpt: "Accelerate growth with data-driven strategies that open new markets and deepen client relationships.",
    icon: "📈",
    body: "From market entry assessments to go-to-market planning and brand positioning, our consultants bring decades of experience helping businesses grow profitably. We combine analytical rigour with creative thinking to craft strategies that stick.",
  },
  {
    id: 3,
    slug: "project-management",
    title: "Project Management",
    excerpt: "Deliver complex initiatives on time, on budget, and to specification — every time.",
    icon: "🗂️",
    body: "Our certified project managers embed with your teams to bring structure, visibility, and accountability to even the most complex programmes. We work across Agile, PRINCE2, and PMI frameworks and tailor our approach to your organisation's maturity.",
  },
  {
    id: 4,
    slug: "supply-chain-management",
    title: "Supply Chain Management",
    excerpt: "Build resilient, lean supply chains that reduce risk and drive bottom-line savings.",
    icon: "🔗",
    body: "From supplier selection and procurement strategy to logistics optimisation and inventory management, we help you build a supply chain that is lean, responsive, and resilient to disruption. We apply both quantitative modelling and operational experience.",
  },
];

const STATIC_TEAM: TeamMember[] = [
  { id: 1, name: "Alexandra Reid", title: "Managing Partner", bio: "20+ years leading transformation programmes across EMEA for Fortune 500 clients." },
  { id: 2, name: "David Okafor", title: "Head of Supply Chain", bio: "Former global supply chain director with deep expertise in manufacturing and FMCG sectors." },
  { id: 3, name: "Priya Nair", title: "Strategic Marketing Lead", bio: "Built marketing functions from the ground up for scaling b2b technology companies." },
];

const STATIC_TESTIMONIALS: Testimonial[] = [
  { id: 1, rating: 5, quote: "ProjecEvolve transformed how we think about outsourcing. ROI was evident within the first quarter.", author: "James Whitfield", company: "CEO, Meridian Logistics" },
  { id: 2, rating: 5, quote: "Their project management discipline kept our digital transformation on track when everything else threatened to derail it.", author: "Sophie Laurent", company: "COO, Eurobridge Financial" },
  { id: 3, rating: 5, quote: "Sharp strategic minds. They understood our market faster than any consultant I've worked with.", author: "Carlos Mendez", company: "VP Growth, NovaTech Solutions" },
];

const STATIC_SETTINGS: SiteSettings = {
  siteName: "ProjecEvolve",
  tagline: "Consulting & Outsourcing Services",
  email: "hello@projecevolve.com",
  phone: "+1 (555) 000-0000",
  address: "123 Business District, Suite 400, London, UK",
};
