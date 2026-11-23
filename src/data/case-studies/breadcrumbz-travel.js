import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('breadcrumbz-travel', {
  hero: [2400, 1350],
  'web-and-mobile': [2400, 1350],
  'web-flight': [2400, 1619],
  'web-hotel': [2400, 1619],
  'web-bookings': [2400, 1891],
  'web-ai-assistant': [2400, 1891],
  'web-rewards': [2400, 1619],
  'mobile-flight': [2400, 1350],
  'mobile-ai-assistant': [2400, 1350],
  'mobile-rewards': [2400, 1350],
})

export const breadcrumbzTravel = {
  heading: 'Breadcrumbz Travel',
  subtitle: 'An AI travel companion for flights, hotels and trips.',
  role: 'Product Designer',
  meta: [
    { label: 'Project', value: 'Personal' },
    { label: 'Platform', value: 'Travel / AI' },
    { label: 'Type', value: 'Web & Mobile App' },
    { label: 'Tool', value: 'Figma' },
  ],
  hero: img('hero', 'Breadcrumbz Travel web app on a laptop, beside the project intro'),
  sections: [
    {
      body: 'Breadcrumbz Travel is a personal project exploring a new product direction for Breadcrumbz: a web and mobile app to search and book flights and hotels, manage trips, chat with an AI assistant and earn rewards.',
    },
    {
      heading: 'The challenge',
      body: 'Booking travel involves many steps, and people plan on one device and travel with another. The product had to make search and checkout quick, keep every booking in one place, and work just as well on a laptop as on a phone.',
      images: [img('web-and-mobile', 'The web app on a laptop beside the mobile app on phones')],
    },
    {
      heading: 'How I worked',
      body: 'I designed the web and mobile apps as one product: plan on desktop, travel with mobile. Flight and hotel booking each run from search to confirmation in a few focused screens, bookings and trip changes live in one place, and an AI assistant answers questions about the trip. A travel wallet and referral programme reward loyalty.',
      images: [img('web-flight', 'Web flight booking from search to trip confirmation')],
    },
    {
      heading: 'Outcome',
      body: 'Travellers can search, book, change and review their trips on either device, with the assistant and their rewards always one tap away.',
    },
    {
      heading: 'Key screens',
      body: 'Hotel booking, bookings, the AI assistant and rewards on the web, then booking, the assistant and rewards on mobile.',
      images: [
        img('web-hotel', 'Web hotel booking from search to confirmation'),
        img('web-bookings', 'Upcoming and past bookings on the web'),
        img('web-ai-assistant', 'AI assistant chat and settings on the web'),
        img('web-rewards', 'Travel wallet, companions and referral rewards on the web'),
        img('mobile-flight', 'Mobile flight booking in five screens'),
        img('mobile-ai-assistant', 'Mobile AI assistant, saved chats and travel preferences'),
        img('mobile-rewards', 'Mobile referral and rewards screens'),
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'Designing web and mobile side by side made it easy to decide what each device is best for. Short, focused booking steps matter more than showing everything at once.',
    },
  ],
}
