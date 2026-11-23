import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('breadcrumbz-ai', {
  hero: [2400, 1350],
  responsive: [2400, 1350],
  'sign-up': [2400, 1350],
  'sign-up-responsive': [2400, 1350],
})

export const breadcrumbzAi = {
  heading: 'Breadcrumbz.ai',
  subtitle: 'Travel smarter. Book faster. All from your phone.',
  role: 'Product Designer',
  meta: [
    { label: 'Project', value: 'Personal' },
    { label: 'Platform', value: 'Travel / AI' },
    { label: 'Type', value: 'Responsive Web' },
    { label: 'Tool', value: 'Figma' },
  ],
  hero: img('hero', 'Breadcrumbz.ai landing page on a laptop, beside the project intro'),
  sections: [
    {
      body: 'Breadcrumbz.ai is a personal project exploring Breadcrumbz as an AI travel assistant that books flights, hotels and restaurants. I designed its responsive landing page and sign-up experience.',
    },
    {
      heading: 'The challenge',
      body: 'The landing page had to make an AI assistant feel friendly and trustworthy, and the sign-up had to help people choose a plan and verify their account without losing them along the way, on any screen size.',
      images: [img('responsive', 'Landing page on a laptop, tablet and phone')],
    },
    {
      heading: 'How I worked',
      body: 'I used playful travel illustrations to keep the product approachable, and designed the layouts for desktop, tablet and mobile together. The sign-up compares three plans, confirms the chosen one, and lets people verify by email or phone in a single step.',
      images: [img('sign-up', 'Choose a plan and verify by email or phone')],
    },
    {
      heading: 'Outcome',
      body: 'Visitors can go from the landing page to a verified account in a few steps, and the flow re-flows cleanly from desktop to tablet, with plan cards stacking one by one on mobile.',
    },
    {
      heading: 'Key screens',
      body: 'The sign-up flow on tablet and mobile.',
      images: [img('sign-up-responsive', 'Sign-up and verification on tablet and mobile')],
    },
    {
      heading: 'Key takeaways',
      body: 'A sign-up flow is part of the product’s first impression. Designing each breakpoint deliberately, rather than shrinking the desktop layout, kept the flow easy on every screen.',
    },
  ],
}
