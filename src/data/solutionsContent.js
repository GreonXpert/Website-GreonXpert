// src/data/solutionsContent.js
//
// Copy for the Solutions hub and the 13 detail pages, from the content brief
// "03 · Solutions (hub and detail pages)" (reviewed). The admin's Solution
// records decide which pages exist, their order and images; this file fills
// the fields the records do not hold yet (modules, deliverables, status pills,
// SEO). Move fields into the Solutions admin as the brief's §7 lists.

export const ACCENT = {
  'zero-carbon': '#10B981', // emerald
  esglink: '#2F5BEA', // cobalt
  'carbon-project-os': '#F59E0B', // amber
  'greon-connect': '#1AC99F', // brand teal
};

// Status pill colours — never green for Mapping-ready (brief §9)
export const PILL = {
  Active: { fg: '#047857', bg: '#ECFDF5', bd: '#A7F3D0' },
  'Mapping-ready': { fg: '#1D4ED8', bg: '#EFF6FF', bd: '#BFDBFE' },
  Illustrative: { fg: '#B45309', bg: '#FFFBEB', bd: '#FDE68A' },
  Configurable: { fg: '#475569', bg: '#F8FAFC', bd: '#CBD5E1' },
};

// Lifecycle phases for the services explorer (grouping is editorial — review).
export const PHASES = ['Measure', 'Manage', 'Decarbonise', 'Disclose'];

export const ENGAGEMENT_STEPS = ['Discovery', 'Boundary and data mapping', 'Configuration', 'First reporting cycle', 'Continuous improvement'];

export const hub = {
  seo: {
    metaTitle: 'Carbon, ESG & Climate Project Solutions | GreOn Xpert',
    metaDescription:
      'Find the right mix of software and specialist support for carbon accounting, ESG and BRSR disclosure, net-zero planning, climate projects and connected data.',
  },
  hero: {
    eyebrow: 'Solutions',
    headline: 'Software, connected data and expertise — one partner from assessment to disclosure.',
    teaser: 'Three specialist applications, a connected data layer and nine advisory services on one governed foundation.',
    primaryCta: { label: 'Book a demo', href: '/contact-us' },
    secondaryCta: { label: 'Find your starting point', href: '#finder' },
  },
  finder: {
    eyebrow: 'Solution finder',
    headline: 'Start from the challenge. Find the right capability.',
    rows: [
      { say: 'I need to calculate and manage our carbon footprint.', products: ['zero-carbon'], services: ['carbon-accounting'], button: 'Discuss carbon management' },
      { say: 'I need to prepare ESG or BRSR disclosures.', products: ['esglink'], services: ['esg-reporting'], button: 'Discuss ESG reporting' },
      { say: 'I need a net-zero pathway and reduction plan.', products: ['zero-carbon'], services: ['decarbonisation', 'green-energy'], button: 'Plan a roadmap' },
      { say: 'I am developing a carbon project or need digital MRV.', products: ['carbon-project-os'], services: ['carbon-project-development', 'carbon-credits'], button: 'Discuss a climate project' },
      { say: 'I need product or supply-chain emissions intelligence.', products: ['zero-carbon'], productNote: 'Products, Logistics', services: ['product-carbon-lca'], button: 'Discuss product carbon' },
      { say: 'I need better monitoring and operational data capture.', products: ['greon-connect'], services: ['iot-monitoring'], button: 'Discuss connected monitoring' },
    ],
  },
  software: { eyebrow: 'Software applications', headline: 'Three applications built for distinct decisions.' },
  infrastructure: {
    eyebrow: 'Infrastructure',
    headline: 'Operational data belongs in the picture.',
    note: 'Device specifications and availability are confirmed against site requirements.',
  },
  services: {
    eyebrow: 'Advisory services',
    headline: 'Technology connected to real-world execution.',
    teaser: 'Nine service areas covering the full sustainability lifecycle — Measure, Manage, Decarbonise, Disclose.',
  },
  standards: {
    eyebrow: 'Standards and frameworks',
    headline: 'The standards behind the work.',
    // Relationship per group — review before publishing (brief §10).
    groups: [
      { name: 'Carbon accounting', rel: ['Software', 'Advisory'], items: ['GHG Protocol', 'ISO 14064-1/2', 'ISO 14067', 'ISO 14083', 'ISO 14040/44', 'GLEC', 'PCAF'] },
      { name: 'ESG & disclosure', rel: ['Software', 'Advisory'], items: ['BRSR / BRSR Core', 'GRI', 'IFRS S1/S2', 'ESRS', 'SASB', 'CDP', 'TNFD'] },
      { name: 'Targets & crediting', rel: ['Methodology', 'Advisory'], items: ['SBTi', 'ISO 14068', 'Verra', 'Gold Standard', 'CDM tools', 'Article 6.4', 'ICVCM CCP', 'VCMI'] },
      { name: 'Regulatory context', rel: ['Readiness'], items: ['CBAM', 'India CCTS', 'EU ETS', 'UK ETS', 'EU CSRD', 'UK SECR', 'PPN 06/21', 'NGER'] },
    ],
    relDefs: {
      Software: 'Workflow alignment',
      Advisory: 'Advisory',
      Methodology: 'Applied in project work',
      Readiness: 'Compliance support',
    },
    note: 'Framework experience or support does not mean certification, accreditation, regulatory endorsement or registry partnership.',
  },
  industries: {
    eyebrow: 'Industries',
    headline: 'Different sectors. One discipline: evidence.',
    engagement: ['Healthcare', 'Media & broadcasting', 'Waste & bioconversion', 'Energy & power', 'Agriculture, forestry & land use', 'Security & professional services', 'Real estate & infrastructure', 'Education & institutions', 'Investment', 'Industrial operations'],
    capability: ['Logistics & transport'],
  },
  engagement: {
    eyebrow: 'How engagements start',
    headline: 'Start with a scoped pilot.',
    commercial: 'Annual platform subscription based on agreed scope, a one-time implementation fee and optional add-ons. Pricing follows scoping.',
    primaryCta: { label: 'Book a demo', href: '/contact-us' },
    secondaryCta: { label: 'Discuss a scope', href: '/contact-us' },
  },
};

/* ── detail content per record key ──────────────────────────────────────── */
export const details = {
  'zero-carbon': {
    name: 'Zero Carbon', kind: 'Software', visual: 'carbon',
    hook: 'The carbon operating system for enterprises.',
    tagline: 'Measure carbon. Manage action. Report with confidence.',
    summary: 'Measure Scope 1–3 emissions, govern activity evidence, track reduction initiatives and prepare controlled carbon outputs.',
    problem: 'A report is an output — the system is the capability.',
    modules: [
      { code: 'M1', title: 'Inventory', line: 'Governed Scope 1–3 inventory from boundary to reviewed output.' },
      { code: 'M2', title: 'Projects', line: 'Monitor reduction initiatives inside your carbon programme.' },
      { code: 'M3', title: 'Net Zero', line: 'Targets, pathways and carbon budgets against actuals.' },
      { code: 'M4', title: 'Products', line: 'Product carbon footprints and hotspots (ISO 14067-oriented).' },
      { code: 'M5', title: 'Logistics', line: 'Freight and transport emissions (ISO 14083 / GLEC-oriented).' },
    ],
    plus: 'Emission-factor versioning, evidence trail, data-quality tiers, AI-assisted insight (people approve).',
    standards: ['GHG Protocol', 'ISO 14064-1', 'ISO 14067', 'ISO 14083', 'GLEC'],
    related: ['carbon-accounting', 'decarbonisation', 'product-carbon-lca'],
    seo: { title: 'Zero Carbon: Scope 1–3 Carbon Accounting | GreOn Xpert', description: 'Govern Scope 1–3 inventories, emission factors, evidence, net-zero targets, product and logistics carbon in one enterprise carbon system.' },
  },
  esglink: {
    name: 'ESGLink', kind: 'Software', visual: 'esg',
    hook: 'One ESG data foundation. Multiple disclosure pathways.',
    tagline: 'Define the metric once. Map it to every relevant framework.',
    summary: 'Define the metric once. Map it to every relevant framework.',
    problem: 'The issue is not effort — it is governance.',
    pills: [{ label: 'BRSRLink', status: 'Active' }, { label: 'GRILink', status: 'Mapping-ready' }, { label: 'ISSBLink', status: 'Mapping-ready' }],
    modules: [
      { title: 'ESGLink Core', line: 'Metrics, formulas, validation, evidence, approvals, period locks, audit trail.' },
      { title: 'ESGLink Disclose', line: 'Framework workspaces, narratives, readiness tracking.' },
      { title: 'BRSRLink', status: 'Active', line: 'Sections A, B and C, ownership, review and locked approval.' },
      { title: 'GRILink', status: 'Mapping-ready', line: '' },
      { title: 'ISSBLink (IFRS S1/S2)', status: 'Mapping-ready', line: '' },
    ],
    tags: ['BRSR', 'GRI', 'IFRS S1/S2'],
    standards: ['BRSR / BRSR Core', 'GRI', 'IFRS S1/S2'],
    related: ['esg-reporting'],
    seo: { title: 'ESGLink: ESG Data Governance & BRSR Disclosure | GreOn Xpert', description: 'One ESG data foundation with evidence, approvals and audit trail. BRSRLink active; GRI and ISSB mapping-ready.' },
  },
  'carbon-project-os': {
    name: 'Carbon Project OS', kind: 'Software', visual: 'project', illustrative: true,
    hook: 'Design. Quantify. Monitor. Verification-ready.',
    tagline: 'Methodology-led workflows. Governed evidence. Verification readiness.',
    summary: 'Methodology-led workspaces for climate-project developers.',
    problem: 'Projects need defensible baselines and monitoring.',
    pills: [{ label: 'Interface concept', status: 'Illustrative' }],
    modules: [
      { title: 'Programme & methodology', line: '' },
      { title: 'Project design & baseline', line: '' },
      { title: 'GHG quantification', line: 'Baseline, project and leakage.' },
      { title: 'Multi-source dMRV', line: 'Field, IoT, API and geospatial.' },
      { title: 'Evidence & QA/QC', line: '' },
      { title: 'Verification readiness', line: 'Not an assurance outcome.' },
    ],
    standards: ['Verra', 'Gold Standard', 'CDM tools', 'Article 6.4'],
    related: ['carbon-project-development', 'carbon-credits'],
    seo: { title: 'Carbon Project OS: Climate Project dMRV | GreOn Xpert', description: 'Methodology-led design, GHG quantification, digital MRV and evidence QA/QC for climate-project developers.' },
  },
  'greon-connect': {
    name: 'GreOn Connect', kind: 'Hardware', visual: 'connect',
    hook: 'Intelligence begins at the source.',
    tagline: 'Connect operations. Govern data. Enable action.',
    summary: 'Connect meter, utility, ERP, fleet, supplier and document inputs to governed workflows.',
    problem: 'Operational data belongs in the picture — sources are configured per client; not every source connects automatically or in real time.',
    pills: [{ label: 'Configured per client', status: 'Configurable' }],
    modules: [
      { title: 'Smart meters & IoT', line: '' },
      { title: 'ERP & finance exports', line: '' },
      { title: 'Energy & BMS', line: '' },
      { title: 'Fleet, fuel & travel', line: '' },
      { title: 'Procurement & supplier inputs', line: '' },
      { title: 'Manual records and CSV', line: '' },
    ],
    plus: 'Hardware: GreOn Connect gateway, GreOn Meter (specifications on request).',
    related: ['iot-monitoring', 'energy-efficiency'],
    seo: { title: 'GreOn Connect: Sustainability Data & Monitoring | GreOn Xpert', description: 'Connect meter, utility, ERP, fleet, supplier and document inputs to governed carbon and ESG workflows.' },
  },

  // services
  'carbon-accounting': { n: '01', phase: 'Measure', name: 'Carbon Accounting & GHG Inventory', hook: 'Know what your emissions numbers mean — and where they come from.', problem: 'Fragmented records and inconsistent factors undermine confidence.', deliverables: ['Boundary and source inventory', 'Scope 1–3 inventory', 'Evidence and QA documentation'], product: 'zero-carbon' },
  'esg-reporting': { n: '02', phase: 'Disclose', name: 'ESG & Sustainability Reporting', hook: 'Replace fragmented disclosures with governed evidence.', problem: 'Ownership and sign-offs spread across departments.', deliverables: ['Materiality and requirement mapping', 'ESG evidence register', 'Framework-oriented draft disclosures'], product: 'esglink' },
  decarbonisation: { n: '03', phase: 'Decarbonise', name: 'Decarbonisation & Net-Zero Strategy', hook: 'Move from an emissions baseline to a costed delivery plan.', problem: 'Targets without owners or investment paths stall.', deliverables: ['Abatement options', 'Scenario pathways', 'Phased roadmap (target approval not implied)'], product: 'zero-carbon' },
  'carbon-project-development': { n: '04', phase: 'Manage', name: 'Carbon Project Development', hook: 'Methodology-led development from feasibility to MRV readiness.', problem: 'Projects need defensible baselines and monitoring.', deliverables: ['Feasibility screening', 'Methodology and baseline assessment', 'PDD and monitoring-plan support'], product: 'carbon-project-os' },
  'carbon-credits': { n: '05', phase: 'Manage', name: 'Carbon Credits & Carbon-Market Advisory', hook: 'Understand the pathway before making the carbon-credit claim.', problem: 'Credit quality depends on methodology and documentation.', deliverables: ['Programme options', 'Integrity review', 'Registry workflow support (approval is external)'], product: 'carbon-project-os' },
  'green-energy': { n: '06', phase: 'Decarbonise', name: 'Green Energy & Renewable Transition', hook: 'Translate clean-power objectives into feasible procurement decisions.', problem: 'Sourcing routes differ by site, tariff and rules.', deliverables: ['Demand profile', 'PPA, open-access and REC options', 'Scope 2 implications'], product: 'zero-carbon' },
  'energy-efficiency': { n: '07', phase: 'Decarbonise', name: 'Energy Efficiency & Sustainable Building', hook: 'Find the operational levers behind energy and building emissions.', problem: 'Losses are hidden until systems are examined together.', deliverables: ['Energy baseline', 'Prioritised measures', 'Certification-readiness support'], product: 'greon-connect' },
  'product-carbon-lca': { n: '08', phase: 'Measure', name: 'Product Carbon, LCA & Supply-Chain', hook: 'Make product and value-chain emissions decision-useful.', problem: 'Supplier data gaps and boundary choices limit footprints.', deliverables: ['Product boundary', 'Life-cycle footprint', 'Hotspot analysis'], product: 'zero-carbon' },
  'iot-monitoring': { n: '09', phase: 'Manage', name: 'IoT, Monitoring & Data Infrastructure', hook: 'Bring source-level operational data closer to carbon and ESG reporting.', problem: 'Manual transfers weaken timeliness and evidence.', deliverables: ['Site assessment', 'Connector architecture', 'Data-validation design'], product: 'greon-connect' },
};

/** Merge an admin record with the brief content for its key. */
export function enrich(rec) {
  const d = details[rec.key] || {};
  const name = d.name || (Array.isArray(rec.title) && rec.title.filter(Boolean).join(' ')) || rec.tag || rec.key;
  const isService = rec.kind === 'Service';
  return {
    ...rec,
    ...d,
    name,
    kind: rec.kind || d.kind,
    hook: d.hook || rec.hook || rec.short || '',
    // records' short text often just repeats the name — skip it then
    summary: d.summary || [rec.short, rec.description].find((t) => t && t.trim() !== name) || '',
    accent: ACCENT[rec.key] || (isService ? '#1AC99F' : rec.primaryColor || '#1AC99F'),
    lead: isService ? { label: 'Discuss a scope', href: '/contact-us' } : { label: 'Book a demo', href: '/contact-us' },
    standards: d.standards || rec.alignedWith || [],
    seo: d.seo || { title: `${name} | GreOn Xpert`, description: d.problem && d.deliverables ? `${d.problem} ${d.deliverables[0]} and ${d.deliverables[1].toLowerCase()}.` : rec.short || '' },
  };
}
