// src/data/homeDefaults.js
//
// Default Home page copy, taken from the "01 · Home page" content brief
// (incl. reviewer comments). Used when no HomePage document exists yet and by
// the seed script. Copy of backend utils/website/homeDefaults.js — keep in sync.

const SECTION_IDS = [
  ['hero', 'Hero'],
  ['recognition', 'Recognition strip'],
  ['problem', 'The problem'],
  ['ecosystem', 'Three applications'],
  ['showcase', 'Product showcase'],
  ['connect', 'GreOn Connect'],
  ['advisory', 'Advisory services'],
  ['finder', 'Solution finder'],
  ['work', 'Selected work'],
  ['standards', 'Standards & frameworks'],
  ['insights', 'Insights'],
  ['testimonials', 'Testimonials'],
  ['why', 'Why GreOn Xpert + closing CTA'],
];

const homeDefaults = () => ({
  key: 'home',
  seo: {
    metaTitle: 'GreOn Xpert — Carbon, ESG & Climate-Project Intelligence',
    metaDescription:
      'Measure emissions, govern ESG disclosures and develop climate projects with connected software, operational data and specialist expertise.',
  },
  sections: SECTION_IDS.map(([id, label], i) => ({ id, label, visible: true, order: i })),
  hero: {
    eyebrow: 'INTEGRATED SUSTAINABILITY INTELLIGENCE',
    headline: 'From sustainability data to defensible action.',
    teaser:
      'Connected software, operational data and specialist expertise for carbon management, ESG governance and climate projects.',
    primaryCta: { label: 'Book a demo', href: '/contact-us' },
    secondaryCta: { label: 'Explore the platform', href: '/solutions' },
    film: { label: 'Watch our film', duration: '1:34', url: '', captionsUrl: '', visible: true },
    visual: 'ecosystem',
    chartLabel: 'Illustrative data',
  },
  proofStats: [
    { value: '6+', label: 'countries', definition: '', source: '', verifiedAt: null, status: 'draft', visible: true },
    { value: '12+', label: 'sector domains', definition: '', source: '', verifiedAt: null, status: 'draft', visible: true },
    { value: '3', label: 'specialist applications', definition: '', source: '', verifiedAt: null, status: 'draft', visible: true },
    { value: '9', label: 'service areas', definition: '', source: '', verifiedAt: null, status: 'draft', visible: true },
  ],
  recognition: {
    headline: 'Designing the future of Sustainability',
    teaser:
      'Powerful SaaS solutions accelerating your climate and compliance journey. Turn complex data into measurable action with our integrated platforms for real-time emissions management and automated ESG reporting.',
    label: 'Recognised by',
    partnersLabel: 'Strategic Partners',
    line: 'Selected engagements in India, the UK, East Africa, Laos and Mexico',
    linkHref: '/projects',
    showLogos: true,
  },
  problem: {
    eyebrow: 'THE SUSTAINABILITY INTELLIGENCE PROBLEM',
    headline: 'Your sustainability data is everywhere. Your decisions shouldn’t be.',
    teaser:
      'Utility bills, ERP exports, supplier questionnaires, spreadsheets and e-mail approvals — each owned by a different team. GreOn captures each record with its source, validates it, links evidence and records approval.',
    sources: ['Utility & fuel', 'ERP & finance', 'Suppliers', 'Field & IoT', 'ESG spreadsheets'],
    outputs: ['Carbon intelligence', 'ESG disclosures', 'Reduction pathways', 'Climate project records'],
    link: { label: 'See how the platform works', href: '/solutions' },
    aeo: {
      question: 'What is integrated sustainability intelligence?',
      answer:
        'Integrated sustainability intelligence is software, connected operational data and specialist advisory working on one governed data foundation. Every activity record keeps its source, evidence and approval, so carbon accounts, ESG disclosures and climate-project records can be traced, defended and improved from one system.',
    },
    evidence: {
      value: '7%',
      text: 'Only 7% of large companies measure their emissions comprehensively across Scopes 1, 2 and 3, down from 10% in 2023.',
      sourceLabel: 'BCG & CO2 AI Climate Survey 2025 (n = 1,924)',
      sourceUrl: '', // TODO(content): paste the BCG survey link in admin before publishing
      publishedAt: new Date('2025-01-01'),
      reviewedAt: new Date('2026-11-27'),
      visible: true,
    },
  },
  ecosystem: {
    eyebrow: 'THE ECOSYSTEM',
    headline: 'Three specialist applications. One governed foundation.',
    teaser: 'Software for carbon, ESG and climate projects — connected to operational data and specialist delivery.',
  },
  showcase: {
    eyebrow: 'THE SOFTWARE',
    headline: 'Real software, built for governed work.',
    teaser: 'Every reported number can be traced to its activity data, factor, calculation, reviewer and approver.',
    caption:
      'Interfaces shown with demonstration data. Carbon Project OS imagery is an illustrative interface concept.',
  },
  connect: {
    eyebrow: 'GREON CONNECT',
    headline: 'Connect operations. Govern data. Enable action.',
    teaser:
      'Meters, ERP exports, utility and fleet data, supplier inputs and documents become validated activity records with their source attached.',
    flow: ['Capture', 'Validate', 'Govern', 'Analyse', 'Act'],
    note:
      'Frequency and native connectivity depend on the device, source system and client configuration. Not every source connects automatically or in real time.',
    link: { label: 'Explore GreOn Connect', href: '/solutions/greon-connect' },
    solutionKey: 'greon-connect',
  },
  advisory: {
    eyebrow: 'GREON ADVISORY',
    headline: 'Technology connected to real-world execution.',
    teaser:
      'Our specialists take work from baseline to documentation, implementation and verification-readiness — and keep it continuous between cycles.',
    steps: ['Assess', 'Plan', 'Deliver', 'Enable'],
    link: { label: 'Explore all services', href: '/solutions#services' },
  },
  finder: {
    headline: 'Where are you starting from?',
    teaser: 'Choose the statement closest to your situation.',
    items: [
      { statement: 'I need to calculate and manage our carbon footprint.', productKey: 'zero-carbon', serviceKey: 'carbon-accounting', ctaLabel: 'Discuss carbon management', ctaHref: '/contact-us', links: [] },
      { statement: 'I need to prepare ESG or BRSR disclosures.', productKey: 'esglink', serviceKey: 'esg-reporting', ctaLabel: 'Discuss ESG reporting', ctaHref: '/contact-us', links: [] },
      { statement: 'I need a net-zero pathway and reduction plan.', productKey: 'zero-carbon', serviceKey: 'decarbonisation', ctaLabel: 'Discuss your net-zero pathway', ctaHref: '/contact-us', links: [] },
      { statement: 'I am developing a carbon project or need digital MRV.', productKey: 'carbon-project-os', serviceKey: 'carbon-project-development', ctaLabel: 'Discuss your climate project', ctaHref: '/contact-us', links: [] },
      { statement: 'I need product or supply-chain emissions intelligence.', productKey: 'zero-carbon', serviceKey: 'product-carbon-lca', ctaLabel: 'Discuss product carbon', ctaHref: '/contact-us', links: [] },
      { statement: 'I need better monitoring and operational data capture.', productKey: 'greon-connect', serviceKey: 'iot-monitoring', ctaLabel: 'Discuss data capture', ctaHref: '/contact-us', links: [] },
      {
        statement: 'I have a specific regulation to meet: BRSR Core, CCTS, CBAM or ESRS.',
        productKey: '', serviceKey: '', ctaLabel: 'Discuss your requirement', ctaHref: '/contact-us',
        links: [
          { label: 'BRSR Core', href: '/solutions#standards' },
          { label: 'India CCTS', href: '/solutions#standards' },
          { label: 'CBAM', href: '/solutions#standards' },
          { label: 'ESRS', href: '/solutions#standards' },
        ],
      },
      { statement: 'I want to cut energy use or move to renewable energy.', productKey: 'greon-connect', serviceKey: 'green-energy', ctaLabel: 'Discuss your energy transition', ctaHref: '/contact-us', links: [] },
    ],
  },
  work: {
    eyebrow: 'EXPERIENCE & SELECTED WORK',
    headline: 'Representative engagements across the lifecycle.',
    teaser:
      'Inventories, reduction programmes, feasibility screening, project documentation and MRV support — each described by our role and the stage reached.',
    note:
      'Engagement summaries describe the work performed and the stage reached. They do not state registration, validation, verification, credit issuance or realised reductions.',
    link: { label: 'Explore selected work', href: '/projects' },
  },
  standards: {
    eyebrow: 'STANDARDS & FRAMEWORK INTELLIGENCE',
    headline: 'Built around the frameworks that matter — described precisely.',
    teaser:
      'Accounting, disclosure, target-setting, crediting and regulatory frameworks — and how we work with each: in software workflows, advisory, methodology application or readiness support.',
    note:
      'Frameworks our platform methods align with or our advisory covers. Standards are applied or supported; certification, validation and verification are carried out by independent bodies.',
    link: { label: 'All standards we work with', href: '/solutions#standards' },
  },
  insights: {
    eyebrow: 'INSIGHTS',
    headline: 'Perspectives from the GreOn team.',
    teaser: 'Short, practical reads on carbon data, ESG governance and climate projects.',
    minCount: 3,
    link: { label: 'Read all insights', href: '/sustainability-stories' },
  },
  why: {
    headline: 'Software, connected data and expertise — working as one.',
    teaser: 'Most organisations buy a tool, hire a consultant and build spreadsheets in between. GreOn closes that gap.',
    points: [
      { title: 'Integrated applications, not isolated spreadsheets', line: 'Carbon, ESG and climate-project work share one governed data foundation.' },
      { title: 'Connected operational data', line: 'Meters, ERP and supplier inputs arrive as validated activity records.' },
      { title: 'Evidence and workflow governance', line: 'Every number keeps its source, reviewer and approver.' },
      { title: 'Methodology-led climate projects', line: 'Design and documentation follow the applicable methodology from day one.' },
      { title: 'Carbon and ESG domain expertise', line: 'Specialists who have delivered inventories, disclosures and project documentation.' },
      { title: 'Continuity from baseline to improvement', line: 'Support continues between reporting cycles, not just at year-end.' },
    ],
  },
  closing: {
    headline: 'Turn sustainability complexity into defensible action.',
    teaser: 'Explore how GreOn can support your organisation, operations or next climate project.',
    primaryCta: { label: 'Request a demo', href: '/contact-us' },
    secondaryCta: { label: 'Talk to our team', href: '/contact-us' },
  },
  testimonials: { headline: 'What clients say', minCount: 3 },
});

export { homeDefaults, SECTION_IDS };
