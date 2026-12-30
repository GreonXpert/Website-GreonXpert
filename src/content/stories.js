// src/content/stories.js — default text, icons, images and links: Sustainability stories.
// The admin panel (Website → Pages) can change every value here. Add a key and
// it gets an editor automatically (see src/site/manifest.js). Markers: icon:, color:, img:.

const data = {
  seo: { title: 'Sustainability Stories · GreOn Xpert', description: 'Articles, videos and resources from the GreOn Xpert team on carbon data, ESG governance and climate projects.', image: 'img:' },
  storyPage: {
    breadcrumbAria: 'Breadcrumb',
    stories: 'Stories',
    onThisPage: 'On this page',
    share: 'Share',
    linkedinIcon: 'icon:LinkedIn',
    linkedinAria: 'Share on LinkedIn',
    linkIcon: 'icon:LinkRounded',
    copyAria: 'Copy link',
    sources: 'Sources',
    keepReading: 'Keep reading',
    couldntLoad: 'We couldn’t load this story just now.',
    },
  readerBody: {
    greonXpertTeam: 'GreOn Xpert team',
    speakers: 'Speakers',
    resource: 'Resource',
    pagesPages: '{pages} pages',
    document: 'Document',
    download: 'Download',
    openVideoInNew: 'Open video in new tab',
    launchIcon: 'icon:LaunchRounded',
    linkCopied: 'Link copied',
    iosShareIcon: 'icon:IosShareRounded',
    shareThisStory: 'Share this story',
    },
  cat: {
    All: { label: 'All stories', short: 'All', Icon: 'icon:AutoStoriesOutlined', path: '' },
    Blog: { label: 'Articles', short: 'Articles', Icon: 'icon:ArticleOutlined', path: 'blog', cta: 'Read article' },
    Video: { label: 'Videos', short: 'Videos', Icon: 'icon:OndemandVideoOutlined', path: 'video', cta: 'Watch video' },
    Resources: { label: 'Resources', short: 'Resources', Icon: 'icon:LibraryBooksOutlined', path: 'resources', cta: 'View resource' },
    },
  metaOf: { pagesPages: '{pages} pages' },
  catChip: { story: 'Story' },
  storyCard: { openAria: 'Open', greonXpertTeam: 'GreOn Xpert team', open: 'Open' },
  leadStory: { autoStoriesIcon: 'icon:AutoStoriesOutlined', newStoriesAreOn: 'New stories are on the way.' },
  hero: {
    sustainabilityStories: 'Sustainability stories',
    perspectivesFromThe: 'Perspectives from the',
    workOfClimateData: 'work of climate data.',
    articlesVideosAndResources: 'Articles, videos and resources from the GreOn team on carbon data, ESG governance and climate projects.',
    },
  filterBar: { storyTypeAria: 'Story type', searchStories: 'Search stories', searchStoriesAria: 'Search stories', clearSearchAria: 'Clear search' },
  storiesPage: {
    featured: 'Featured',
    latest: 'Latest',
    editorsPicks: 'Editor’s picks',
    resultsForValue: 'Results for “{value}”',
    moreStories: 'More stories',
    allStories: 'All stories',
    countOfCount2Loaded: '{count} of {count2} loaded',
    valuePublished: '{value} published',
    loadingStoriesAria: 'Loading stories',
    weCouldntLoadStories: 'We couldn’t load stories just now.',
    refreshIcon: 'icon:RefreshRounded',
    tryAgain: 'Try again',
    noStoriesMatchThat: 'No stories match that search.',
    clearSearch: 'Clear search',
    noValuePublishedYet: 'No {value} published yet.',
    seeAllStories: 'See all stories',
    loadMoreStories: 'Load more stories',
    fromReadingToDoing: 'From reading to doing',
    haveAQuestionAbout: 'Have a question about your own data?',
    talkToTheTeam: 'Talk to the team behind these stories, or see how the platform and services fit together.',
    contactUsLink: '/contact-us',
    talkToOurTeam: 'Talk to our team',
    solutionsLink: '/solutions',
    exploreSolutions: 'Explore solutions',
    },
  empty: { autoStoriesIcon: 'icon:AutoStoriesOutlined' },
};

// Sections whose background, colours and visibility the admin can change.
const sections = [
  ['hero', 'Hero'],
  ['stories', 'Stories list'],
  ['closing', 'Closing band'],
];

export default { id: 'stories', title: 'Sustainability stories', data, sections };
