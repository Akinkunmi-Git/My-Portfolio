import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('therightway-foundation', {
  hero: [2400, 1350],
  'what-we-do': [2400, 1350],
  events: [2400, 1550],
  'full-landing': [2400, 5650],
  'podcast-press': [2400, 1350],
  team: [2400, 1350],
  'contact-mentorship': [2400, 1350],
  blog: [2400, 1550],
  'team-profiles': [2400, 1550],
  'page-library': [2400, 1500],
})

export const therightwayFoundation = {
  heading: 'The RightWay Foundation',
  subtitle: 'Aging out shouldn’t mean being left out.',
  role: 'UI/UX & Web Designer',
  meta: [
    { label: 'Platform', value: 'NGO' },
    { label: 'Year', value: '2025' },
    { label: 'Tool', value: 'Figma and WordPress' },
    { label: 'Duration', value: '3 Weeks' },
    { label: 'Website', value: 'therightwayfoundation.org', href: 'https://therightwayfoundation.org/', size: 'small' },
  ],
  hero: img('hero', 'The RightWay Foundation homepage on a laptop, beside the project intro'),
  sections: [
    {
      body: 'The RightWay Foundation is an L.A. County nonprofit helping transition-age foster youth find housing, jobs and mental-health support. I designed the website in Figma and built it in WordPress, from the landing page to programmes, events, media, team and blog pages.',
    },
    {
      heading: 'The challenge',
      body: 'The site had to tell a serious story while staying warm and hopeful. It serves young people looking for support as well as donors, mentors and event guests, and each of them needs to understand the mission, explore the programmes and find a clear way to help.',
      images: [img('what-we-do', '“Programs that break the cycle” page in a browser')],
    },
    {
      heading: 'How I worked',
      body: 'The landing page leads with the mission, the foster-care-to-homelessness pipeline and stories told through the youth’s own eyes, then moves to events, support, merch and the blog. Each programme is explained with real stories and clear ways to help, every event gets its own page with galleries and recaps, and podcast, press and long-form articles amplify the voices of foster youth. Responsive layouts keep it all usable on desktop, tablet and mobile.',
      images: [img('events', 'Event pages with photo galleries and recaps')],
    },
    {
      heading: 'Outcome',
      body: 'Visitors connect with the cause first, then find a clear way to act, whether that means donating, mentoring, attending an event or shopping. The organisation now runs all of these pages, and donations rose 20% after launch, helped by faster load times and a fully mobile-responsive layout.',
    },
    {
      heading: 'Key screens',
      body: 'The full landing page, then the media, team, contact, mentorship, blog and team profile pages, and every page side by side.',
      images: [
        img('full-landing', 'The RightWay Foundation landing page, top to bottom, with each section labelled'),
        img('podcast-press', 'Podcast and press pages in browsers'),
        img('team', '“Meet the team” page in a browser'),
        img('contact-mentorship', 'Contact and mentorship pages in browsers'),
        img('blog', 'Blog articles on foster care, college readiness and navigating L.A.'),
        img('team-profiles', 'Individual profiles for the specialists behind the programmes'),
        img('page-library', 'Every page of the site side by side'),
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'Good nonprofit design balances emotion with action. With this much content, structure does most of the work, because each audience needs its own clear path. Designing and building the site myself kept the full journey in view, from the first visit to the final action.',
    },
  ],
}
