import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('breadcrumbz-city-ai', {
  hero: [2400, 1350],
  pages: [2400, 2014],
  'ai-solutions': [2400, 2014],
  'full-pages': [2400, 2986],
  'solution-pages': [2400, 2132],
  'brand-social': [2400, 1350],
})

export const breadcrumbzCityAi = {
  heading: 'Breadcrumbz City AI',
  subtitle: 'Your city’s AI concierge, delivered by SMS.',
  role: 'Product Designer',
  meta: [
    { label: 'Project', value: 'Personal' },
    { label: 'Platform', value: 'AI Product' },
    { label: 'Type', value: 'Website · 9 pages' },
    { label: 'Tool', value: 'Figma' },
  ],
  hero: img('hero', 'Breadcrumbz City AI landing page on a laptop, beside the project intro'),
  sections: [
    {
      body: 'Breadcrumbz City AI is a personal project exploring a new idea for Breadcrumbz: an AI concierge that answers residents’ and visitors’ questions by text message. I designed a nine-page website that explains the service and presents dedicated solutions for city services, tourism, sport and events.',
    },
    {
      heading: 'The challenge',
      body: 'The product serves very different audiences, from city councils to tourism boards and event organisers. The site had to explain a simple idea, an AI you can text, and then speak to each audience in its own terms.',
      images: [img('pages', 'Landing, services, team and about pages in browsers')],
    },
    {
      heading: 'How I worked',
      body: 'I designed nine pages that each open with a bold photographic hero and a clear next step. The core pages cover the service, the team and the company, and four solution pages tailor the same AI to city services, tourism, sport and events. I also designed the social share images and favicons.',
      images: [img('ai-solutions', 'City services, tourism, sport and events solution pages in browsers')],
    },
    {
      heading: 'Outcome',
      body: 'Each audience can find a page written for them, see how the AI concierge helps, and take a clear next step, while the site still feels like one brand.',
    },
    {
      heading: 'Key screens',
      body: 'The core pages and the solution pages from top to bottom, plus the brand assets.',
      images: [
        img('full-pages', 'Landing, services, team and about pages, top to bottom'),
        img('solution-pages', 'The four AI solution pages, top to bottom'),
        img('brand-social', 'Social share images and favicon'),
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'One product can serve several audiences when the core story stays the same and each page changes only what matters to its reader.',
    },
  ],
}
