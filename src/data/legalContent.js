// Legal texts for /privacy-policy, /terms and /cookie-policy.
// Terms come from the previous page, with the address, email and liability note
// corrected. Privacy and Cookies were rewritten (Dec 2026) to match what the site
// really does. Change wording only with an approved legal text, and
// update UPDATED when you do.
//
// Block types: 'text' paragraph · { p, link } paragraph with one linked phrase
// · { h } sub-heading · { list } bullets · { defs } term + definition
// · { items } titled points · { note, label, tone } callout (info|warn)
// · { cookies } cookie table · { links } external links

// Shared by all four documents, and the same as the Contact page and footer.
const ADDRESS = '{{address}}';
const EMAIL = '{{email}}';
const UPDATED = 'December 23, 2026';
const CONTACT_URL = 'www.greonxpert.com/contact-us';

export const PRIVACY = {
  seo: { title: 'Privacy policy · GreOn Xpert', description: 'How GreOn Xpert collects, uses and protects personal data.', image: 'img:' },
  key: 'privacy',
  tabIcon: 'icon:ShieldOutlined',
  path: '/privacy-policy',
  title: 'Privacy Policy',
  tab: 'Privacy',
  teaser: 'Your privacy is important to us. Learn how we collect, use, and protect your information.',
  updated: UPDATED,
  footnote: `This Privacy Policy was last updated on ${UPDATED}. We may update this policy from time to time to reflect changes in our practices or applicable laws.`,
  glance: [
    ['icon:DataUsageRounded', 'What we collect', 'Details you send through our contact and job application forms, plus basic technical details.'],
    ['icon:PersonOutlineRounded', 'Why we use it', 'To reply to your enquiry or to consider your job application.'],
    ['icon:GavelRounded', 'Your control', 'Ask to see, correct or erase your data, or withdraw your consent, by email.'],
  ],
  contact: {
    title: 'Questions About Your Privacy?',
    text: 'If you have any questions about this Privacy Policy or how we handle your personal information, please contact us.',
    email: EMAIL,
    page: CONTACT_URL,
    address: ADDRESS,
  },
  sections: [
    {
      id: 'overview', title: 'Privacy Overview', icon: 'icon:PolicyOutlined',
      blocks: [
        'This Privacy Policy describes how Greon Xpert Pvt Ltd ("we", "us", or "our") collects, uses, and discloses your personal information when you visit www.greonxpert.com, contact us through it, or apply for a job on it.',
        'This website does not sell products, take payments or offer visitor accounts. If you use one of our software products, the terms and notices provided with that product apply to it.',
        { p: 'If you are in India, our DPDP Act Notice explains your rights under the Digital Personal Data Protection Act, 2023.', link: ['DPDP Act Notice', '/dpdp-notice'] },
      ],
    },
    {
      id: 'collection', title: 'Information We Collect', icon: 'icon:DataUsageRounded',
      blocks: [
        { h: 'When you contact us' },
        { list: [
          'Your name, email address, subject and message',
          'Your phone number, company and role, if you choose to give them',
        ] },
        { h: 'When you apply for a job' },
        { list: [
          'Your name, email address and phone number',
          'A link to your resume or CV',
          'Your answers to the questions for that role',
          'Records our team adds during recruitment, such as application status, interview dates, notes and ratings',
        ] },
        { h: 'Information recorded automatically' },
        'When you send the contact form, we store your IP address and browser details (user agent) with your enquiry. We also count story views and downloads. These counts do not include your name or contact details.',
      ],
    },
    {
      id: 'usage', title: 'How We Use Your Information', icon: 'icon:PersonOutlineRounded',
      blocks: [
        { items: [
          ['Answering enquiries', 'We use your contact details and message to route your enquiry to the right person, reply to you and send you a confirmation email.'],
          ['Recruitment', 'We use your application details to assess your application, contact you about it and manage the recruitment process.'],
          ['Security', 'We may use technical details to detect, investigate and prevent misuse of our website and forms.'],
          ['Improving the website', 'We use view and download counts to understand which content is useful.'],
        ] },
      ],
    },
    {
      id: 'cookies', title: 'Cookies, Maps and Videos', icon: 'icon:CookieOutlined',
      blocks: [
        'This website does not use advertising or analytics cookies.',
        'Some pages show maps from Mapbox, or videos from YouTube or Vimeo. When these load, your browser connects to that provider, which receives your IP address and browser details and may store cookies or other data in your browser. The provider’s own privacy policy applies.',
        { p: 'You can block or delete cookies in your browser settings. See our Cookies Policy for more.', link: ['Cookies Policy', '/cookie-policy'] },
      ],
    },
    {
      id: 'disclosure', title: 'How We Share Your Information', icon: 'icon:ShareOutlined',
      blocks: [
        'We may disclose your personal information in the following circumstances:',
        { list: [
          'With service providers that work on our behalf, such as website hosting, database and email services',
          'When you direct or consent to disclosure to third parties',
          'With our affiliates or within our corporate group',
          'In connection with business transactions, legal obligations, or to protect our rights',
        ] },
        'We do not sell your personal information to third parties for their own marketing purposes without your explicit consent.',
      ],
    },
    {
      id: 'rights', title: 'Your Rights and Choices', icon: 'icon:GavelRounded',
      blocks: [
        'Depending on your location, you may have the following rights regarding your personal information:',
        { items: [
          ['Right to Access/Know', 'You may request access to personal information we hold about you, including details about how we use and share your information.'],
          ['Right to Delete', 'You may request that we delete personal information we maintain about you, subject to certain exceptions.'],
          ['Right to Correct', 'You may request that we correct inaccurate personal information we maintain about you.'],
          ['Right to Portability', 'You may request a copy of your personal information and ask us to transfer it to a third party in certain circumstances.'],
          ['Right to Withdraw Consent', 'You may withdraw your consent at any time. This does not affect processing that took place before you withdrew it.'],
        ] },
        'To use any of these rights, email us using the contact details on this page. We may ask for more information to confirm your identity.',
      ],
    },
    {
      id: 'security', title: 'Data Security & Retention', icon: 'icon:ShieldOutlined',
      blocks: [
        'We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no security measures are perfect or impenetrable.',
        'We retain your personal information for as long as necessary to answer your enquiry or complete recruitment, comply with legal obligations, resolve disputes, and enforce our agreements. The retention period varies depending on the type of information and the purpose for which it was collected.',
        { label: 'Security Notice:', note: 'We recommend using secure channels when communicating sensitive information to us.', tone: 'warn' },
      ],
    },
  ],
};

export const TERMS = {
  seo: { title: 'Terms of service · GreOn Xpert', description: 'Terms of service for the GreOn Xpert website.', image: 'img:' },
  key: 'terms',
  tabIcon: 'icon:GavelRounded',
  path: '/terms',
  title: 'Terms and Conditions',
  tab: 'Terms',
  teaser: 'Please read these terms and conditions carefully before using our Service',
  updated: UPDATED,
  footnote: `These Terms and Conditions were last updated on ${UPDATED}. We may update these terms from time to time to reflect changes in our practices or applicable laws.`,
  glance: [
    ['icon:PersonOutlineRounded', "Who can use the site","You must be over 18 and agree to these terms."],
    ['icon:AccountBalanceOutlined', "Governing law","These terms are governed by the laws of Kerala, India."],
    ['icon:UpdateRounded', "Changes","We make reasonable efforts to give 30 days’ notice of material changes."],
  ],
  contact: {
    title: 'Contact Us',
    text: 'If you have any questions about these Terms and Conditions, you can contact us:',
    email: EMAIL,
    page: CONTACT_URL,
    address: ADDRESS,
  },
  sections: [
    {
      id: 'definitions', title: 'Interpretation and Definitions', icon: 'icon:DescriptionOutlined',
      blocks: [
        { h: 'Interpretation' },
        'The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.',
        { h: 'Definitions' },
        'For the purposes of these Terms and Conditions:',
        { defs: [
          ['Affiliate', 'means an entity that controls, is controlled by or is under common control with a party, where "control" means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.'],
          ['Country', 'refers to: Kerala, India'],
          ['Company', `(referred to as either "the Company", "We", "Us" or "Our" in this Agreement) refers to Greon Xpert Pvt Ltd, ${ADDRESS}.`],
          ['Device', 'means any device that can access the Service such as a computer, a cellphone or a digital tablet.'],
          ['Service', 'refers to the Website.'],
          ['Terms and Conditions', '(also referred as "Terms") mean these Terms and Conditions that form the entire agreement between You and the Company regarding the use of the Service.'],
          ['Third-party Social Media Service', 'means any services or content (including data, information, products or services) provided by a third-party that may be displayed, included or made available by the Service.'],
          ['Website', 'refers to greonxpert, accessible from www.greonxpert.com'],
          ['You', 'means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.'],
        ] },
      ],
    },
    {
      id: 'acknowledgment', title: 'Acknowledgment', icon: 'icon:PersonOutlineRounded',
      blocks: [
        'These are the Terms and Conditions governing the use of this Service and the agreement that operates between You and the Company. These Terms and Conditions set out the rights and obligations of all users regarding the use of the Service.',
        'Your access to and use of the Service is conditioned on Your acceptance of and compliance with these Terms and Conditions. These Terms and Conditions apply to all visitors, users and others who access or use the Service.',
        'By accessing or using the Service You agree to be bound by these Terms and Conditions. If You disagree with any part of these Terms and Conditions then You may not access the Service.',
        { label: 'Age Requirement:', note: 'You represent that you are over the age of 18. The Company does not permit those under 18 to use the Service.', tone: 'warn' },
        { p: 'Your access to and use of the Service is also conditioned on Your acceptance of and compliance with the Privacy Policy of the Company. Our Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your personal information when You use the Application or the Website and tells You about Your privacy rights and how the law protects You. Please read Our Privacy Policy carefully before using Our Service.', link: ['Privacy Policy', '/privacy-policy'] },
      ],
    },
    {
      id: 'links', title: 'Links to Other Websites', icon: 'icon:LinkRounded',
      blocks: [
        'Our Service may contain links to third-party web sites or services that are not owned or controlled by the Company.',
        'The Company has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third party web sites or services. You further acknowledge and agree that the Company shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with the use of or reliance on any such content, goods or services available on or through any such web sites or services.',
        'We strongly advise You to read the terms and conditions and privacy policies of any third-party web sites or services that You visit.',
        { label: 'Disclaimer:', note: 'Third-party websites have their own terms and conditions which are beyond our control.', tone: 'info' },
      ],
    },
    {
      id: 'termination', title: 'Termination', icon: 'icon:BlockRounded',
      blocks: [
        'We may terminate or suspend Your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if You breach these Terms and Conditions.',
        'Upon termination, Your right to use the Service will cease immediately.',
        { label: 'Notice:', note: 'Termination may occur without prior warning for violation of these terms.', tone: 'warn' },
      ],
    },
    {
      id: 'liability', title: 'Limitation of Liability', icon: 'icon:WarningAmberRounded',
      blocks: [
        "Notwithstanding any damages that You might incur, the entire liability of the Company and any of its suppliers under any provision of this Terms and Your exclusive remedy for all of the foregoing shall be limited to the amount actually paid by You through the Service or 100 USD if You haven't purchased anything through the Service.",
        'To the maximum extent permitted by applicable law, in no event shall the Company or its suppliers be liable for any special, incidental, indirect, or consequential damages whatsoever (including, but not limited to, damages for loss of profits, loss of data or other information, for business interruption, for personal injury, loss of privacy arising out of or in any way related to the use of or inability to use the Service, third-party software and/or third-party hardware used with the Service, or otherwise in connection with any provision of this Terms), even if the Company or any supplier has been advised of the possibility of such damages and even if the remedy fails of its essential purpose.',
        "Some states do not allow the exclusion of implied warranties or limitation of liability for incidental or consequential damages, which means that some of the above limitations may not apply. In these states, each party's liability will be limited to the greatest extent permitted by law.",
        { label: 'Maximum Liability:', note: "Limited to the amount actually paid by You through the Service, or 100 USD if You haven't purchased anything through the Service.", tone: 'warn' },
      ],
    },
    {
      id: 'disclaimer', title: '"AS IS" and "AS AVAILABLE" Disclaimer', icon: 'icon:ShieldOutlined',
      blocks: [
        'The Service is provided to You "AS IS" and "AS AVAILABLE" and with all faults and defects without warranty of any kind. To the maximum extent permitted under applicable law, the Company, on its own behalf and on behalf of its Affiliates and its and their respective licensors and service providers, expressly disclaims all warranties, whether express, implied, statutory or otherwise, with respect to the Service.',
        'Without limitation to the foregoing, the Company provides no warranty or undertaking, and makes no representation of any kind that the Service will meet Your requirements, achieve any intended results, be compatible or work with any other software, applications, systems or services, operate without interruption, meet any performance or reliability standards or be error free or that any errors or defects can or will be corrected.',
        'Some jurisdictions do not allow the exclusion of certain types of warranties or limitations on applicable statutory rights of a consumer, so some or all of the above exclusions and limitations may not apply to You. But in such a case the exclusions and limitations set forth in this section shall be applied to the greatest extent enforceable under applicable law.',
        { label: 'Service Disclaimer:', note: 'We provide our service "as is" without any warranties or guarantees.', tone: 'info' },
      ],
    },
    {
      id: 'governing', title: 'Governing Law', icon: 'icon:AccountBalanceOutlined',
      blocks: [
        'The laws of the Country, excluding its conflicts of law rules, shall govern this Terms and Your use of the Service. Your use of the Application may also be subject to other local, state, national, or international laws.',
        { label: 'Jurisdiction:', note: 'These terms are governed by the laws of Kerala, India.', tone: 'info' },
      ],
    },
    {
      id: 'disputes', title: 'Disputes Resolution', icon: 'icon:BalanceRounded',
      blocks: [
        'If You have any concern or dispute about the Service, You agree to first try to resolve the dispute informally by contacting the Company.',
        { h: 'For European Union (EU) Users' },
        'If You are a European Union consumer, you will benefit from any mandatory provisions of the law of the country in which You are resident.',
        { h: 'United States Legal Compliance' },
        'You represent and warrant that (i) You are not located in a country that is subject to the United States government embargo, or that has been designated by the United States government as a "terrorist supporting" country, and (ii) You are not listed on any United States government list of prohibited or restricted parties.',
      ],
    },
    {
      id: 'severability', title: 'Severability and Waiver', icon: 'icon:GavelRounded',
      blocks: [
        { h: 'Severability' },
        'If any provision of these Terms is held to be unenforceable or invalid, such provision will be changed and interpreted to accomplish the objectives of such provision to the greatest extent possible under applicable law and the remaining provisions will continue in full force and effect.',
        { h: 'Waiver' },
        "Except as provided herein, the failure to exercise a right or to require performance of an obligation under these Terms shall not affect a party's ability to exercise such right or require such performance at any time thereafter nor shall the waiver of a breach constitute a waiver of any subsequent breach.",
      ],
    },
    {
      id: 'translation', title: 'Translation Interpretation', icon: 'icon:TranslateRounded',
      blocks: [
        'These Terms and Conditions may have been translated if We have made them available to You on our Service. You agree that the original English text shall prevail in the case of a dispute.',
        { label: 'Language:', note: 'English version takes precedence in case of translation discrepancies.', tone: 'info' },
      ],
    },
    {
      id: 'changes', title: 'Changes to These Terms and Conditions', icon: 'icon:UpdateRounded',
      blocks: [
        "We reserve the right, at Our sole discretion, to modify or replace these Terms at any time. If a revision is material We will make reasonable efforts to provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at Our sole discretion.",
        'By continuing to access or use Our Service after those revisions become effective, You agree to be bound by the revised terms. If You do not agree to the new terms, in whole or in part, please stop using the website and the Service.',
        { label: 'Notice Period:', note: 'Material changes will be communicated at least 30 days in advance.', tone: 'info' },
      ],
    },
  ],
};

// Rewritten Dec 2026 from a browser check of the live pages: no first-party
// cookies; Mapbox keeps a usage id and cached tiles. If analytics, logins or a
// new embed are added to the site, update this text first.
export const COOKIES = {
  seo: { title: 'Cookie policy · GreOn Xpert', description: 'What the GreOn Xpert website stores in your browser, which outside services are involved, and how to control it.', image: 'img:' },
  key: 'cookies',
  tabIcon: 'icon:CookieOutlined',
  path: '/cookie-policy',
  title: 'Cookies Policy',
  tab: 'Cookies',
  teaser: 'What this website stores in your browser, which outside services are involved, and how to control it.',
  updated: UPDATED,
  footnote: `This Cookies Policy was last updated on ${UPDATED}. We may update this policy from time to time to reflect changes in our practices or applicable laws.`,
  glance: [
    ['icon:CookieOutlined', 'No cookies of our own', 'This website does not set cookies for login, advertising or analytics.'],
    ['icon:LanguageRounded', 'Maps and videos', 'Mapbox, YouTube and Vimeo may store their own data when their content loads.'],
    ['icon:TuneRounded', 'Your choice', 'Block or clear stored data in your browser at any time.'],
  ],
  contact: {
    title: 'Questions About Cookies?',
    text: 'If you have any questions about this Cookies Policy, you can contact us:',
    email: EMAIL,
    page: CONTACT_URL,
    address: ADDRESS,
  },
  sections: [
    {
      id: 'overview', title: 'What Are Cookies?', icon: 'icon:CookieOutlined',
      blocks: [
        'Cookies are small files that a website places on your computer or mobile device. Websites can also keep data in your browser in other ways, such as local storage and cached files. This policy covers all of these.',
        { p: 'It applies to www.greonxpert.com, which is run by Greon Xpert Pvt Ltd ("we", "us", or "our"). For how we handle personal information in general, see our Privacy Policy.', link: ['Privacy Policy', '/privacy-policy'] },
      ],
    },
    {
      id: 'ours', title: 'What We Set', icon: 'icon:ShieldOutlined',
      blocks: [
        'We do not set any cookies of our own on this website. There are no visitor accounts, so there are no login cookies, and we do not use advertising or analytics cookies.',
        'Your browser may keep normal cached copies of our pages and images so that they load faster. We do not use these to identify you.',
      ],
    },
    {
      id: 'third-party', title: 'Maps and Videos from Other Services', icon: 'icon:LanguageRounded',
      blocks: [
        'Some pages show content from other services. When that content loads, your browser connects to the service, which receives your IP address and browser details and may store data in your browser.',
        { cookies: [
          { title: 'Mapbox maps', type: 'Local storage and cached files', admin: 'Mapbox', duration: 'Until you clear your browser data', purpose: 'Mapbox draws the maps on our project pages. It stores a random identifier used for map usage statistics that are sent to Mapbox, and keeps map images so that they load faster.' },
          { title: 'YouTube and Vimeo videos', type: 'Cookies or local storage', admin: 'YouTube (Google) or Vimeo', duration: 'Set by the service', purpose: 'These services play the videos on our pages. We load YouTube videos from its privacy-enhanced address (youtube-nocookie.com). The service may still store data when you play a video.' },
        ] },
        'We do not control what these services store. Their own policies apply:',
        { cta: 'Read the policy', links: [
          ['Mapbox', 'https://www.mapbox.com/legal/privacy'],
          ['YouTube (Google)', 'https://policies.google.com/privacy'],
          ['Vimeo', 'https://vimeo.com/legal/privacy/policy'],
        ] },
      ],
    },
    {
      id: 'choices', title: 'Your Choices', icon: 'icon:TuneRounded',
      blocks: [
        'You can block cookies and other stored data, or delete what is already there, in your browser settings. Our own pages and forms do not depend on cookies.',
        { label: 'Please note:', note: 'If you block Mapbox, YouTube or Vimeo, the maps or videos may not work.', tone: 'info' },
        'These guides explain how to manage cookies in common browsers:',
        { cta: 'Cookie Management Guide', links: [
          ['Google Chrome', 'https://support.google.com/chrome/answer/95647'],
          ['Microsoft Edge', 'https://support.microsoft.com/en-us/edge/manage-cookies-in-microsoft-edge-view-allow-block-delete-and-use'],
          ['Mozilla Firefox', 'https://support.mozilla.org/en-US/kb/delete-cookies-remove-info-websites-stored'],
          ['Apple Safari', 'https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac'],
        ] },
        "For any other web browser, please visit your web browser's official web pages for cookie management instructions.",
      ],
    },
    {
      id: 'changes', title: 'Changes to This Policy', icon: 'icon:UpdateRounded',
      blocks: [
        'If we start using cookies or add another service that stores data in your browser, we will update this page. Where the law requires your consent, we will ask for it first.',
      ],
    },
  ],
};

// DPDP Act notice (new, December 2026). Describes what the website's contact and
// job-application forms actually store. Have counsel review before it goes live;
// if a form starts collecting something new, update the 'data' section.
const mail = (subject) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

export const DPDP = {
  seo: { title: 'DPDP Act notice · GreOn Xpert', description: 'What personal data the GreOn Xpert website collects, why, and how to use your rights under India’s DPDP Act, 2023.', image: 'img:' },
  key: 'dpdp',
  tabIcon: 'icon:PersonOutlineRounded',
  path: '/dpdp-notice',
  title: 'DPDP Act Notice',
  tab: 'DPDP Act',
  teaser: 'What personal data this website collects, why, and how to use your rights under India’s Digital Personal Data Protection Act, 2023.',
  updated: UPDATED,
  footnote: `This notice was last updated on ${UPDATED}. We will update it when our practices or the law change.`,
  glance: [
    ['icon:DataUsageRounded', "Two forms","This notice covers our contact and job application forms."],
    ['icon:GavelRounded', "Five rights","Access, correction, erasure, grievance redressal and nomination."],
    ['icon:TuneRounded', "One contact","Send any request or complaint by email."],
  ],
  contact: {
    title: 'Questions or requests about your data?',
    text: 'This is our privacy contact for questions about how we process your personal data, and for requests and complaints.',
    email: EMAIL,
    page: CONTACT_URL,
    address: ADDRESS,
  },
  sections: [
    {
      id: 'about', title: 'About This Notice', icon: 'icon:PolicyOutlined',
      blocks: [
        'The Digital Personal Data Protection Act, 2023 (the "DPDP Act") and the Digital Personal Data Protection Rules, 2025 set out how organisations in India handle digital personal data. Under the DPDP Act you are the "Data Principal", and Greon Xpert Pvt Ltd is the "Data Fiduciary" for personal data collected through www.greonxpert.com.',
        { p: 'This notice covers the contact form and the job application form on this website. Read it together with our Privacy Policy.', link: ['Privacy Policy', '/privacy-policy'] },
        { label: 'When it applies:', note: 'The DPDP Act is being brought into force in stages. The main duties of Data Fiduciaries and rights of Data Principals are due to apply from 13 May 2027. You can already send us the requests described here.', tone: 'info' },
      ],
    },
    {
      id: 'data', title: 'Personal Data We Collect and Why', icon: 'icon:DataUsageRounded',
      blocks: [
        { h: 'When you contact us' },
        { defs: [
          ['You must give', 'Name, email address, subject and message.'],
          ['You may give', 'Phone number, company and role.'],
          ['Recorded automatically', 'IP address and browser details (user agent).'],
          ['Purpose', 'To read, route and reply to your enquiry. The automatic details are kept with the enquiry record.'],
        ] },
        { h: 'When you apply for a job' },
        { defs: [
          ['You must give', 'First and last name, email address, phone number, a link to your resume, and answers to any required questions for that role.'],
          ['You may give', 'Answers to optional questions for that role, which can include details such as profile or portfolio links.'],
          ['Added by our team', 'Application status, interview dates, notes and ratings.'],
          ['Purpose', 'To assess your application, contact you about it and manage the recruitment process.'],
        ] },
        'Please do not send us sensitive details we have not asked for, such as identity numbers, bank details or health information.',
      ],
    },
    {
      id: 'consent', title: 'Your Consent and How to Withdraw It', icon: 'icon:PersonOutlineRounded',
      blocks: [
        'We use the details you submit only for the purposes listed above. The job application form asks for your consent before you submit it. When you send us an enquiry, you provide your details voluntarily so that we can respond.',
        'You can withdraw your consent at any time by writing to our privacy contact. We will then stop processing the data within a reasonable time, and ask those processing it for us to do the same, unless the law requires or allows us to continue.',
        { label: 'What withdrawal means:', note: 'It does not affect processing that took place before you withdrew. We may no longer be able to reply to your enquiry or consider your application.', tone: 'info' },
      ],
    },
    {
      id: 'rights', title: 'Your Rights Under the DPDP Act', icon: 'icon:GavelRounded',
      blocks: [
        { items: [
          ['Access', 'Ask for a summary of the personal data we process about you, what we do with it, and who we have shared it with.'],
          ['Correction and updating', 'Ask us to correct, complete or update personal data that is inaccurate, incomplete or out of date.'],
          ['Erasure', 'Ask us to erase your personal data, unless it is still needed for the stated purpose or the law requires us to keep it.'],
          ['Grievance redressal', 'Complain to us about how we handled your personal data or your request, and get a response.'],
          ['Nomination', 'Nominate another person to exercise your rights if you die or become unable to do so yourself.'],
        ] },
      ],
    },
    {
      id: 'requests', title: 'How to Make a Request', icon: 'icon:TuneRounded',
      blocks: [
        'Email our privacy contact from the address you used on the form, so that we can find your record. We may ask for more information to confirm your identity. Choose a request to start an email:',
        { cta: 'Start an email', links: [
          ['Access my data', mail('DPDP request: access my data')],
          ['Correct or update my data', mail('DPDP request: correct or update my data')],
          ['Erase my data', mail('DPDP request: erase my data')],
          ['Withdraw my consent', mail('DPDP request: withdraw my consent')],
          ['Nominate someone', mail('DPDP request: nomination')],
          ['Raise a grievance', mail('DPDP grievance')],
        ] },
      ],
    },
    {
      id: 'grievance', title: 'Grievances and the Data Protection Board', icon: 'icon:BalanceRounded',
      blocks: [
        'If you are unhappy with how we handled your personal data or a request, write to our privacy contact with the word "grievance" in the subject. We will respond within a reasonable period, and within the limit set by the DPDP Rules, which is at most 90 days.',
        'If you are not satisfied after using this process, you may complain to the Data Protection Board of India. The DPDP Act asks you to use our grievance process first.',
      ],
    },
    {
      id: 'sharing', title: 'Who Processes Your Data', icon: 'icon:ShareOutlined',
      blocks: [
        'Our authorised team members see the data they need for the purposes above. We also use service providers that process data for us, such as website hosting, database and email services.',
        'Some service providers may process data outside India. The DPDP Act allows this except for countries or territories that the Central Government restricts.',
      ],
    },
    {
      id: 'retention', title: 'Retention, Security and Breaches', icon: 'icon:ShieldOutlined',
      blocks: [
        'We keep personal data for as long as it is needed for the purpose it was collected for, or as long as the law requires. The DPDP Rules require certain data and processing logs to be kept for at least one year.',
        'We use technical and organisational safeguards to protect personal data. If a personal data breach affects you, we will tell you and the Data Protection Board of India as the DPDP Act and Rules require. We will explain what happened, the likely consequences and what you can do to protect yourself.',
      ],
    },
    {
      id: 'children', title: 'Children’s Data', icon: 'icon:WarningAmberRounded',
      blocks: [
        'This website is meant for people aged 18 or over, and we do not knowingly collect personal data from children. If you believe a child has sent us personal data, write to our privacy contact and we will look into it and erase the data where required.',
      ],
    },
    {
      id: 'duties', title: 'Your Duties', icon: 'icon:DescriptionOutlined',
      blocks: [
        'The DPDP Act also places duties on Data Principals. When you use your rights:',
        { list: [
          'Do not impersonate another person',
          'Give information that is accurate and can be verified when you ask for a correction or erasure',
          'Do not register a false or frivolous grievance or complaint',
        ] },
      ],
    },
    {
      id: 'language', title: 'Language', icon: 'icon:TranslateRounded',
      blocks: [
        'This notice is in English. The DPDP Act also provides for notices in the languages listed in the Eighth Schedule to the Constitution of India. If you need this notice in one of those languages, write to our privacy contact.',
      ],
    },
  ],
};

