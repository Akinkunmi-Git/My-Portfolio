import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('briskpay', {
  hero: [2400, 1350],
  features: [2400, 1350],
  'send-money': [2400, 1350],
  'virtual-cards': [2400, 1350],
  sections: [2400, 1350],
  'full-page': [2400, 4000],
})

export const briskpay = {
  heading: 'BriskPay',
  subtitle: 'Fast payments, explained in one clean scroll.',
  role: 'Product Designer',
  meta: [
    { label: 'Project', value: 'Personal' },
    { label: 'Platform', value: 'Fintech' },
    { label: 'Type', value: 'Landing Page' },
    { label: 'Tool', value: 'Figma' },
  ],
  hero: img('hero', 'BriskPay landing page on a laptop, beside the project intro'),
  sections: [
    {
      body: 'BriskPay is a personal project: a concept payments app for splitting bills, sending money abroad and spending with a virtual card. I designed its landing page, which introduces the app under the promise “Fast payments. Infinite opportunities.”',
    },
    {
      heading: 'The challenge',
      body: 'A payments app asks people to trust it with their money, and BriskPay does several things at once. The page had to explain each feature quickly, make cross-border rates easy to compare, and give visitors enough confidence to download the app.',
      images: [img('features', '“Designed for you” feature cards in a browser')],
    },
    {
      heading: 'How I worked',
      body: 'I structured the page as a single story: a bright, people-led hero, then swipeable feature cards for bill splitting, smart planning and savings goals, a country-by-country rate table for international transfers, and colourful virtual cards leading into a clear call to get started.',
      images: [img('send-money', '“Send money anywhere” rate table in a browser')],
    },
    {
      heading: 'Outcome',
      body: 'Visitors can understand what BriskPay does, compare transfer rates and see the virtual card before they reach the call to action, all in one scroll.',
    },
    {
      heading: 'Key screens',
      body: 'The virtual cards section, the main sections side by side, and the full landing page from top to bottom.',
      images: [
        img('virtual-cards', '“Move money anytime” virtual cards section in a browser'),
        img('sections', 'Welcome, features and virtual cards sections in browsers'),
        img('full-page', 'BriskPay landing page, top to bottom, with each section labelled'),
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'For a financial product, clarity builds trust. Showing real rates and a real card does more than describing them, and keeping each section to one idea stops a feature-rich product from feeling complicated.',
    },
  ],
}
