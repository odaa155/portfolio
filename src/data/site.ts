// All the text on the site lives here. Edit this file to change content.

const waText = "Hi Mahmoud, I saw your portfolio and I'd like to talk about growing my brand.";

export const site = {
  name: 'Mahmoud Bedier',
  role: 'Media Buyer × AI Builder',
  title: 'Mahmoud Bedier — Performance Marketer & AI Builder',
  description:
    'Performance marketing manager based in Jeddah. $15M+ in ad spend managed at 8× ROAS across KSA, the UAE, Egypt, Europe and the US — plus AI agents and AI motion built for brands.',
  url: 'https://mahmoudbedier.com',
  phoneDisplay: '+966 537 120 807',
  phoneHref: 'tel:+966537120807',
  whatsapp: `https://wa.me/966537120807?text=${encodeURIComponent(waText)}`,
  linkedin: 'https://linkedin.com/in/mahmoud-mostafa-bedier',
  location: 'Jeddah, Saudi Arabia',
  coords: ['21.4858° N', '39.1925° E'],
};

export const nav = [
  { href: '#profile', label: 'Profile' },
  { href: '#numbers', label: 'Numbers' },
  { href: '#work', label: 'Work' },
  { href: '#agents', label: 'AI Agents' },
  { href: '#motion', label: 'AI Motion' },
  { href: '#contact', label: 'Contact' },
];

export const heroStats = [
  { value: '8×', label: 'ROAS' },
  { value: '$15M+', label: 'Spend' },
  { value: '09', label: 'Years' },
];

export const profile = {
  lead: 'I run paid media like a marksman, not a gambler.',
  body:
    'For nine years I have turned ad budgets into revenue for fashion, coffee, real-estate and app brands across Saudi Arabia, the UAE, Egypt, Europe and the United States. Tracking first. Creative second. Scale last. Now I build AI agents that do the heavy lifting.',
  facts: [
    { k: 'Base', v: 'Jeddah, Saudi Arabia' },
    { k: 'Markets', v: 'KSA · UAE · Egypt · EU · USA' },
    { k: 'Languages', v: 'Arabic · English' },
    { k: 'Now', v: 'Performance Marketing Manager, SAN International' },
  ],
};

// `count` is the number that animates. Leave it out for values that should not count up.
export const numbers = [
  { prefix: '$', count: 15, suffix: 'M+', label: 'Lifetime ad spend managed' },
  { prefix: '', count: 8, suffix: '×', label: 'Blended ROAS across engagements' },
  { prefix: 'SAR ', count: 100, suffix: 'M+', label: 'Revenue for one brand in a single year' },
  { prefix: 'SAR ', text: '800K → 7M', suffix: '', label: 'Monthly revenue, one brand scaled' },
  { prefix: '', count: 26, suffix: '×', label: 'ROAS at a $1.50 CPA, best dropshipping product' },
  { prefix: 'SAR ', count: 0.3, decimals: 2, suffix: '', label: 'Cost per app install in Saudi Arabia' },
];

// Company logos. Files live in /public/logos.
// `plate` is the tile behind the logo: 'light' for dark artwork, 'dark' for white artwork,
// or any CSS colour when the logo ships with its own background.
// To add one: drop the file in /public/logos, add a line here, then use its key as `logo` below.
export const logos: Record<string, { file: string; plate: string; w: number; h: number }> = {
  san: { file: 'san-international.webp', plate: 'dark', w: 309, h: 280 },
  sevenGram: { file: '7-gram.webp', plate: 'light', w: 209, h: 280 },
  pioneers: { file: 'pioneers-now.webp', plate: 'light', w: 178, h: 42 },
  sahm: { file: 'sahm.webp', plate: '#231f20', w: 480, h: 153 },
  sedra: { file: 'sedra-media.webp', plate: 'dark', w: 480, h: 106 },
  kulud: { file: 'kulud-pharmacy.webp', plate: 'light', w: 467, h: 280 },
  cleopatra: { file: 'new-cleopatra-clinic.webp', plate: 'light', w: 281, h: 280 },
  gharbi: { file: 'al-gharbi-spices.webp', plate: 'light', w: 187, h: 280 },
  ammari: { file: 'al-ammari-gold.webp', plate: 'light', w: 264, h: 280 },
  circle: { file: 'circle-academy.webp', plate: 'light', w: 199, h: 280 },
  dreat: { file: 'dreat-cafe.webp', plate: 'light', w: 475, h: 280 },
};

// `logo` is a key from `logos` above. Leave it empty to show the company name as text.
export const cases = [
  {
    company: 'SAN International',
    logo: 'san',
    role: 'Performance Marketing Manager',
    period: 'Dec 2025 — Present',
    place: 'Jeddah, KSA',
    sector: 'Fashion & apparel retail',
    metric: '9×',
    metricLabel: 'average ROAS on a $600K+ monthly budget',
    points: [
      'SAR 120M+ in annual sales overseen.',
      'Fixed long-standing attribution and conversion duplication across Meta, Google, TikTok and Snapchat.',
      'Built a testing framework and AI creative pipelines to scale testing volume.',
    ],
    tags: ['Meta', 'Google', 'TikTok', 'Snapchat'],
  },
  {
    company: '7 Gram Cafe & Coffee Roasting',
    logo: 'sevenGram',
    role: 'Performance Marketing Manager',
    period: '2024 — Dec 2025',
    place: 'Al Khobar, KSA',
    sector: 'Specialty coffee, retail & online ordering',
    metric: '5×',
    metricLabel: 'monthly online revenue, SAR 300K → 1.5M',
    points: [
      'ROAS lifted from 2.7 to 4.9 while cost per purchase fell 30%.',
      '+70% in-store sales through integrated offline and digital activations.',
      'Owned every below-the-line campaign alongside paid media.',
    ],
    tags: ['Meta', 'Google', 'TikTok', 'Snapchat', 'BTL'],
  },
  {
    company: 'Pioneers Now',
    logo: 'pioneers',
    role: 'Performance Marketing Manager',
    period: 'Aug 2023 — Sep 2024',
    place: 'Cairo · GCC clients',
    sector: 'Agency, 20+ e-commerce & dropshipping brands',
    metric: '26×',
    metricLabel: 'ROAS at a $1.50 cost per order',
    points: [
      'Ran 20+ clients at once with SAR 500K+ a month in ad spend.',
      '9× to 25× ROAS held for established brands on TikTok, Snapchat, Meta and Google.',
      'Built a winning-product discovery system and live Looker Studio reporting.',
    ],
    tags: ['TikTok', 'Snapchat', 'Meta', 'Google', 'Looker Studio'],
  },
  {
    company: 'Sahm',
    logo: 'sahm',
    role: 'Performance Marketing Manager',
    period: 'Mar 2023 — Dec 2023',
    place: 'Saudi Arabia',
    sector: 'Food-ordering mobile app',
    metric: 'SAR 0.30',
    metricLabel: 'cost per app install on Google Ads',
    points: [
      'Implemented the full attribution stack: AppsFlyer, Firebase and every in-app event.',
      'Built a UGC video framework feeding paid and organic content.',
      'Hired and onboarded the marketing team.',
    ],
    tags: ['Google Ads', 'AppsFlyer', 'Firebase', 'Apple Search Ads'],
  },
  {
    company: 'Run Up',
    logo: '',
    role: 'Senior Media Buyer',
    period: 'Jan 2023 — Jan 2024',
    place: 'GCC',
    sector: 'E-commerce & dropshipping operator',
    metric: '9–25×',
    metricLabel: 'ROAS on scaling products',
    points: [
      'Managed SAR 500K+ a month across TikTok, Snapchat, Meta and Google.',
      'Built the product launch workflow from research to scale.',
      'Per-product reporting, ad copy and landing pages for every launch.',
    ],
    tags: ['TikTok', 'Snapchat', 'Meta', 'Google'],
  },
  {
    company: 'Kayan Real Estate',
    logo: '',
    role: 'Senior Media Buyer',
    period: 'Dec 2022 — Apr 2023',
    place: 'Egypt · GCC',
    sector: 'Real-estate brokerage',
    metric: '$0.47',
    metricLabel: 'cost per lead on resale, $2.28 on primary',
    points: [
      'Campaigns across Google, Meta, Instagram, Snapchat and TikTok.',
      'Lead flow wired into Flash Lead CRM with Zapier automation.',
      'Co-designed the marketing plan and team workflow.',
    ],
    tags: ['Google', 'Meta', 'Snapchat', 'TikTok', 'Zapier'],
  },
  {
    company: 'Kulud Pharmacy',
    logo: 'kulud',
    role: 'Media Buyer',
    period: 'Part-time · Remote',
    place: 'Qatar',
    sector: 'Pharmacy mobile app, market leader',
    metric: 'QAR 750K+',
    metricLabel: 'app revenue, QAR 500K+ gross profit',
    points: [
      'Grew app revenue through install and in-app purchase campaigns.',
      'Set up the mobile analytics stack behind every decision.',
    ],
    tags: ['App campaigns', 'Mobile analytics'],
  },
  {
    company: 'New Cleopatra Clinic',
    logo: 'cleopatra',
    role: 'Media Buyer',
    period: 'Freelance',
    place: 'Egypt',
    sector: 'Medical & aesthetic clinic',
    metric: '22.7%',
    metricLabel: 'inquiry-to-booking rate, 191+ bookings from 840 inquiries',
    points: [
      'Paired an influencer campaign with paid ads to build trust.',
      'Three service lines advertised with zero policy rejections.',
    ],
    tags: ['Meta', 'Influencers', 'Lead gen'],
  },
  {
    company: 'Sedra Media',
    logo: 'sedra',
    role: 'Senior Marketing Specialist',
    period: 'Jun 2021 — Dec 2022',
    place: 'Cairo, Egypt',
    sector: 'Full-service marketing agency',
    metric: '5',
    metricLabel: 'ad platforms run for every client',
    points: [
      'Hired and led the marketing department: designers, creators, moderators and media buyers.',
      'Built the agency influencer network and ManyChat lead-capture flows.',
    ],
    tags: ['Meta', 'Google', 'TikTok', 'Snapchat', 'LinkedIn'],
  },
];

// Brands shown in the moving strip. `logo` is a key from `logos` (empty = name as text).
export const brands = [
  { name: 'SAN International', logo: 'san' },
  { name: '7 Gram Cafe', logo: 'sevenGram' },
  { name: 'Pioneers Now', logo: 'pioneers' },
  { name: 'Sahm', logo: 'sahm' },
  { name: 'Run Up', logo: '' },
  { name: 'Kayan Real Estate', logo: '' },
  { name: 'Sedra Media', logo: 'sedra' },
  { name: 'Kulud Pharmacy', logo: 'kulud' },
  { name: 'New Cleopatra Clinic', logo: 'cleopatra' },
  { name: 'Al Gharbi Spices', logo: 'gharbi' },
  { name: 'Alreef Alnajdi Honey', logo: '' },
  { name: 'Al Ammari Gold & Jewellery', logo: 'ammari' },
  { name: 'Al Agayeb Oil', logo: '' },
  { name: 'Reefi', logo: '' },
  { name: 'Bloss', logo: '' },
  { name: 'Dreat Cafe', logo: 'dreat' },
  { name: 'Circle Academy', logo: 'circle' },
];

export const arsenal = [
  {
    title: 'Paid media',
    items: ['Meta Ads', 'Google Ads', 'TikTok Ads', 'Snapchat Ads', 'Apple Search Ads', 'LinkedIn Ads', 'X Ads'],
  },
  {
    title: 'Tracking & analytics',
    items: ['GA4', 'Google Tag Manager', 'Looker Studio', 'AppsFlyer', 'Adjust', 'Firebase', 'SegmentStream', 'BigQuery', 'Mixpanel', 'Clarity', 'Hotjar'],
  },
  {
    title: 'E-commerce',
    items: ['Shopify', 'Salla', 'Zid', 'YouCan', 'Easy Orders', 'WordPress'],
  },
  {
    title: 'Strategy & ops',
    items: ['Full-funnel strategy', 'Attribution modelling', 'CRO', 'MMP setup', 'AI creative production', 'Team leadership & hiring', 'Offline + online campaigns'],
  },
];

export const agents = [
  {
    name: 'Google Ads Planner',
    for: 'MENA e-commerce',
    does: 'Turns a brand brief into a full Search and Performance Max plan: campaign structure, themed keywords, character-checked Arabic ad copy and Editor-ready upload sheets.',
    input: 'brand brief + site URL',
    output: 'multi-sheet Google Ads workbook',
  },
  {
    name: 'Saudi Product Marketer',
    for: 'Saudi e-commerce',
    does: 'From one product to a complete Arabic selling kit: selling points, pain points, customer profile, Meta captions, headlines, landing-page copy and offers.',
    input: 'one product',
    output: 'full marketing workbook',
  },
  {
    name: 'SKU Performance Reporter',
    for: 'Snapchat Ads',
    does: 'Reads a raw ads export and ships a leadership-ready PDF that ranks the best and worst products, merged across setups and priced in SAR.',
    input: 'ads export (.xlsx)',
    output: 'ranked SKU report (PDF)',
  },
  {
    name: 'Qualified-Lead Copywriter',
    for: 'Meta lead generation',
    does: 'Reads a brief or price list and writes captions, headlines and descriptions built to attract qualified leads and repel the rest, plus lead-form questions.',
    input: 'brief, deck or price list',
    output: '5 captions · 5 headlines · lead form',
  },
  {
    name: 'Creative Namer',
    for: 'Ad accounts',
    does: 'Watches every ad video, detects the marketing angle from the voiceover and visuals, then renames the files so creatives are easy to tell apart.',
    input: 'folder of ad videos',
    output: 'files named by angle',
  },
  {
    name: 'AI Creative Pipeline',
    for: 'Creative testing',
    does: 'Generates and iterates ad creatives at testing volume, so fatigue drops and winners are found faster.',
    input: 'product + winning angles',
    output: 'batches of ad creatives',
  },
];

// Videos in /public/motion. Replace these files with your own work any time.
export const motion = [
  { src: '/motion/motion-01.mp4', poster: '/motion/motion-01.webp', title: 'Coffee, poured', tag: 'AI video' },
  { src: '/motion/motion-02.mp4', poster: '/motion/motion-02.webp', title: 'Liquid & light', tag: 'AI video' },
  { src: '/motion/motion-03.mp4', poster: '/motion/motion-03.webp', title: 'Gold on silk', tag: 'AI video' },
];
