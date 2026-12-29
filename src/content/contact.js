// src/content/contact.js — default text, icons, images and links: Contact us.
// The admin panel (Website → Pages) can change every value here. Add a key and
// it gets an editor automatically (see src/site/manifest.js). Markers: icon:, color:, img:.

const data = {
  seo: { title: 'Contact us · GreOn Xpert', description: 'Talk to the GreOn Xpert team about carbon management, ESG reporting or your next climate project.', image: 'img:' },
  office: {
    name: '{{company}}',
    address: '{{address}}',
    phone: '{{phone}}',
    email: '{{email}}',
    hours: [['Mon – Fri', '9:00 AM – 6:00 PM'], ['Saturday', '9:00 AM – 2:00 PM']],
    },
  topics: [
    { key: 'demo', label: 'Book a demo', type: 'sales', Icon: 'icon:EventAvailableOutlined', subject: 'Product demo request' },
    { key: 'scope', label: 'Discuss a scope', type: 'sales', Icon: 'icon:ArchitectureOutlined', subject: 'Advisory scope discussion' },
    { key: 'support', label: 'Support', type: 'support', Icon: 'icon:SupportAgentOutlined', subject: 'Support request' },
    { key: 'partnership', label: 'Partnership', type: 'partnership', Icon: 'icon:HandshakeOutlined', subject: 'Partnership enquiry' },
    { key: 'careers', label: 'Careers', type: 'career', Icon: 'icon:WorkOutlineRounded', subject: 'Careers enquiry' },
    { key: 'general', label: 'Something else', type: 'general', Icon: 'icon:ChatBubbleOutlineRounded', subject: '' },
    ],
  next: [
    ['We read every enquiry', 'Your message goes to the team, not an auto-responder queue.'],
    ['The right specialist replies', 'Software, advisory or project questions are routed to the people who do that work.'],
    ['We agree next steps', 'A short call to understand your boundary, data and timelines — then a clear scope.'],
    ],
  validate: {
    weNeedAnEmail: 'We need an email to reply to.',
    thatEmailDoesntLook: 'That email doesn’t look right.',
    useDigitsSpacesOr: 'Use digits, spaces, + or -.',
    addAShortSubject: 'Add a short subject.',
    tellUsALittle: 'Tell us a little about what you need.',
    },
  field: { errorIcon: 'icon:ErrorOutlineRounded' },
  infoPanel: {
    copyV: 'Copy {v}',
    reachUsDirectly: 'Reach us directly',
    preferToTalkWere: 'Prefer to talk? We’re a call or an email away.',
    mailIcon: 'icon:MailRounded',
    callIcon: 'icon:CallRounded',
    scheduleIcon: 'icon:ScheduleRounded',
    placeIcon: 'icon:PlaceRounded',
    openInGoogleMaps: 'Open in Google Maps',
    },
  contactForm: {
    somethingWentWrong: 'Something went wrong.',
    messageReceived: 'Message received',
    thankYou: 'Thank you',
    yourEnquiryIsWith: 'Your enquiry is with our team. We’ll reply to',
    yourEmail: 'your email',
    asSoonAsWe: 'as soon as we can.',
    sendAnotherMessage: 'Send another message',
    solutionsLink: '/solutions',
    exploreSolutions: 'Explore solutions',
    sendUsAMessage: 'Send us a message',
    whatCanWeHelp: 'What can we help with?',
    enquiryTypeAria: 'Enquiry type',
    fullName: 'Full name',
    workEmail: 'Work email',
    company: 'Company',
    roleDesignation: 'Role / designation',
    phone: 'Phone',
    subject: 'Subject',
    howCanWeHelp: 'How can we help?',
    errorIcon: 'icon:ErrorOutlineRounded',
    youCanAlsoEmail: 'You can also email us at',
    lockIcon: 'icon:LockOutlined',
    weUseTheseDetails: 'We use these details only to reply to your enquiry. See our',
    privacyPolicyLink: '/privacy-policy',
    privacyPolicy: 'privacy policy',
    and: 'and',
    dpdpNoticeLink: '/dpdp-notice',
    dpdpNotice: 'DPDP notice',
    sending: 'Sending…',
    sendMessage: 'Send message',
    },
  contactPage: {
    contact: 'Contact',
    letsStartThe: 'Let’s start the',
    conversation: 'conversation.',
    talkToTheGreon: 'Talk to the GreOn Xpert team about carbon management, ESG reporting or your next climate project. Tell us what you’re working on and we’ll route it to the right specialist.',
    whatHappensNext: 'What happens next',
    fromYourMessageTo: 'From your message to a clear scope.',
    },
};

// Sections whose background, colours and visibility the admin can change.
const sections = [
  ['hero', 'Hero and form'],
  ['next', 'What happens next'],
];

export default { id: 'contact', title: 'Contact us', data, sections };
