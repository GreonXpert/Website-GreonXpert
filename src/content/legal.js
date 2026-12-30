// src/content/legal.js — default text, icons, images and links: Legal pages.
// The admin panel (Website → Pages) can change every value here. Add a key and
// it gets an editor automatically (see src/site/manifest.js). Markers: icon:, color:, img:.
import { COOKIES, DPDP, PRIVACY, TERMS } from '../data/legalContent';

const data = {
  docs: { privacy: PRIVACY, terms: TERMS, cookies: COOKIES, dpdp: DPDP },
  ui: {
    block: {
      warningAmberIcon: 'icon:WarningAmberRounded',
      infoIcon: 'icon:InfoOutlined',
      type: 'Type',
      administeredBy: 'Administered by',
      duration: 'Duration',
      purpose: 'Purpose',
    },
    copyLink: {
      linkCopiedAria: 'Link copied',
      copyLinkToTitle: 'Copy link to {title}',
      linkCopied: 'Link copied',
      copyLink: 'Copy link',
      linkIcon: 'icon:LinkRounded',
    },
    legalPage: {
      legal: 'Legal',
      updateIcon: 'icon:UpdateRounded',
      updated: 'Updated',
      print: 'Print',
      legalDocumentsAria: 'Legal documents',
      atAGlanceAria: 'At a glance',
      onThisPageAria: 'On this page',
      onThisPage: 'On this page',
      placeIcon: 'icon:PlaceOutlined',
      mailIcon: 'icon:MailRounded',
      contactUsLink: '/contact-us',
    },
    },
};

// Sections whose background, colours and visibility the admin can change.
const sections = [
  ['hero', 'Hero'],
  ['contact', 'Contact band'],
];

export default { id: 'legal', title: 'Legal pages', data, sections };
