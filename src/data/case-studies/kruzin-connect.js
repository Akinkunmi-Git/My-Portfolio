import { imageSet } from './images.js'

// Copy, layout and images are transcribed from the Kruzin Connect case-study design.
const img = imageSet('kruzin-connect', {
  hero: [2400, 1360],
  problem: [2400, 1650],
  solution: [2400, 1285],
  'user-flow': [2400, 1495],
})

export const kruzinConnect = {
  heading: 'Kruzin Connect',
  meta: [
    { label: 'Platform', value: 'Mobility' },
    { label: 'Year', value: '2023' },
    { label: 'Tool', value: 'Figma and Wordpress' },
    { label: 'Duration', value: '2 Weeks' },
    { label: 'Website', value: 'kruzinconnect.com', href: 'https://kruzinconnect.com/', size: 'small' },
  ],
  hero: img('hero', 'Kruzin Connect website on a laptop and booking screen on a phone'),
  sections: [
    {
      body: 'Kruzin Connect is a ride-hailing platform that connects riders with drivers for safe and reliable transportation. Riders can set a destination, find a nearby driver, track their trip, pay in the app, and use safety features when needed. The platform supports everyday trips, including travel to work, medical appointments, and community services. The product includes both a website and mobile app.',
    },
    {
      heading: 'Problem',
      body: 'Reliable transportation can be a challenge, especially when getting to work, appointments, or essential services. The goal was to make booking and taking a ride simple, safe, and easy to follow. Riders needed clear information from booking to arrival, while the website and app needed to clearly explain the service.',
      images: [img('problem', '“Our Mission” section of the Kruzin Connect website on a laptop')],
    },
    {
      heading: 'Solution',
      body: 'Kruzin Connect makes booking a ride simple and clear. Riders can enter a destination, get matched with a nearby driver, and see driver details, ratings, live location, and ETA. Safety features like call, chat, and trip sharing are also built into the app. Payments, wallet, and ride history keep everything in one place. The website explains the service, while the app supports the full ride experience.',
      images: [img('solution', 'Destination search and driver-on-the-way screens')],
    },
    {
      heading: 'My Role',
      body: 'The Kruzin Connect experience was designed in Figma across the marketing website and mobile app. The work covered the rider journey, booking and tracking flows, and the visual system connecting both experiences. The marketing website was then built in WordPress, bringing the Figma designs into a working website while keeping the brand and experience consistent.',
    },
    {
      heading: 'User Flow',
      body: 'A rider opens the app, enters their pickup and destination, and gets matched with a nearby driver. They can track the driver, view their details and rating, and stay connected through calls or chat. After the trip, they can pay, check their ride history, and invite friends—all in one simple experience.',
      images: [img('user-flow', 'Ride booking, live route, payment and trip history screens')],
    },
    {
      heading: 'Demos',
      body: 'The experience covers both the marketing website and the rider journey. Riders can book a trip, get matched with a driver, track the ride, view driver details, and access safety features. They can also manage payments, their wallet, and ride history. The website is shown in a browser mockup, while the app is presented in phone mockups.',
      images: [img('user-flow', 'Ride booking, live route, payment and trip history screens')],
    },
    {
      heading: 'Reflection',
      body: 'Working on Kruzin Connect taught me how small design choices can build trust. I worked on the rider journey, from booking and driver matching to tracking, payment, and ride history, as well as the marketing website. I learned how to show the right information at each stage and keep safety features easy to access. Building the website in WordPress also helped me understand how the design works as a real product.',
    },
  ],
}
