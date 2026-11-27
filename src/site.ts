// Site-wide facts. Leave a field empty and the page hides it.
export const SITE = {
  name: 'Haije Ploeg',
  role: 'Platform engineer',
  description: 'Haije Ploeg writes and speaks about platform engineering, for platform engineers.',
  employer: 'Warpnet', // e.g. 'Example BV'
  // Optional short paragraph for the about page: why you write, what to talk to you about. Empty shows the default lead.
  bio: '',
  email: '', // shown on the about page as the contact route, e.g. 'hello@example.com'
  // SAMPLE: what you are working on now, printed by `cat now.md` in the home shell. Keep it to two or three lines.
  now: [
    'Writing about golden paths teams choose for themselves',
    'Preparing a talk on routine Kubernetes upgrades',
  ],
  location: '', // e.g. 'Utrecht, NL'
  // Profiles, shown on the about page and in the footer. Fill in the URL; an empty href is hidden.
  links: [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/haije' }, // e.g. 'https://www.linkedin.com/in/…'
    { label: 'GitHub', href: 'https://github.com/haijeploeg' }, // e.g. 'https://github.com/…'
  ].filter((l) => l.href),
};

export const NAV = [
  { href: '/writing/', label: 'Writing' },
  { href: '/talks/', label: 'Talks' },
  { href: '/about/', label: 'About' },
  { href: '/rss.xml', label: 'RSS' },
];
