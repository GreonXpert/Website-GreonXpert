// src/data/companyDefaults.js
//
// Copy for the Company page, taken from the content brief "02 · Company page"
// (reviewed). Kept in one object so it can move to Website Settings → Company
// page later without touching the components. Mission uses Option A
// (Corporate Profile deck), the brief's recommended canonical version.

export const companyDefaults = () => ({
  seo: {
    metaTitle: 'About GreOn Xpert | Sustainability Intelligence from Kochi',
    metaDescription:
      'GreOn Xpert is a sustainability intelligence technology company in Kochi, India, combining carbon and ESG software, connected data and specialist advisory.',
    image: 'img:',
  },

  hero: {
    eyebrow: 'About GreOn Xpert',
    headline: 'We build the systems behind defensible sustainability decisions.',
    teaser:
      'GreOn Xpert is a sustainability intelligence technology company in Kochi, India, combining carbon and ESG software, connected data and specialist advisory.',
    primaryCta: { label: 'Talk to an expert', href: '/contact-us' },
    secondaryCta: { label: 'See selected work', href: '/projects' },
  },

  // GEO "Facts" box — keep identical on LinkedIn and Google Business Profile
  facts: [
    { label: 'Legal name', value: 'GreOn Xpert Private Limited' },
    { label: 'Incorporated', value: 'March 2025' },
    { label: 'Headquarters', value: 'Kochi, Kerala, India' },
    { label: 'Applications', value: 'Zero Carbon · ESGLink · Carbon Project OS' },
    { label: 'Recognition', value: 'DPIIT Startup India · Kerala Startup Mission' },
  ],

  // AEO block — "Who is GreOn Xpert?" (≈50 words)
  aeo: {
    question: 'Who is GreOn Xpert?',
    answer:
      'GreOn Xpert Private Limited is a sustainability intelligence technology company headquartered in Kochi, Kerala, India. It builds Zero Carbon, ESGLink and Carbon Project OS, and delivers through three connected parts: dedicated software, connected operational data and methodology-led specialist advisory, helping organisations measure, manage, disclose and improve sustainability performance.',
  },

  mission: {
    eyebrow: 'Our mission',
    headline: 'Make sustainability performance measurable, governable and useful.',
    statement:
      'To empower enterprises to measure, manage, disclose and improve sustainability performance through integrated intelligence, connected systems and advisory support.',
    supporting: 'Delivering connected sustainability intelligence from facility to boardroom.',
  },

  delivery: {
    eyebrow: 'How GreOn delivers',
    headline: 'Software. Connected data. Advisory.',
    cards: [
      { key: 'software', title: 'Software', text: 'Dedicated applications for carbon, ESG and climate-project intelligence.' },
      { key: 'data', title: 'Connected data', text: 'Operational monitoring inputs integrated with appropriate controls.' },
      { key: 'advisory', title: 'Advisory', text: 'Methodology-led technical work, implementation and readiness support.' },
    ],
    link: { label: 'Explore solutions', href: '/solutions' },
  },

  approach: {
    eyebrow: 'Our approach',
    headline: 'Assess. Plan. Deliver. Enable.',
    teaser: 'A simple, disciplined path — repeatable across every engagement.',
    steps: [
      { title: 'Assess', get: 'A clear current-state picture' },
      { title: 'Plan', get: 'A sequenced, costed plan' },
      { title: 'Deliver', get: 'Audit-ready, reusable outputs' },
      { title: 'Enable', get: 'Sustained capability, not one-off reports' },
    ],
  },

  values: {
    words: ['People', 'Data', 'Expertise', 'Impact'],
    teaser:
      'Technology is only part of the system. Connected data, specialist expertise and governed methodology complete it.',
  },

  journey: {
    eyebrow: 'Journey',
    headline: 'Our journey so far.',
    // Used only while no milestone is published in Admin → Journey.
    // Milestones as listed in the reviewed brief; confirm evidence before go-live.
    fallback: [
      { when: 'Mar 2024', title: 'Research and consulting begin', text: 'Sustainability research starts alongside consulting services.' },
      { when: 'Nov 2024', title: 'Research and development', text: 'Product research and development of the GreOn platform.' },
      { when: 'Mar 2025', title: 'GreOn Xpert Private Limited incorporated', text: 'The company is incorporated, headquartered in Kochi, Kerala.' },
      { when: 'Recognition', title: 'DPIIT — Startup India', text: 'Recognised as a startup under the Startup India programme.' },
      { when: 'Recognition', title: 'Kerala Startup Mission', text: 'Recognised by Kerala Startup Mission.' },
      { when: 'Launch', title: 'Zero Carbon, ESGLink and Carbon Project OS', text: 'Our applications for carbon, ESG and climate-project intelligence go live.' },
    ],
    maxVisible: 6,
  },

  team: {
    eyebrow: 'Leadership and team',
    headline: 'The people behind the work.',
    teaser: 'Software engineers, sustainability specialists and carbon-market practitioners in one team.',
  },

  advisors: {
    eyebrow: 'Advisory board',
    headline: 'Guided by experienced advisors.',
  },

  footprint: {
    eyebrow: 'Footprint and recognition',
    headline: 'Headquartered in Kochi. Working across regions.',
    teaser:
      'Our project and advisory experience spans India, the United Kingdom, East Africa, Laos, Mexico and other markets. Our office is our Kochi headquarters; other locations reflect project work.',
    regions: [
      { name: 'India', role: 'Headquarters', text: 'Inventories, reduction programmes, project structuring', lat: 9.98, lng: 76.28, hq: true },
      { name: 'United Kingdom', role: 'Project work', text: 'Compliance and reporting support', lat: 52.5, lng: -1.5 },
      { name: 'East Africa', role: 'Project work', text: 'Project documentation and verification-readiness', lat: -1.3, lng: 36.8 },
      { name: 'Laos', role: 'Project work', text: 'Feasibility and screening', lat: 19.9, lng: 102.5 },
      { name: 'Mexico', role: 'Project work', text: 'Feasibility and screening', lat: 23.6, lng: -102.5 },
    ],
    recognitionLabel: 'Recognised startup',
    recognitions: ['DPIIT (Startup India)', 'Kerala Startup Mission'],
    partnersLabel: 'Strategic partners',
    partners: ['Eco Defenders 360', 'Klimate Shield', 'Symmetrical Power Systems'],
  },

  // Corporate film — publish after music and footage rights are confirmed.
  film: {
    visible: false,
    headline: 'Integrated Sustainability Intelligence, in 94 seconds.',
    url: '',
    captionsUrl: '',
    transcript: '',
  },

  corporate: {
    eyebrow: 'Corporate information',
    legalName: 'GreOn Xpert Private Limited',
    address: 'Pallath Heights, FACT Road, Kalamassery, Kochi, Kerala 683104, India',
    email: '{{email}}',
    phone: '{{phone}}',
  },

  careers: {
    title: 'Work with GreOn',
    text: 'Build climate software and carbon expertise with a focused team.',
    link: { label: 'See careers', href: '/careers' },
  },

  closing: {
    headline: 'From data to defensible action.',
    primaryCta: { label: 'Book a demo', href: '/contact-us' },
    secondaryCta: { label: 'Talk to an expert', href: '/contact-us' },
  },
});

export default companyDefaults;
