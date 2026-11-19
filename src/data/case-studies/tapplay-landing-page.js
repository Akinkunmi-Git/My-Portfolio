import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('tapplay-landing-page', {
  hero: [2400, 1500],
  challenge: [2400, 1651],
  'design-approach': [2400, 6141],
})

export const tapplayLandingPage = {
  heading: 'TapPlay Landing Page',
  subtitle: 'Explaining a new idea to first-time visitors.',
  role: 'Landing Page Designer',
  meta: [
    { label: 'Platform', value: 'Music App' },
    { label: 'Year', value: '2025' },
    { label: 'Tool', value: 'Figma' },
    { label: 'Duration', value: '2 Days' },
  ],
  hero: img('hero', 'TapPlay landing page hero on a laptop'),
  sections: [
    {
      body: 'After designing the TapPlay app, I designed its landing page, the product’s first point of contact. Its job is to introduce TapPlay, explain how it works, and give visitors a reason to download the app.',
    },
    {
      heading: 'The challenge',
      body: 'Tapping physical merchandise to unlock digital content was a new idea. The page had to explain it simply, show artists and fans what TapPlay offers each of them, and guide them to the app without overwhelming them.',
      images: [img('challenge', '“How TapPlay works” and Featured Drops on an angled laptop')],
    },
    {
      heading: 'How I worked',
      body: 'I designed the page end to end, from structure and content flow to visual design. The hero introduces the product, the “For Artists” and “For Fans” sections speak to each audience, a three-step guide explains the NFC experience, and Featured Drops and testimonials add context and trust. The app’s visual style carries through for consistency.',
      images: [img('design-approach', 'TapPlay landing page, top to bottom')],
    },
    {
      heading: 'Outcome',
      body: 'In one scroll, a visitor learns what TapPlay is, how it works and why it matters to them, and the page feels like a natural part of the product.',
    },
    {
      heading: 'Key takeaways',
      body: 'A landing page is about simplifying, not adding. The app already had the value, so the work was choosing what to show and how. The main challenge was adapting the app’s design to the web while keeping its look and feel.',
    },
  ],
}
