import { imageSet } from './images.js'

// Copy, layout and images are transcribed from the Tapplay Landing Page case-study design.
const img = imageSet('tapplay-landing-page', {
  hero: [2400, 1500],
  challenge: [2400, 1728],
  'design-approach': [2400, 2100],
})

export const tapplayLandingPage = {
  heading: 'Tapplay Landing Page',
  meta: [
    { label: 'Platform', value: 'Music App' },
    { label: 'Year', value: '2024' },
    { label: 'Tool', value: 'Figma' },
    { label: 'Duration', value: '2 Days' },
  ],
  hero: img('hero', 'TapPlay landing page hero on a laptop'),
  sections: [
    {
      body: 'After completing the TapPlay mobile app, I designed the landing page as the product’s first point of interaction. The goal was to clearly introduce TapPlay, explain how it works, and give visitors a simple reason to explore the product further.',
    },
    {
      heading: 'The Goal / Challenge',
      body: 'The challenge was to help first-time visitors quickly understand TapPlay and its value. Since tapping physical merchandise to unlock digital content was a new idea, the landing page needed to explain it simply without overwhelming users. It also needed to show artists and fans how TapPlay works before guiding them to download the app.',
      images: [img('challenge', '“How TapPlay works” and Featured Drops on an angled laptop')],
    },
    {
      heading: 'My Role',
      body: 'I designed the TapPlay landing page end to end, building on the completed mobile app. This included the page structure, content flow, layout, and visual design. The focus was on deciding what to show, how to present it, and how to carry the app’s design language into a clear and engaging web experience.',
    },
    {
      heading: 'Design Approach',
      body: 'I structured the page to explain TapPlay clearly. The hero introduces the product, while the “For Artists” and “For Fans” sections show how it works. A three-step guide explains the NFC experience, with Featured Drops and testimonials adding context and trust. The app’s visual style was carried over for consistency.',
      images: [img('design-approach', 'Landing page sections: hero, For Artists, For Fans, How it works, Featured Drops, testimonials')],
    },
    {
      heading: 'Reflection',
      body: 'Designing this taught me that a landing page is more about simplifying than adding. The app already had the value, so my focus was on showing the most important information clearly. Keeping the same visual style also helped the landing page feel like a natural part of the product. One challenge was adapting the app’s design to the web while keeping its original look and feel.',
    },
  ],
}
