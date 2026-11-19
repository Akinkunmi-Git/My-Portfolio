import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('breadcrumbz', {
  hero: [2400, 1600],
  problem: [2400, 2051],
  solution: [2400, 2051],
  'user-flow': [2400, 1135],
  'key-1': [2400, 2122],
  'key-2': [2400, 2122],
  'key-3': [2400, 1264],
  'key-4': [2400, 1264],
  'key-5': [2400, 1694],
})

export const breadcrumbz = {
  heading: 'Breadcrumbz',
  subtitle: 'Travel planning built on real trips, not reviews.',
  role: 'Product Designer',
  meta: [
    { label: 'Platform', value: 'Travel' },
    { label: 'Year', value: '2024' },
    { label: 'Tool', value: 'Figma' },
    { label: 'Duration', value: '4 Weeks' },
  ],
  hero: img('hero', 'Breadcrumbz welcome screen on a phone held in two hands'),
  sections: [
    {
      body: 'Breadcrumbz is a travel app where people follow “breadcrumbz”: trails of places, photos and tips shared by other travelers. From a single journey, users can discover places, plan and book a trip, and share their own.',
    },
    {
      columns: [
        {
          heading: 'The challenge',
          body: 'Planning a trip means jumping between review sites, blogs and social media. Information is scattered, and it is hard to discover places through the experiences of real people.',
          images: [img('problem', 'Welcome screen and trip feed')],
        },
        {
          heading: 'How I worked',
          body: 'I designed the end-to-end experience in Figma, from the user journey to high-fidelity screens and an interactive prototype. Real trips became trails others can follow, with discovery, planning and booking in one flow.',
          images: [img('solution', 'Profile and trip detail screens')],
        },
      ],
    },
    {
      heading: 'Outcome',
      body: 'A traveler can follow a trail, explore it through maps and city guides, build their own route with flights and stays, and share the trip afterwards, all without leaving the app. The prototype covers the whole journey, from first inspiration to booking.',
    },
    {
      heading: 'Key screens',
      body: 'The user flow, followed by adding breadcrumbz, trip planning, maps and guides, booking and payment.',
      images: [
        img('user-flow', 'User flow from messages and trip planning to booking and review'),
        [
          img('key-1', 'Add breadcrumbz and trip planner screens'),
          img('key-2', 'Trip budget and traveller details screens'),
        ],
        img('key-3', 'Feed, trip progress, map and city guide screens'),
        img('key-4', 'Place detail, calendar, trip photos and payment screens'),
        img('key-5', 'Welcome screens about tips from friends and capturing moments'),
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'Travel discovery feels personal when recommendations come from people rather than ratings. Keeping discovery, planning and booking in one flow meant every step had to be simple and clear. Next, I would test the trail format with travelers to learn how they balance following trips and creating their own.',
    },
  ],
}
