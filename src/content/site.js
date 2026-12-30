// src/content/site.js — default text, icons, images and links: Menu, footer and shared text.
// The admin panel (Website → Pages) can change every value here. Add a key and
// it gets an editor automatically (see src/site/manifest.js). Markers: icon:, color:, img:.

const data = {
  brand: { name: 'GreOn Xpert', logo: 'img:/brand/logo.png' },
  seo: {
    title: 'GreOn Xpert - Carbon, ESG & Climate-Project Intelligence',
    description: 'Measure emissions, govern ESG disclosures and develop climate projects with connected software, operational data and specialist expertise.',
    shareImage: 'img:/logo512.png',
    tabIcon: 'img:/favicon.ico',
  },
  // Used everywhere as {{company}}, {{address}}, {{phone}}, {{email}}.
  contact: {
    company: 'Greon Xpert Pvt Ltd',
    address: 'Door No. 230/A6, Pallath Heights, Fact Road, Kalamassery, Kanayannur, Ernakulam 683104',
    phone: '+91 98460 70403',
    email: 'info@greonxpert.com',
  },
  labels: {
    hero: 'Top',
    why: 'Why GreOn',
    work: 'Selected work',
    corporate: 'Company info',
    delivery: 'How we deliver',
    advisors: 'Advisors',
    advisory: 'Advisory',
    insights: 'Insights',
    footprint: 'Footprint',
    closing: 'Get in touch',
    recognition: 'Recognition',
    },
  sectionNav: { pageSectionsAria: 'Page sections' },
  quickLinks: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/company' },
    { label: 'Services', to: '/solutions' },
    { label: 'Careers', to: '/careers' },
    { label: 'Contact', to: '/contact-us' },
    { label: 'FAQ', to: '/faq' },
    ],
  legalLinks: [
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms of Service', to: '/terms' },
    { label: 'Cookie Policy', to: '/cookie-policy' },
    { label: 'DPDP Notice', to: '/dpdp-notice' },
    ],
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/greonxpert/posts/', Icon: 'icon:LinkedIn' },
    { label: 'X (Twitter)', href: 'https://twitter.com', Icon: 'icon:X' },
    { label: 'Instagram', href: 'https://instagram.com', Icon: 'icon:Instagram' },
    { label: 'Facebook', href: 'https://facebook.com', Icon: 'icon:Facebook' },
    ],
  footer: {
    greonXpertHomeAria: 'GreOn Xpert home',
    greonXpert: 'GreOn Xpert',
    greonxpert: 'GreonXpert',
    weBuildAiIot: 'We build AI + IoT climate software and consulting to help companies measure, report, and reduce carbon',
    fast: '—fast.',
    contactUsLink: '/contact-us',
    talkToOurTeam: 'Talk to our team',
    quickLinksAria: 'Quick links',
    quickLinks: 'Quick links',
    legalAria: 'Legal',
    legal: 'Legal',
    contact: 'Contact',
    placeIcon: 'icon:PlaceRounded',
    greonXpertPvtLtd: '{{company}}, {{address}}',
    mailIcon: 'icon:MailRounded',
    mailtoInfoLink: 'mailto:{{email}}',
    infoGreonxpertCom: '{{email}}',
    phoneIcon: 'icon:PhoneRounded',
    phoneLink: 'tel:{{phone}}',
    allRightsReserved: '. All rights reserved.',
    lastUpdated: 'Last updated',
    backToTop: 'Back to top',
    },
  pages: [
    { label: 'Home', to: '/' },
    { label: 'Company', to: '/company' },
    { label: 'Solutions', to: '/solutions' },
    { label: 'sustainability-stories', to: '/sustainability-stories' },
    { label: 'projects', to: '/projects' },
    { label: 'Contact Us', to: '/contact-us' },
    ],
  navbar: { ctaLink: '/contact-us', logo: 'Logo', bookADemo: 'Book a Demo' },
  links: [['Company', '/company'], ['Solutions', '/solutions'], ['Projects', '/projects'], ['Stories', '/sustainability-stories'], ['Contact', '/contact-us']],
  notFoundPage: {
    t404: '404',
    pageNotFound: 'Page not found',
    weCouldntFindThat: 'We couldn’t find that page.',
    itMayHaveMoved: 'It may have moved, or the link may be incomplete. You can go back to the home page or pick a section below.',
    goToTheHome: 'Go to the home page',
    mainSectionsAria: 'Main sections',
    },
};

// Sections whose background, colours and visibility the admin can change.
const sections = [
  ['menu', 'Menu bar'],
  ['footer', 'Footer'],
];

export default { id: 'site', title: 'Menu, footer and shared text', data, sections };
