import { projects } from '@/lib/projects';

export const siteUrl = 'https://www.apexportfolio.me';
export const siteName = 'APEX';
export const creatorName = 'Kian';
export const creatorHandle = '@apexbuilds';

export const siteTitle = 'APEX | Scroll-Stopping Facebook & Instagram Ad Creative';
export const siteDescription =
  'APEX rebuilds Facebook and Instagram ads with motion graphics, hooks and captions, then tests fresh variants every week so you keep the winners. Start with a free ad audit.';

export const seoKeywords = [
  'Facebook ad creative',
  'Instagram ad creative',
  'Meta ads creative agency',
  'ad creative testing',
  'motion graphics for ads',
  'video ads for ecommerce',
  'Reels ads',
  'UGC style ads',
  'ad creative refresh',
  'creative fatigue',
  'YouTube motion graphics',
  'short form video ads',
  'performance creative',
  'DTC ad creative',
  'free ad audit',
];

export function absoluteUrl(path = '/') {
  if (path.startsWith('http')) return path;
  return `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
}

export function projectUrl(slug: string) {
  return absoluteUrl(`/projects/${slug}`);
}

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${siteUrl}/#organization`,
  name: siteName,
  url: siteUrl,
  logo: absoluteUrl('/studio/og.jpg'),
  image: absoluteUrl('/studio/og.jpg'),
  founder: {
    '@type': 'Person',
    name: creatorName,
    url: siteUrl,
  },
  description: siteDescription,
  areaServed: 'Worldwide',
  serviceType: [
    'Facebook and Instagram ad creative',
    'Ad creative testing',
    'Motion graphics for video ads',
    'YouTube motion graphics',
  ],
  knowsAbout: seoKeywords,
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  url: siteUrl,
  name: siteTitle,
  description: siteDescription,
  publisher: {
    '@id': `${siteUrl}/#organization`,
  },
  inLanguage: 'en-US',
};

export const portfolioSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${siteUrl}/work#portfolio`,
  url: absoluteUrl('/work'),
  name: `${siteName} AI Product Portfolio`,
  description: 'AI agents, automation systems and full-stack products built by APEX.',
  hasPart: projects.map((project, index) => ({
    '@type': 'CreativeWork',
    position: index + 1,
    name: project.title,
    url: projectUrl(project.slug),
    image: absoluteUrl(project.image),
    description: project.summary,
    genre: project.category,
    dateCreated: project.year,
  })),
};
