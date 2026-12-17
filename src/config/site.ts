export const site = {
  name: 'Anastasiia Kurdiukova',
  role: 'Risk & Compliance Leader',
  // From the requirements doc. TODO(confirm): check it opens the right profile.
  linkedin: 'https://www.linkedin.com/in/anastasiia-kurdiukova-risk-compliance-leader/',
  instagram: 'https://www.instagram.com/pro_compliance/',
};

/** Every label is exactly the H1/H2 of its target (docs/design/sitemap.md, naming rule). */
export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Leadership & Impact', href: '/#impact' },
  { label: 'Expertise', href: '/#expertise' },
  { label: 'About', href: '/#about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const categories = {
  'ai-risk-series': 'AI Risk Series',
  'enterprise-risk-controls': 'Enterprise risk & controls',
  'ethics-compliance': 'Ethics & compliance',
} as const;

export type Category = keyof typeof categories;
