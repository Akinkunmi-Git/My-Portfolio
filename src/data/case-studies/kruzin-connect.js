import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('kruzin-connect', {
  hero: [2400, 1360],
  problem: [2400, 1650],
  solution: [2400, 1285],
  'user-flow': [2400, 1495],
})

export const kruzinConnect = {
  heading: 'Kruzin Connect',
  subtitle: 'Safe, simple rides from booking to arrival.',
  role: 'Product Designer & WordPress Developer',
  meta: [
    { label: 'Platform', value: 'Mobility' },
    { label: 'Year', value: '2023' },
    { label: 'Tool', value: 'Figma and WordPress' },
    { label: 'Duration', value: '2 Weeks' },
    { label: 'Website', value: 'kruzinconnect.com', href: 'https://kruzinconnect.com/', size: 'small' },
  ],
  hero: img('hero', 'Kruzin Connect website on a laptop and booking screen on a phone'),
  sections: [
    {
      body: 'Kruzin Connect is a ride-hailing platform that connects riders with drivers for everyday trips, including work, medical appointments and community services. The product includes a marketing website and a mobile app.',
    },
    {
      heading: 'The challenge',
      body: 'For many riders, reliable transportation is essential. Booking and taking a ride had to feel simple and safe, with clear information from booking to arrival, and the website had to explain the service clearly.',
      images: [img('problem', '“Our Mission” section of the Kruzin Connect website on a laptop')],
    },
    {
      heading: 'How I worked',
      body: 'I designed the website and app in Figma, covering the rider journey, booking and tracking flows, and a visual system shared by both. In the app, riders enter a destination, get matched with a nearby driver, and see the driver’s details, rating, live location and ETA, with call, chat and trip sharing always within reach. I then built the website in WordPress.',
      images: [img('solution', 'Destination search and driver-on-the-way screens')],
    },
    {
      heading: 'Outcome',
      body: 'Riders can book, track, pay and review their ride history in one place, with safety features at every stage. The website and app share one brand, and building the site myself kept it faithful to the design.',
    },
    {
      heading: 'Key screens',
      body: 'Booking a ride, the live route, payment and trip history.',
      images: [img('user-flow', 'Ride booking, live route, payment and trip history screens')],
    },
    {
      heading: 'Key takeaways',
      body: 'Trust in a ride app comes from small details: showing the right information at each stage and keeping safety features easy to reach. Building the website in WordPress showed me how the design holds up as a real product.',
    },
  ],
}
