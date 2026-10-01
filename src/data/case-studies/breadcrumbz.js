import { imageSet } from './images.js'

// Copy, layout and images are transcribed from the Breadcrumbz case-study design.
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
  meta: [
    { label: 'Platform', value: 'Travel' },
    { label: 'Year', value: '2024' },
    { label: 'Tool', value: 'Figma' },
    { label: 'Duration', value: '4 Weeks' },
  ],
  hero: img('hero', 'Breadcrumbz welcome screen on a phone held in two hands'),
  sections: [
    {
      body: 'Breadcrumbz is a travel app that helps people discover places through real travel experiences. Users can follow “breadcrumbz” — trails of places, photos, and tips shared by other travelers. They can explore journeys, plan trips, book, and share their own experiences. The app is designed to feel personal, visual, and easy to use.',
    },
    {
      columns: [
        {
          heading: 'Problem',
          body: 'Planning a trip often means searching through review sites, blogs, and social media. Information can be scattered, making it hard to find places through real experiences. The goal was to create one simple place where travelers could discover places, get recommendations, and plan their trips.',
          images: [img('problem', 'Welcome screen and trip feed')],
        },
        {
          heading: 'Solution',
          body: 'Breadcrumbz turns real travel experiences into journeys others can follow. Users can share places, photos, and tips, while others can explore these trails to discover places and plan trips. From discovery to planning and booking, everything is brought together in one simple flow.',
          images: [img('solution', 'Profile and trip detail screens')],
        },
      ],
    },
    {
      heading: 'My Role',
      body: 'The end-to-end experience for Breadcrumbz was designed from mapping the user journey to creating the final high-fidelity designs and interactive prototype. The focus was on making travel discovery feel personal and effortless, with a simple visual flow that lets users explore real journeys, plan their own trips, and share breadcrumbz with others.',
    },
    {
      heading: 'User Flow',
      body: 'A traveler starts by exploring a breadcrumb trail and discovering places along the journey. They can view maps, city guides, and trip details, then create their own route by adding stops and booking flights and stays. After the trip, they can share their own places, photos, and tips for others to discover.',
      images: [img('user-flow', 'User flow from messages and trip planning to booking and review')],
    },
    {
      heading: 'Key Screens / The Experience',
      body: 'Key screens include adding breadcrumbs, following trips, exploring places through maps and guides, planning itineraries, booking flights and stays, and discovering tips shared by other travelers.',
      images: [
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
      heading: 'Reflection',
      body: 'Working on Breadcrumbz taught me to focus on the full user journey, not just individual screens. The goal was to make travel discovery feel personal by bringing recommendations, planning, and booking into one experience. It also pushed me to simplify the flow and make each step clear and easy to use.',
    },
  ],
}
