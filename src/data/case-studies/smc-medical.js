/*
  Copy is transcribed exactly from the Figma export.
  NOTE: most of this text describes The RightWay Foundation, not SMC Medical Consult —
  replace it once the correct SMC copy is available.
*/
const img = (name) => `/assets/projects/smc-medical/${name}.webp`

export const smcMedical = {
  meta: [
    { label: 'Platform', value: 'NGO' },
    { label: 'Year', value: '2026' },
    { label: 'Tool', value: 'Figma and Wordpress', size: 'small' },
    { label: 'Tool', value: 'therightwayfoundation.org/', href: 'https://therightwayfoundation.org/', size: 'xsmall' },
    { label: 'Duration', value: '4 Weeks' },
  ],
  hero: { src: img('hero'), width: 1263, height: 772, alt: 'SMC Medical Consult homepage shown on a laptop' },
  sections: [
    {
      body: 'The RightWay Foundation is a Los Angeles-based nonprofit that supports transition-age foster youth (18–26) as they move toward stability and independence. For over 15 years, the organization has provided support in areas such as housing, mental health, financial literacy, and career development. Its website serves as the organization’s digital home, sharing its story, highlighting programs and events, and helping connect visitors with ways to donate, volunteer, mentor, or get involved.',
    },
    {
      heading: 'Problem:',
      body: 'For a nonprofit like The RightWay Foundation, the website needs to communicate a serious mission while remaining warm, hopeful, and welcoming. It must also serve different audiences, from donors and mentors to young people seeking support. Visitors need to understand the organization’s impact, explore its programs and events, make donations, and access the shop without feeling overwhelmed. The challenge was to create a clear, trustworthy website that balances the emotional importance of the cause with the practical needs of the organization.',
      images: [{ src: img('problem'), width: 1209, height: 781, alt: '“Our Commitment to Excellence” section shown on a laptop' }],
    },
    {
      heading: 'Solution:',
      body: 'The site leads with story and proof, using a mission-driven hero and real testimonials from the youth to communicate the cause and its impact from the start. An impact section reinforces this with measurable outcomes, while clear pathways help each visitor find their next step—whether that means donating, joining a program, becoming a mentor, attending an event, or shopping to support the organization. Programs are presented as clear areas of support, while the blog and podcast keep supporters connected throughout the year. The result is a website that creates an emotional connection while making it easy for visitors to take action.',
      images: [{ src: img('solution'), width: 1209, height: 756, alt: '“On Demand Services” pricing section shown on a laptop' }],
    },
    {
      heading: 'My Role',
      body: 'The RightWay Foundation website was taken from concept through to a live product. The full experience was designed in Figma, covering content structure, user journeys, and visual direction, then developed in WordPress to bring the design to life. Owning both the design and development ensured the final website stayed consistent with the original vision, with minimal loss between design and implementation.',
    },
    {
      heading: 'Design Approach',
      body: 'The core of the approach was balancing emotion with action. I leaned on real photography of the youth, events, and community to keep the story human, paired with a warm gold-and-dark palette that feels hopeful and premium rather than somber. Impact stats give the mission credibility at a glance, and a recurring donate call-to-action keeps the primary action always within reach. With so many programs and events to house, a big part of the work was giving the content a clear structure — so a first-time visitor, a potential donor, and a foster youth looking for help can each find their path without friction.',
      images: [{ src: img('design-approach'), width: 1209, height: 1057, alt: 'Collage of SMC Medical Consult page designs' }],
    },
    {
      heading: 'Demos',
      body: 'The experience brings together the key parts of the RightWay Foundation website, from the mission-led homepage and hero video to the “What Have We Been Up To” events showcase, Operations pages, impact section, mentorship and program pages, merch shop, and blog. Each section is structured to help visitors understand the organization, explore its work, and find a clear way to get involved. The website was designed responsively for both desktop and mobile, with the screens presented in browser mockups to reflect the primary web experience.',
      images: [
        { src: img('demo-divisions'), width: 1209, height: 922, alt: '“Divisions of Selected Medical Consultants” section' },
        { src: img('demo-engagement-models'), width: 1209, height: 745, alt: '“Engagement Models Built Around Your Needs” section' },
        { src: img('demo-service-lines'), width: 1209, height: 745, alt: '“Our Service Lines” section' },
        { src: img('demo-how-it-works'), width: 1209, height: 676, alt: '“How It Works” step list' },
        { src: img('demo-forms'), width: 1209, height: 1194, alt: 'Service request forms for Post-Op Care and Adult Residential Care' },
      ],
    },
    {
      heading: 'Reflection',
      body: 'Designing and developing The RightWay Foundation site taught me how to balance emotional storytelling with practical function. The challenge was making a serious story feel hopeful while still guiding visitors toward clear actions like donating, joining a program, or getting involved. Designing and developing the site in WordPress also strengthened how I think about the full user journey, from the first interaction to the final action. One challenge was keeping the large amount of content organized without making the experience feel overwhelming.',
    },
  ],
}
