import { imageSet } from './images.js'

// Copy, layout and images are transcribed from The RightWay Foundation case-study design.
const img = imageSet('therightway-foundation', {
  hero: [2400, 1500],
  problem: [2400, 1500],
  solution: [2400, 1500],
  'design-approach': [2400, 2294],
  'demo-contact': [2400, 1500],
  'demo-mentorship': [2400, 1500],
  'demo-blog': [2400, 1500],
  'demo-impact': [2400, 1733],
  'demo-goals': [2400, 1733],
  'demo-merch': [2400, 1733],
})

export const therightwayFoundation = {
  heading: 'The Rightway Foundation',
  meta: [
    { label: 'Platform', value: 'NGO' },
    { label: 'Year', value: '2025' },
    { label: 'Tool', value: 'Figma and Wordpress' },
    { label: 'Duration', value: '3 Weeks' },
    { label: 'Website', value: 'therightwayfoundation.org', href: 'https://therightwayfoundation.org/', size: 'small' },
  ],
  hero: img('hero', 'The RightWay Foundation homepage on a laptop and phone'),
  sections: [
    {
      body: 'The RightWay Foundation is a Los Angeles-based nonprofit that supports transition-age foster youth (18–26) as they move toward stability and independence. For over 15 years, the organization has provided support in areas such as housing, mental health, financial literacy, and career development. Its website serves as the organization’s digital home, sharing its story, highlighting programs and events, and helping connect visitors with ways to donate, volunteer, mentor, or get involved.',
    },
    {
      heading: 'Problem',
      body: 'For a nonprofit like The RightWay Foundation, the website needs to communicate a serious mission while remaining warm, hopeful, and welcoming. It must also serve different audiences, from donors and mentors to young people seeking support. Visitors need to understand the organization’s impact, explore its programs and events, make donations, and access the shop without feeling overwhelmed. The challenge was to create a clear, trustworthy website that balances the emotional importance of the cause with the practical needs of the organization.',
      images: [img('problem', '“Ending the Foster Care to Homelessness Pipeline” video section on a laptop')],
    },
    {
      heading: 'Solution',
      body: 'The site leads with story and proof, using a mission-driven hero and real testimonials from the youth to communicate the cause and its impact from the start. An impact section reinforces this with measurable outcomes, while clear pathways help each visitor find their next step—whether that means donating, joining a program, becoming a mentor, attending an event, or shopping to support the organization. Programs are presented as clear areas of support, while the blog and podcast keep supporters connected throughout the year. The result is a website that creates an emotional connection while making it easy for visitors to take action.',
      images: [img('solution', '“What have we been up to?” events section on a laptop')],
    },
    {
      heading: 'My Role',
      body: 'The RightWay Foundation website was taken from concept through to a live product. The full experience was designed in Figma, covering content structure, user journeys, and visual direction, then developed in WordPress to bring the design to life. Owning both the design and development ensured the final website stayed consistent with the original vision, with minimal loss between design and implementation.',
    },
    {
      heading: 'Design Approach',
      body: 'The core of the approach was balancing emotion with action. I leaned on real photography of the youth, events, and community to keep the story human, paired with a warm gold-and-dark palette that feels hopeful and premium rather than somber. Impact stats give the mission credibility at a glance, and a recurring donate call-to-action keeps the primary action always within reach. With so many programs and events to house, a big part of the work was giving the content a clear structure — so a first-time visitor, a potential donor, and a foster youth looking for help can each find their path without friction.',
      images: [img('design-approach', 'Collage of RightWay Foundation page designs')],
    },
    {
      heading: 'Demos',
      body: 'The experience brings together the key parts of the RightWay Foundation website, from the mission-led homepage and hero video to the “What Have We Been Up To” events showcase, Operations pages, impact section, mentorship and program pages, merch shop, and blog. Each section is structured to help visitors understand the organization, explore its work, and find a clear way to get involved. The website was designed responsively for both desktop and mobile, with the screens presented in browser mockups to reflect the primary web experience.',
      images: [
        img('demo-contact', 'Contact page'),
        img('demo-mentorship', 'Mentorship page'),
        img('demo-blog', 'Check Our Blog section'),
        img('demo-impact', 'Our Impact statistics'),
        img('demo-goals', 'Our Goals section'),
        img('demo-merch', 'Shop RightWay Merch'),
      ],
    },
    {
      heading: 'Reflection',
      body: 'Designing and developing The RightWay Foundation site taught me how to balance emotional storytelling with practical function. The challenge was making a serious story feel hopeful while still guiding visitors toward clear actions like donating, joining a program, or getting involved. Designing and developing the site in WordPress also strengthened how I think about the full user journey, from the first interaction to the final action. One challenge was keeping the large amount of content organized without making the experience feel overwhelming.',
    },
  ],
}
