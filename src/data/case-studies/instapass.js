import { imageSet } from './images.js'

/*
  Copy and layout are transcribed from the InstaPass case-study design.
  NOTE: the design's Solution text describes a travel app (Breadcrumbz), not InstaPass —
  replace it once the correct InstaPass copy is available.
*/
const img = imageSet('instapass', {
  hero: [2400, 1728],
  problem: [2400, 2067],
  solution: [2400, 2067],
  'key-hero': [2400, 1326],
  'key-categories': [2400, 2171],
  'key-testimonials': [2400, 2067],
})

export const instapass = {
  heading: 'InstaPass',
  meta: [
    { label: 'Platform', value: 'Events Marketplace' },
    { label: 'Year', value: '2024' },
    { label: 'Tool', value: 'Figma' },
    { label: 'Duration', value: '1 Week' },
  ],
  hero: img('hero', 'InstaPass event page on a laptop'),
  sections: [
    {
      body: 'InstaPass is a web platform for discovering and buying tickets to live events, including sports, concerts, festivals, comedy, and theater. The experience is designed for quick discovery, letting users find an event, browse by category, and buy, save, or share tickets with ease. The visual design uses a dark interface, bold red accents, and strong typography to reflect the energy of live entertainment.',
    },
    {
      columns: [
        {
          heading: 'Problem',
          body: 'Buying event tickets online can be frustrating. Listings are often cluttered, discovery can be difficult, and important details like what, where, when, and how much can be hard to find. Since buying tickets requires trust, the platform also needs to feel clear and reliable.',
          images: [img('problem', 'InstaPass mobile event page held in a hand')],
        },
        {
          heading: 'Solution',
          body: 'I designed a simple travel experience that helps users discover places through real travelers. Users can explore breadcrumbz, view places, photos, and tips, and use them to plan their trips. The experience makes travel discovery personal, visual, and easy to use.',
          images: [img('solution', 'InstaPass mobile event listing')],
        },
      ],
    },
    {
      heading: 'My Role',
      body: 'I handled the full UI/UX design process, from research and user flows to wireframes, visual design, high-fidelity screens, and prototypes. I focused on clear hierarchy, simple navigation, an easy-to-use category structure, and a consistent design that balances rich visuals with usability.',
    },
    {
      heading: 'Key Screens',
      body: 'A few key moments define the experience',
      images: [
        img('key-hero', 'Event hero: Houston Rockets at LA'),
        img('key-categories', 'Event categories grid'),
        img('key-testimonials', 'Testimonials, partners and footer'),
      ],
    },
    {
      heading: 'Reflection',
      body: 'The biggest lesson from InstaPass was learning how to simplify a content-heavy events marketplace without losing its energy. I focused on showing the most important information while using imagery, typography, and contrast to keep the experience engaging, clear, and easy to scan.',
    },
  ],
}
