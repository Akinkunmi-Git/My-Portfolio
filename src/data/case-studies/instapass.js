import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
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
  subtitle: 'Finding and booking live events in a few taps.',
  role: 'UI/UX Designer',
  meta: [
    { label: 'Platform', value: 'Events Marketplace' },
    { label: 'Year', value: '2024' },
    { label: 'Tool', value: 'Figma' },
    { label: 'Duration', value: '1 Week' },
  ],
  hero: img('hero', 'InstaPass event page on a laptop'),
  sections: [
    {
      body: 'InstaPass is a web platform for discovering and buying tickets to sports, concerts, festivals, comedy and theater. A dark interface, bold red accents and strong typography reflect the energy of live entertainment.',
    },
    {
      columns: [
        {
          heading: 'The challenge',
          body: 'Ticket sites are often cluttered. Discovery is hard, the key details of what, where, when and how much get buried, and because buying tickets takes trust, the platform has to feel clear and reliable.',
          images: [img('problem', 'InstaPass mobile event page held in a hand')],
        },
        {
          heading: 'How I worked',
          body: 'I handled the full UI/UX process, from research and user flows to wireframes, high-fidelity screens and prototypes. The experience is built on a clear category structure, simple navigation and event pages that lead with the essentials.',
          images: [img('solution', 'InstaPass mobile event listing')],
        },
      ],
    },
    {
      heading: 'Outcome',
      body: 'Events are easy to browse by category, the details are visible at a glance, and buying, saving or sharing a ticket takes only a few steps. The visual energy stays without getting in the way of the information.',
    },
    {
      heading: 'Key screens',
      body: 'The event hero, the category grid, and the testimonials and partners section.',
      images: [
        img('key-hero', 'Event hero: Houston Rockets at LA'),
        img('key-categories', 'Event categories grid'),
        img('key-testimonials', 'Testimonials, partners and footer'),
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'A content-heavy marketplace becomes usable when each screen shows only what matters most. Imagery, typography and contrast can keep the energy high without making pages harder to scan.',
    },
  ],
}
