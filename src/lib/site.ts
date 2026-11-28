export const site = {
  name: "Logobeas",
  domain: "logobeas.it",
  url: "https://logobeas.it",
  tagline: "Logo design & brand identity",
  title: "Logobeas — Logo Design & Brand Identity Studio",
  description:
    "Logobeas is a creative studio crafting distinctive, professional logo designs and brand identities for businesses that want to stand out.",
  email: "[INSERT CONTACT EMAIL]", // Will be replaced or removed
  phone: "[INSERT PHONE NUMBER]", // Will be replaced or removed
  hours: "[INSERT BUSINESS HOURS]", // Will be replaced or removed
  responseTime: "[INSERT RESPONSE TIME]", // Will be replaced or removed
  instagram: "[INSERT INSTAGRAM URL]", // Will be replaced or removed
  linkedin: "[INSERT LINKEDIN URL]", // Will be replaced or removed
  legalName: "[INSERT REGISTERED BUSINESS NAME]", // Will be replaced or removed
  address: "[INSERT BUSINESS ADDRESS]", // Will be replaced or removed
  registration: "[INSERT COMPANY REGISTRATION / VAT NUMBER]", // Will be replaced or removed
  jurisdiction: "[INSERT GOVERNING LAW / JURISDICTION]", // Will be replaced or removed
  effectiveDate: "[INSERT EFFECTIVE DATE]", // Will be replaced or removed
} as const;

export type PricingPackage = {
  id: "basic" | "standard" | "premium" | "business";
  name: string;
  price: number;
  currency: string;
  description: string;
  features: string[];
  paymentLink: string;
  recommended?: boolean;
};

/**
 * PAYMENT LINKS
 * ---------------------------------------------------------------------------
 * Replace each bracketed placeholder with the real checkout URL when it is
 * ready (for example "https://checkout.stripe.com/..."). Until a real URL is
 * provided, the "Get Started" button sends visitors to the contact page.
 * Do not add fake payment processing here.
 */
export const packages: PricingPackage[] = [
  {
    id: "basic",
    name: "Basic Logo Design",
    price: 50,
    currency: "USD",
    description: "A focused, professional mark for a new or simple brand.",
    features: [
      "1 logo concept",
      "1 round of revisions",
      "High-resolution PNG & JPG files",
      "Transparent background files",
      "Full personal & commercial usage",
    ],
    paymentLink: "[INSERT $50 PAYMENT LINK]",
  },
  {
    id: "standard",
    name: "Standard Logo Design",
    price: 100,
    currency: "USD",
    description: "More directions and flexible files for a growing business.",
    features: [
      "2 distinct logo concepts",
      "2 rounds of revisions",
      "Vector source files (SVG & PDF)",
      "Full-color & monochrome versions",
      "Social profile versions",
      "Full personal & commercial usage",
    ],
    paymentLink: "[INSERT $100 PAYMENT LINK]",
  },
  {
    id: "premium",
    name: "Premium Logo Design",
    price: 250,
    currency: "USD",
    description: "A complete visual identity for brands ready to look established.",
    features: [
      "3 distinct logo concepts",
      "4 rounds of revisions",
      "Complete vector source files",
      "Color & monochrome variations",
      "Social profile & favicon kit",
      "Mini brand style guide",
      "Priority turnaround",
    ],
    paymentLink: "[INSERT $250 PAYMENT LINK]",
    recommended: true,
  },
  {
    id: "business",
    name: "Business Branding Package",
    price: 500,
    currency: "USD",
    description: "A full branding system for a confident, consistent presence.",
    features: [
      "Logo suite for multiple uses",
      "Up to 5 rounds of revisions",
      "Full vector source files",
      "Brand color palette & typography",
      "Stationery & social templates",
      "Comprehensive brand guidelines",
      "Priority turnaround",
    ],
    paymentLink: "[INSERT $500 PAYMENT LINK]",
  },
];

export type Faq = {
  question: string;
  answer: string;
  href?: { label: string; url: string };
};

export const faqs: Faq[] = [
  {
    question: "How long does delivery take?",
    answer:
      "Every project's timeline depends on the package and how quickly feedback is returned. We confirm a clear delivery date with you before work begins. [INSERT TYPICAL DELIVERY TIME — e.g. 3–5 business days after the brief is approved]",
  },
  {
    question: "How do logo revisions work?",
    answer:
      "Each package includes a set number of revision rounds: 1 round on Basic, 2 on Standard, 4 on Premium, and up to 5 on the Business Branding Package. A revision round is one consolidated set of feedback applied to the chosen concept. Additional rounds can be quoted separately.",
  },
  {
    question: "What file formats will I receive?",
    answer:
      "Basic includes high-resolution PNG and JPG files with transparent backgrounds. Standard and above include scalable SVG and PDF vector files, plus color and monochrome versions. [INSERT ANY ADDITIONAL FILE FORMATS OR SOURCE-FILE TERMS]",
  },
  {
    question: "How does the design process work?",
    answer:
      "First, choose the package that fits your scope. Then share your brand name, what you do, your audience, and any style references. We explore concepts, refine the direction with your feedback, and deliver the final files ready to use.",
  },
  {
    question: "What is your refund policy?",
    answer:
      "Because logo design is custom work, refunds are reviewed case by case. Work that has not started may be eligible for a refund; completed concepts and delivered final files are generally non-refundable. See the Refund Policy for full details. [INSERT REFUND-SPECIFIC TERMS]",
    href: { label: "Read the Refund Policy", url: "/refund-policy" },
  },
];

export function isPlaceholder(value: string) {
  return /^\[.*\]$/.test(value.trim());
}

export function isRealLink(value: string) {
  return /^https?:\/\//i.test(value.trim());
}