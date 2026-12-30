// src/content/faq.js — default text, icons, images and links: FAQ.
// The admin panel (Website → Pages) can change every value here. Add a key and
// it gets an editor automatically (see src/site/manifest.js). Markers: icon:, color:, img:.
import { FAQ, FAQ_UPDATED } from '../data/faqContent';

const data = {
  seo: { title: 'FAQ · GreOn Xpert', description: 'Answers about GreOn Xpert: our company, products, technology and standards, implementation, pricing approach and support.', image: 'img:' },
  updated: FAQ_UPDATED,
  groups: FAQ,
  ui: {
    item: { linkIcon: 'icon:LinkRounded', linkCopied: 'Link copied', copyLink: 'Copy link' },
    faqPage: {
      faq: 'FAQ',
      questions: 'Questions,',
      answered: 'answered.',
      everythingYouNeedTo: 'Everything you need to know about GreOn Xpert’s environmental solutions and services —',
      answersAcross: 'answers across',
      topics: 'topics.',
      searchQuestionsEG: 'Search questions, e.g. “integration” or “BRSR”',
      searchTheFaqAria: 'Search the FAQ',
      clearSearchAria: 'Clear search',
      hitsAnswervalueMatchQuery: '{hits} answer{value} match “{query}”',
      noAnswersMatchQuery: 'No answers match “{query}”',
      questionsAria: 'Questions',
      faqTopicsAria: 'FAQ topics',
      topics2: 'Topics',
      unfoldLessIcon: 'icon:UnfoldLessRounded',
      unfoldMoreIcon: 'icon:UnfoldMoreRounded',
      collapseAll: 'Collapse all',
      expandAll: 'Expand all',
      noAnswersMatch: 'No answers match “',
      tryADifferentWord: 'Try a different word, or ask us directly.',
      clearSearch: 'Clear search',
      contactUsLink: '/contact-us',
      askAQuestion: 'Ask a question',
      topic: 'Topic',
      question: 'question',
      stillHaveQuestions: 'Still have questions?',
      cantFindWhatYoure: 'Can’t find what you’re looking for?',
      ourTeamCanWalk: 'Our team can walk you through how GreOn Xpert fits your organisation’s carbon, ESG and climate-project work.',
      askOurTeam: 'Ask our team',
      mailIcon: 'icon:MailRounded',
      lastUpdated: 'Last updated',
      ourSolutionsAndServices: '. Our solutions and services continue to evolve.',
    },
    },
};

// Sections whose background, colours and visibility the admin can change.
const sections = [
  ['hero', 'Hero'],
  ['questions', 'Questions'],
  ['more', 'Still have questions'],
];

export default { id: 'faq', title: 'FAQ', data, sections };
