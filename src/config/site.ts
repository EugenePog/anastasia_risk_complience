// TODO(confirm): 18+ is the figure requested in the December 2026 upgrade document. The career timeline
// starts in 2009, so check it. Every page, the metadata and the speaker bio read it from here.
export const experience = '18+';

export const site = {
  name: 'Anastasiia Kurdiukova',
  role: 'Global Risk & Governance Leader',
  // From the requirements doc. TODO(confirm): check it opens the right profile.
  linkedin: 'https://www.linkedin.com/in/anastasiia-kurdiukova-risk-compliance-leader/',
  instagram: 'https://www.instagram.com/pro_compliance_blog/',
  instagramName: '@pro_compliance_blog',
};

/** Every label opens the H1 of its page (docs/design/sitemap.md, naming rule). */
export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Leadership & Impact', href: '/leadership' },
  { label: 'Expertise', href: '/expertise' },
  { label: 'About', href: '/about' },
  { label: 'Speaking', href: '/speaking' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

/** Homepage dashboard. Each figure links to its evidence. */
export const metrics = [
  { figure: experience, label: 'Years of international experience', href: '/about#experience' },
  { figure: '3', label: 'Global regions: EMEA, APAC and North America', href: '/about#experience' },
  { figure: '~€20M', label: 'Estimated fraud losses prevented', href: '/leadership/payment-fraud-prevention' },
  { figure: '0 → 1', label: 'Risk & compliance function built from the ground up', href: '/leadership/risk-function-from-scratch' },
  { figure: 'Responsible AI at Scale', label: 'AI risk governance and customer safeguards', href: '/leadership/responsible-ai-customer-service' },
  // TODO(confirm): 11, or 15 if that peak team size is confirmed.
  { figure: '11', label: 'Professionals under operational leadership', href: '/leadership/integrated-second-line' },
];

export const categories = {
  'responsible-ai': 'Responsible AI',
  'enterprise-risk': 'Enterprise Risk',
  'leadership-integrity': 'Leadership & Integrity',
} as const;

export type Category = keyof typeof categories;
