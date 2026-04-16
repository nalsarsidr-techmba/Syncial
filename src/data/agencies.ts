export type AgencyCategory = "Social Media" | "Influencer Marketing" | "Product Promo";

export interface Review {
  id: string;
  author: string;
  company: string;
  rating: number;
  text: string;
  verified: boolean;
}

export interface CaseStudy {
  title: string;
  result: string;
  summary: string;
}

export interface Agency {
  id: string;
  name: string;
  slug: string;
  category: AgencyCategory;
  location: string;
  niche: string[];
  rating: number;
  reviews: number;
  hourlyRate: string;
  budget: number;
  minFollowersRequired: number;
  verified: boolean;
  topBadge: string;
  availability: string;
  description: string;
  heroImage: string;
  cardImage: string;
  services: string[];
  integrations: string[];
  pricingTiers: { name: string; price: string; detail: string }[];
  team: { name: string; role: string }[];
  caseStudies: CaseStudy[];
  portfolio: string[];
  reviewsList: Review[];
  matchScore: number;
}

const baseReviews: Review[] = [
  {
    id: "r1",
    author: "Aarav S.",
    company: "Nova Cart",
    rating: 5,
    text: "Phone-verified review: the team delivered creator-led campaigns that converted in 10 days.",
    verified: true,
  },
  {
    id: "r2",
    author: "Lina M.",
    company: "Bloom Start",
    rating: 5,
    text: "Clear reporting, fast feedback loops, and excellent creator selection for our launch.",
    verified: true,
  },
  {
    id: "r3",
    author: "Jules T.",
    company: "QuickDrop",
    rating: 4.8,
    text: "Minimal process, strong execution, and a more startup-savvy team than generic directories.",
    verified: true,
  },
];

const seed: Omit<Agency, "id" | "slug">[] = [
  {
    name: "Monarch Social",
    category: "Social Media",
    location: "London, UK",
    niche: ["Instagram", "TikTok"],
    rating: 4.9,
    reviews: 124,
    hourlyRate: "$150-$220",
    budget: 12000,
    minFollowersRequired: 10000,
    verified: true,
    topBadge: "Top Influencer Agency",
    availability: "3 slots open this week",
    description: "Editorial social strategy and creator-led launches for fashion, beauty, and culture-first startups.",
    heroImage: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=80",
    cardImage: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    services: ["Content Strategy", "Creator Casting", "Paid Social"],
    integrations: ["Shopify", "Linktree", "Klaviyo"],
    pricingTiers: [
      { name: "Launch", price: "$4,000/mo", detail: "2 channels, 8 creator touchpoints" },
      { name: "Scale", price: "$8,500/mo", detail: "UGC pipeline + performance reporting" },
      { name: "Flagship", price: "$15,000/mo", detail: "Always-on social + ambassador ops" },
    ],
    team: [
      { name: "Esme Laurent", role: "Strategy Director" },
      { name: "Riko Hale", role: "Creator Partnerships Lead" },
      { name: "Mina Sol", role: "Performance Analyst" },
    ],
    caseStudies: [
      { title: "Skincare drop", result: "+312% creator CTR", summary: "Scaled launch content across 40 micro creators." },
      { title: "Gen Z apparel", result: "4.7x ROAS", summary: "TikTok-first media and whitelisting campaign." },
    ],
    portfolio: [
      "TikTok creator seeding for DTC skincare",
      "Instagram launch visuals for a jewelry startup",
      "Always-on community management for a fashion app",
    ],
    reviewsList: baseReviews,
    matchScore: 97,
  },
  {
    name: "Signal House",
    category: "Influencer Marketing",
    location: "Mumbai, India",
    niche: ["Instagram", "YouTube"],
    rating: 4.8,
    reviews: 98,
    hourlyRate: "$90-$160",
    budget: 6000,
    minFollowersRequired: 5000,
    verified: true,
    topBadge: "Startup Launch Favorite",
    availability: "Available for April onboarding",
    description: "Influencer growth partner for consumer brands entering India with performance-aware creator campaigns.",
    heroImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1400&q=80",
    cardImage: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
    services: ["Influencer Discovery", "Affiliate Programs", "Launch Strategy"],
    integrations: ["Shopify", "Meta", "YouTube"],
    pricingTiers: [
      { name: "Pilot", price: "$2,500/mo", detail: "10 vetted creators + reporting" },
      { name: "Growth", price: "$5,200/mo", detail: "Full funnel creator program" },
      { name: "Market Entry", price: "$9,000/mo", detail: "India-focused creator expansion" },
    ],
    team: [
      { name: "Dev Khanna", role: "Founder" },
      { name: "Sara Iyer", role: "Campaign Lead" },
      { name: "Neil Arora", role: "Reporting Manager" },
    ],
    caseStudies: [
      { title: "Protein snack brand", result: "11M reach", summary: "YouTube + Instagram creator stack for product sampling." },
      { title: "Beauty startup", result: "+28% checkout lift", summary: "Influencer whitelisting tied to launch funnel." },
    ],
    portfolio: [
      "Regional creator mapping across India",
      "Affiliate creator program for wellness apps",
      "UGC sourcing for marketplace launches",
    ],
    reviewsList: baseReviews,
    matchScore: 95,
  },
  {
    name: "Quiet Commerce",
    category: "Product Promo",
    location: "New York, USA",
    niche: ["TikTok", "Instagram"],
    rating: 4.7,
    reviews: 76,
    hourlyRate: "$180-$260",
    budget: 18000,
    minFollowersRequired: 20000,
    verified: true,
    topBadge: "Best Product Seeding",
    availability: "2 premium slots left",
    description: "Premium product-promo studio blending seeding, storytelling, and conversion-focused landing support.",
    heroImage: "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?auto=format&fit=crop&w=1400&q=80",
    cardImage: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    services: ["Product Seeding", "Launch Pages", "Creator Kits"],
    integrations: ["Shopify", "Linktree", "Notion"],
    pricingTiers: [
      { name: "Starter", price: "$6,000", detail: "Single product drop with creator dispatch" },
      { name: "Sprint", price: "$12,500", detail: "Campaign build + promo landing page" },
      { name: "Premium", price: "$20,000", detail: "Multi-wave creator and product launch" },
    ],
    team: [
      { name: "Mila Hart", role: "Creative Director" },
      { name: "Owen Reed", role: "Commerce Strategist" },
      { name: "Tessa Gray", role: "Producer" },
    ],
    caseStudies: [
      { title: "Sneaker capsule", result: "Sold out in 36 hours", summary: "Product seeding with creator launch event content." },
      { title: "Home device", result: "+214% waitlist", summary: "Minimal launch page and creator demo content." },
    ],
    portfolio: [
      "Product drops for creator-founded brands",
      "Gifted seeding workflows and tracking",
      "Creator launch kits for startup launches",
    ],
    reviewsList: baseReviews,
    matchScore: 93,
  },
  {
    name: "Northstar Creator Ops",
    category: "Influencer Marketing",
    location: "Bengaluru, India",
    niche: ["YouTube", "TikTok"],
    rating: 4.9,
    reviews: 143,
    hourlyRate: "$110-$175",
    budget: 8000,
    minFollowersRequired: 15000,
    verified: true,
    topBadge: "High-Growth Specialist",
    availability: "Available now",
    description: "Analytics-led influencer team for startups that need predictable creator acquisition, not vanity reach.",
    heroImage: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1400&q=80",
    cardImage: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=900&q=80",
    services: ["Creator Analytics", "Attribution", "Campaign Ops"],
    integrations: ["GA4", "Shopify", "Slack"],
    pricingTiers: [
      { name: "Test", price: "$3,400/mo", detail: "Creator shortlist + attribution baseline" },
      { name: "Momentum", price: "$6,800/mo", detail: "Cross-platform creator operations" },
      { name: "Scale", price: "$11,500/mo", detail: "Full reporting + growth experiments" },
    ],
    team: [
      { name: "Kabir Sen", role: "Head of Growth" },
      { name: "Rhea Nair", role: "Influencer Strategist" },
      { name: "Ishaan Bose", role: "Data Lead" },
    ],
    caseStudies: [
      { title: "Creator SaaS", result: "39% lower CAC", summary: "Creator program mapped to revenue cohorts." },
      { title: "Wellness app", result: "+22k signups", summary: "YouTube creator explainers and retention content." },
    ],
    portfolio: [
      "Performance creator stacks for apps",
      "B2C launch reporting dashboards",
      "Campaign pacing and offer testing",
    ],
    reviewsList: baseReviews,
    matchScore: 96,
  },
  {
    name: "Studio Blackline",
    category: "Social Media",
    location: "Paris, France",
    niche: ["Instagram"],
    rating: 4.6,
    reviews: 62,
    hourlyRate: "$200-$280",
    budget: 20000,
    minFollowersRequired: 25000,
    verified: true,
    topBadge: "Luxury Social Favorite",
    availability: "Waitlist open",
    description: "Minimal luxury social campaigns for founder-led consumer brands seeking high-end storytelling.",
    heroImage: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1400&q=80",
    cardImage: "https://images.unsplash.com/photo-1506634572416-48cdfe530110?auto=format&fit=crop&w=900&q=80",
    services: ["Art Direction", "Content Production", "Community Strategy"],
    integrations: ["Instagram", "Linktree", "Figma"],
    pricingTiers: [
      { name: "Editorial", price: "$7,500/mo", detail: "Visual direction for one core channel" },
      { name: "House", price: "$14,000/mo", detail: "Content, copy, and publishing cadence" },
      { name: "Signature", price: "$24,000/mo", detail: "Full social brand system" },
    ],
    team: [
      { name: "Camille Noir", role: "Creative Lead" },
      { name: "Ava Morel", role: "Brand Editor" },
      { name: "Theo Laurent", role: "Photographer" },
    ],
    caseStudies: [
      { title: "Fragrance launch", result: "8.3M impressions", summary: "Editorial-first social rollout with creators." },
      { title: "Jewelry house", result: "+19% AOV", summary: "High-fashion content + creator landing flow." },
    ],
    portfolio: [
      "Luxury brand social systems",
      "Founder portraits and campaign content",
      "Instagram relaunches for premium startups",
    ],
    reviewsList: baseReviews,
    matchScore: 90,
  },
];

export const agencies: Agency[] = Array.from({ length: 50 }, (_, index) => {
  const template = seed[index % seed.length];
  const id = `agency-${index + 1}`;
  return {
    ...template,
    id,
    slug: `${template.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${index + 1}`,
    name: index < seed.length ? template.name : `${template.name} ${index + 1}`,
    reviews: template.reviews + index,
    budget: template.budget + (index % 5) * 1000,
    matchScore: Math.max(82, template.matchScore - (index % 6)),
  };
});

export const featuredAgencies = agencies.slice(0, 6);
export const topStories = [
  {
    title: "From 0 to 14M views with nano creators",
    excerpt: "How a skincare startup used Syncial matches to build a creator engine in 3 weeks.",
  },
  {
    title: "Why startups are replacing generic directories",
    excerpt: "Niche-fit discovery, phone-verified reviews, and real availability are changing how agencies are hired.",
  },
  {
    title: "A better shortlist than Clutch-style search",
    excerpt: "AI matching prioritizes channel fit, creator experience, startup stage, and speed to launch.",
  },
];

export const dashboardStats = [
  { label: "Active projects", value: "12" },
  { label: "Open bids", value: "31" },
  { label: "Response time", value: "18m" },
  { label: "Saved agencies", value: "24" },
];
