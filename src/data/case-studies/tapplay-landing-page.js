import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('tapplay-landing-page', {
  hero: [2400, 1350],
  'web-and-app': [2400, 1350],
  'how-it-works': [2400, 1350],
  sections: [2400, 1350],
  'full-page': [2400, 4250],
})

export const tapplayLandingPage = {
  heading: 'TapPlay Landing Page',
  subtitle: 'One tap from merch to music, explained in one scroll.',
  role: 'Landing Page Designer',
  meta: [
    { label: 'Platform', value: 'Music App' },
    { label: 'Year', value: '2025' },
    { label: 'Tool', value: 'Figma' },
    { label: 'Duration', value: '2 Days' },
  ],
  hero: img('hero', 'TapPlay landing page hero on a laptop, beside the project intro'),
  sections: [
    {
      body: 'After designing the TapPlay app, I designed its landing page. It introduces TapPlay’s NFC-enabled merch, where one tap unlocks exclusive music, artist profiles, ticket drops and fan rewards, and gives visitors a reason to download the app.',
    },
    {
      heading: 'The challenge',
      body: 'Tapping physical merchandise to unlock digital content was a new idea. The page had to explain it simply, speak to both artists and fans, and hand people straight into the app without overwhelming them.',
      images: [img('web-and-app', 'The landing page on a laptop beside the TapPlay app on two phones')],
    },
    {
      heading: 'How I worked',
      body: 'I designed the page end to end, from structure and content flow to visual design. The hero introduces the product, “For artists” and “For fans” sections speak to each audience, and a three-step guide (tap the merch, unlock the content, then stream, collect and earn rewards) explains the NFC experience before the featured drops. Testimonials, a newsletter and partners add trust, and the app’s visual style carries through so the site and app feel like one ecosystem.',
      images: [img('how-it-works', '“How TapPlay works” three-step section in a browser')],
    },
    {
      heading: 'Outcome',
      body: 'In one scroll, a visitor learns what TapPlay is, how it works and why it matters to them, and moves from a merch tap to a sign-up and into the app.',
    },
    {
      heading: 'Key screens',
      body: 'The audience, drops and testimonial sections, then the whole page from top to bottom.',
      images: [
        img('sections', 'For artists and fans, Featured Drops, and testimonials sections in browsers'),
        img('full-page', 'TapPlay landing page, top to bottom, with each section labelled'),
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'A landing page is about simplifying, not adding. The app already had the value, so the work was choosing what to show and in what order. The main challenge was adapting the app’s design to the web while keeping its look and feel.',
    },
  ],
}
