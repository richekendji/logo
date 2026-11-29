export const site = {
  name: "Logobeas",
  domain: "logobeas.it",
  url: "https://logobeas.it",
  tagline: "Logo design & brand identity",
  title: "Logobeas — Logo Design & Brand Identity Studio",
  description: "We create impactful logos and brand identities for businesses.",
  email: "",
  phone: "",
  hours: "",
  responseTime: "",
  instagram: "",
  linkedin: "",
  legalName: "",
  address: "",
  registration: "",
  jurisdiction: "",
  effectiveDate: "",
  paymentLink: "",
} as const;

export const faqs = [
  {
    question: "How do I place an order?",
    answer: "Place an order via our contact page and we will respond within 24 hours or less. We typically create and deliver your first draft within 2 business days.",
    href: "/contact"
  },
  {
    question: "How long does delivery take?",
    answer: "Delivery usually takes between 3–7 business days after work begins, depending on the project size and complexity.",
    href: "/contact"
  },
  {
    question: "What file formats are supported?",
    answer: "We deliver artwork in SVG, PNG, JPG, and PDF formats, and we can provide source files (AI, PSD) for most projects upon request.",
    href: "/contact"
  },
  {
    question: "Do you offer revisions?",
    answer: "Yes. We include a limited number of revisions (typically 2) in our standard packages and offer unlimited revisions for premium packages.",
    href: "/contact"
  },
  {
    question: "Can I request a refund?",
    answer: "Refunds are reviewed on a case-by-case basis. If you are not satisfied with the service, contact us through our contact page and we will make the necessary arrangements.",
    href: "/contact"
  },
  {
    question: "How do I get in touch with you?",
    answer: "Get in touch and we'll be glad to help. We aim to respond within 24–48 hours.",
    href: "/contact"
  },
  {
    question: "What is the cancellation policy?",
    answer: "If you decide to cancel your order at any time, we offer a full refund for cancellations made before the project begins or when a deposit has not been paid.",
    href: "/contact"
  },
  {
    question: "Does the logo come with a trademark?",
    answer: "Logos designed by us are intellectual property that you own outright. We do not file trademarks for you, but we can suggest a designer or attorney who can provide trademark services.",
    href: "/contact"
  }
] as const;

export const isPlaceholder = (val: string) => /^\[.*\]$/.test(val);

export const isRealLink = (link: string) => Boolean(link) && !isPlaceholder(link);

export const packages = [
  {
    id: "branding-essentials",
    name: "Branding Essentials",
    description: "Everything you need to build a strong brand identity",
    price: "$50",
    features: [
      "Logo Design",
      "Brand Style Guide",
      "Business Card Design",
      "Social Media Templates",
      "3 Revisions Included"
    ],
    paymentLink: "",
    recommended: false,
    currency: "USD"
  },
  {
    id: "premium-identity",
    name: "Premium Identity",
    description: "Premium branding with extensive assets and support",
    price: "$100",
    features: [
      "Full Brand Identity Package",
      "Brand Guidelines",
      "Digital Assets",
      "3 Premium Revisions",
      "Logo Animation (Optional)",
      "Print Assets",
      "Unlimited Revision Support"
    ],
    paymentLink: "",
    recommended: true,
    currency: "USD"
  },
  {
    id: "complete-experience",
    name: "Complete Experience",
    description: "Your complete professional brand development",
    price: "$200",
    features: [
      "All Premium Features",
      "Brand Strategy Document",
      "Trademark Considerations",
      "Pitch Deck Template",
      "Full Asset Library",
      "Extended Revision Period"
    ],
    paymentLink: "",
    recommended: false,
    currency: "USD"
  }
] as const;