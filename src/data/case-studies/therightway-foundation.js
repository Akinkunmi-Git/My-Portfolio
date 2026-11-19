import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('therightway-foundation', {
  hero: [2400, 1500],
  problem: [2400, 1500],
  solution: [2400, 1500],
  'design-approach': [2400, 2273],
  'design-events-blog': [2400, 2082],
  'demo-contact': [2400, 1500],
  'demo-mentorship': [2400, 1500],
  'demo-blog': [2400, 1500],
  'demo-impact': [2400, 1733],
  'demo-goals': [2400, 1733],
  'demo-merch': [2400, 1733],
})

export const therightwayFoundation = {
  heading: 'The RightWay Foundation',
  subtitle: 'A hopeful digital home for a serious mission.',
  role: 'UI/UX Designer & WordPress Developer',
  meta: [
    { label: 'Platform', value: 'NGO' },
    { label: 'Year', value: '2025' },
    { label: 'Tool', value: 'Figma and WordPress' },
    { label: 'Duration', value: '3 Weeks' },
    { label: 'Website', value: 'therightwayfoundation.org', href: 'https://therightwayfoundation.org/', size: 'small' },
  ],
  hero: img('hero', 'The RightWay Foundation homepage on a laptop and phone'),
  sections: [
    {
      body: 'The RightWay Foundation is a Los Angeles nonprofit that has supported transition-age foster youth (18–26) for over 15 years, with help in housing, mental health, financial literacy and career development. Its website shares the organization’s story and connects visitors with ways to donate, volunteer, mentor or get involved.',
    },
    {
      heading: 'The challenge',
      body: 'The site had to communicate a serious mission while feeling warm and hopeful. It serves donors, mentors and young people seeking support, and each of them needs to understand the impact, explore programs and events, and donate or shop without feeling overwhelmed.',
      images: [img('problem', '“Ending the Foster Care to Homelessness Pipeline” video section on a laptop')],
    },
    {
      heading: 'How I worked',
      body: 'I designed the site in Figma and built it in WordPress. It leads with story and proof: a mission-driven hero, real testimonials from the youth, and impact stats. Clear pathways take each visitor to their next step, and a recurring donate action is always within reach. Real photography and a warm gold-and-dark palette keep it human and hopeful rather than somber.',
      images: [img('solution', '“What have we been up to?” events section on a laptop')],
    },
    {
      heading: 'Outcome',
      body: 'Visitors connect with the cause first, then find a clear way to act, whether that means donating, mentoring, attending an event or shopping. The blog and podcast keep supporters engaged through the year, and building the site myself kept it true to the design.',
    },
    {
      heading: 'Key screens',
      body: 'The podcast, team, events and blog pages, followed by contact, mentorship, impact, goals and merch.',
      images: [
        img('design-approach', 'Podcast page and RightWay’s Soldiers team page'),
        img('design-events-blog', 'Events page and Check Our Blog page'),
        img('demo-contact', 'Contact page'),
        img('demo-mentorship', 'Mentorship page'),
        img('demo-blog', 'Check Our Blog section'),
        img('demo-impact', 'Our Impact statistics'),
        img('demo-goals', 'Our Goals section'),
        img('demo-merch', 'Shop RightWay Merch'),
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'Good nonprofit design balances emotion with action. With this much content, structure does most of the work, because each audience needs its own clear path. Designing and building the site myself kept the full journey in view, from the first visit to the final action.',
    },
  ],
}
