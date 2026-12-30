// src/content/company.js — default text, icons, images and links: Company.
// The admin panel (Website → Pages) can change every value here. Add a key and
// it gets an editor automatically (see src/site/manifest.js). Markers: icon:, color:, img:.
import { companyDefaults } from '../data/companyDefaults';

const data = {
  ...companyDefaults(),
  ui: {
    stepIcons: ['icon:SearchRounded', 'icon:RouteRounded', 'icon:TaskAltRounded', 'icon:AutoGraphRounded'],
    approachSection: { youGet: 'You get' },
    valuesStrip: { whatWeStandForAria: 'What we stand for' },
    filmSection: { english: 'English', playTheCorporateFilmAria: 'Play the corporate film' },
    copyBtn: { labelCopied: '{label} copied', copyLabel: 'Copy {label}', copied: 'Copied', copy: 'Copy' },
    corporateSection: {
      businessIcon: 'icon:BusinessRounded',
      locationOnIcon: 'icon:LocationOnRounded',
      mailIcon: 'icon:MailRounded',
      phoneIcon: 'icon:PhoneRounded',
      rocketLaunchIcon: 'icon:RocketLaunchRounded',
    },
    orbitChips: [{ label: 'Software', top: '6%', left: '62%' }, { label: 'Connected data', top: '17%', left: '2%' }, { label: 'Advisory', top: '88%', left: '58%' }],
    factsCard: { greonXpertFactsAria: 'GreOn Xpert facts', verifiedIcon: 'icon:VerifiedRounded', facts: 'Facts' },
    footprintSection: {
      whereWeWorkAria: 'Where we work',
      homeWorkIcon: 'icon:HomeWorkRounded',
      placeIcon: 'icon:PlaceRounded',
      hq: 'HQ',
      workspacePremiumIcon: 'icon:WorkspacePremiumRounded',
      handshakeIcon: 'icon:HandshakeRounded',
    },
    iconFor: {
      workspacePremiumIcon: 'icon:WorkspacePremiumRounded',
      rocketLaunchIcon: 'icon:RocketLaunchRounded',
      businessIcon: 'icon:BusinessRounded',
      codeIcon: 'icon:CodeRounded',
      scienceIcon: 'icon:ScienceRounded',
      flagIcon: 'icon:FlagRounded',
    },
    pipeline: { step: 'Step', of: 'of', previousMilestone: 'Previous milestone', pause: 'Pause', play: 'Play', nextMilestone: 'Next milestone' },
    mobilePipeline: { showFewer: 'Show fewer', showAllCountMilestones: 'Show all {count} milestones' },
    icons: { software: 'icon:AppsRounded', data: 'icon:SensorsRounded', advisory: 'icon:SupportAgentRounded' },
    missionSection: { formatQuoteIcon: 'icon:FormatQuoteRounded' },
    deliverySection: { appsIcon: 'icon:AppsRounded' },
    photo: { photoOfName: 'Photo of {name}' },
    linkedIn: { nameOnLinkedin: '{name} on LinkedIn', linkedInIcon: 'icon:LinkedIn' },
    },
};

// Sections whose background, colours and visibility the admin can change.
const sections = [
  ['hero', 'Hero'],
  ['mission', 'Mission'],
  ['delivery', 'How we deliver'],
  ['approach', 'Approach'],
  ['values', 'Values strip'],
  ['journey', 'Journey'],
  ['team', 'Team'],
  ['advisors', 'Advisors'],
  ['footprint', 'Where we work'],
  ['film', 'Film'],
  ['corporate', 'Company information'],
  ['closing', 'Closing band'],
];

export default { id: 'company', title: 'Company', data, sections };
