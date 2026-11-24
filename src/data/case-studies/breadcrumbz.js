import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('breadcrumbz', {
  hero: [2400, 1350],
  'share-and-plan': [2400, 1350],
  'plan-with-ai': [2400, 1350],
  onboarding: [2400, 1350],
  feed: [2400, 1350],
  'map-tipping': [2400, 1350],
  'my-profile': [2400, 1350],
  messages: [2400, 1350],
  'trip-dashboard': [2400, 1350],
  'book-flight': [2400, 1350],
})

export const breadcrumbz = {
  heading: 'Breadcrumbz Mobile App',
  subtitle: 'Discover the world through the lenses of others.',
  role: 'Product Designer',
  meta: [
    { label: 'Platform', value: 'Travel' },
    { label: 'Year', value: '2024' },
    { label: 'Tool', value: 'Figma' },
    { label: 'Duration', value: '4 Weeks' },
  ],
  hero: img('hero', 'Breadcrumbz app screens on three phones, beside the project intro'),
  sections: [
    {
      body: 'Breadcrumbz is a social travel app where people share “breadcrumbs” of the places they love, plan trips with an AI assistant, and book flights and stays. I designed the iOS app in Figma, from onboarding to booking.',
    },
    {
      heading: 'The challenge',
      body: 'Planning a trip means jumping between review sites, blogs, social media and booking apps. Information is scattered, and it is hard to discover places through the experiences of real people.',
      images: [img('share-and-plan', 'Sharing places and planning a trip with AI, side by side')],
    },
    {
      heading: 'How I worked',
      body: 'I reviewed user needs with the product manager, then designed two connected halves. On the social side, travellers share breadcrumbs, browse a feed of places from other people, explore them on a map, save favourites and tip the creators who shared them. On the planning side, they chat with an AI planner, pick destinations from visual suggestions, build an itinerary, track budgets and savings on a trip dashboard, message other travellers and book flights. I tested the flows informally with the team and built interactive prototypes.',
      images: [img('plan-with-ai', 'Six-step flow for planning a trip with the AI assistant')],
    },
    {
      heading: 'Outcome',
      body: 'A traveller can find inspiration from real people, turn it into a planned trip and book it, all without leaving the app. The designs were approved and handed off to developers.',
    },
    {
      heading: 'Key screens',
      body: 'Onboarding, the feed, map and tipping, your profile, messages, the trip dashboard and booking a flight.',
      images: [
        img('onboarding', 'Onboarding: splash, welcome, sign up, log in, profile and interests'),
        img('feed', 'Feed, breadcrumb details, notifications and profiles'),
        img('map-tipping', 'Map, breadcrumb, saved crumbz and tipping a creator'),
        img('my-profile', 'My profile and adding a breadcrumb'),
        img('messages', 'Messages, chat and video call'),
        img('trip-dashboard', 'Trip dashboard, savings goal, calendar, stops and stays'),
        img('book-flight', 'Booking a flight from traveller details to confirmation'),
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'Travel discovery feels personal when recommendations come from people rather than ratings. Linking the social feed to planning and booking meant every step had to be simple and clear. Next, I would test the breadcrumb format with travellers to learn how they balance following trips and sharing their own.',
    },
  ],
}
