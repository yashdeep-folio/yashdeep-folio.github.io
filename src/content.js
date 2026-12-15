// The details you're most likely to update. Everything here is public on the site.

export const CONTACT_EMAIL = 'yashdeepsharma045@gmail.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/yashdeepsharma09';

// Get a free access key at https://web3forms.com (enter your email, they send the key).
// The key is meant to be public. While this is empty, the form opens the visitor's
// email app instead of sending directly.
export const WEB3FORMS_KEY = '';

// Case studies. Only add real, verifiable results.
// - `metric` is optional: results without one show as a ticked line.
// - Add `tools: ['Ahrefs', ...]` to list the tools used.
// - Add `challenge: 'What was going wrong'` to show "The challenge".
// - Add `screenshot: { src: '/assets/your-file.png', alt: 'What it shows', caption: '' }`
//   with the image saved in public/assets/.
export const CASE_STUDIES = [
  {
    client: 'Planify Capital Limited',
    industry: 'Fintech',
    period: 'Jun 2026 — now',
    title: '40+ keywords into Google’s top 10',
    summary: 'Building search visibility for a fintech brand and its Alpha AIF platform, across Google and AI answer engines.',
    approach: [
      'End-to-end website audits, with technical SEO issues fixed faster using Claude AI',
      'On-page optimization combined with off-page link building',
      'AEO, GEO, and AIO practices so the brand appears in AI answers, not just blue links',
    ],
    results: [
      { metric: '40+', label: 'keywords ranking in Google’s top 10' },
      { metric: '40+', label: 'high-quality backlinks earned for the Alpha AIF platform' },
      { label: 'More discoverable across AI search and answer engines' },
    ],
  },
  {
    client: 'Planify Capital Limited',
    industry: 'Fintech',
    period: 'Jun 2026 — now',
    title: 'SEO audits and reporting, automated',
    summary: 'Turning slow, manual audit and reporting work into AI-powered workflows.',
    approach: [
      'Connected Claude AI to third-party tools and social platforms through MCP servers, Zapier, and Windsor.ai',
      'Built AI agents and automation workflows for recurring audits and reports',
    ],
    results: [
      { label: 'Shorter turnaround for audits and reporting' },
      { label: 'Monthly performance decks for Planify and Alpha AIF, covering SEO results and investment updates' },
    ],
    tools: ['Claude AI', 'MCP servers', 'Zapier', 'Windsor.ai'],
  },
  {
    client: 'Bellator Media',
    industry: 'Digital agency clients',
    period: 'Feb 2022 — May 2026',
    title: 'Organic growth for agency clients',
    summary: 'Four years of hands-on SEO for clients across digital platforms, from strategy to monthly reporting.',
    approach: [
      'Keyword research and competitor analysis to set each client’s strategy',
      'On-page and off-page SEO: content optimization and link building',
      'Performance analysis turned into client reports and next actions',
    ],
    results: [
      { label: 'Organic traffic increased within the first year, through better search visibility and keyword positions' },
      { label: 'SEO work aligned with each client’s wider business and marketing goals' },
    ],
  },
];

// Starting prices, shown as "From ₹X" on each Freelance card. Empty ones are hidden.
export const SERVICE_PRICES = {
  'SEO & Visibility Audit': '',
  'Monthly SEO Partnership': '',
  'AEO · GEO Readiness': '',
  'Content That Ranks': '',
};

// Real quotes, used with permission: { quote: '', name: '', role: 'Founder, Company' }
export const TESTIMONIALS = [];
