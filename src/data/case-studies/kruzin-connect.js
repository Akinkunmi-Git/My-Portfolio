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
    { label: 'Year', value: '2026' },
    { label: 'Tool', value: 'Figma and Wordpress' },
    { label: 'Duration', value: '2 Weeks' },
  ],
  hero: img('hero', 'Kruzin Connect website on a laptop and booking screen on a phone'),
  sections: [
    {
      body: 'Kruzin Connect is a ride-hailing and mobility platform that connects riders with drivers for safe, reliable, and stress-free transportation. Riders can set a destination, get matched with a nearby driver, track their trip in real time, pay in-app, and access built-in safety features when needed. The platform is designed to reduce transportation barriers and make dependable mobility more accessible, including for people traveling to medical appointments, work, and community services. The product spans both a marketing website and a mobile app.',
    },
    {
      heading: 'Problem',
      body: 'For many people, reliable transportation is a genuine barrier, especially when getting to appointments, work, or essential services. Existing options may not always feel accessible, safe, or dependable, creating friction throughout the journey. The challenge was to design a mobility experience that makes booking and getting around feel simple and reassuring, while keeping riders informed from the moment they request a ride to the moment they arrive. The experience also needed to communicate the service clearly across both the marketing website and mobile app.',
      images: [img('problem', '“Our Mission” section of the Kruzin Connect website on a laptop')],
    },
    {
      heading: 'Solution',
      body: 'Kruzin Connect makes getting a ride feel simple and reassuring. Riders enter their destination, get matched with a nearby driver, and see everything they need in one place, including driver details and ratings, live location, ETA, and safety options such as call, chat, and trip sharing. In-app payments, a wallet, and ride history keep the experience connected beyond the trip itself. The marketing website explains the service and builds trust, while the mobile app supports the day-to-day journey, all brought together through a friendly green visual identity that communicates approachability, safety, and reliability.',
      images: [img('solution', 'Destination search and driver-on-the-way screens')],
    },
    {
      heading: 'My Role',
      body: 'The Kruzin Connect experience was designed end to end in Figma, covering both the marketing website and mobile app. The work included mapping the rider journey, designing the booking and tracking flows, and creating the visual system that connects both experiences. The marketing website was then developed in WordPress, carrying the approved design from Figma into a working product while keeping the visual direction consistent across the experience.',
    },
    {
      heading: 'User Flow',
      body: 'A rider opens the app, sets their pickup and destination, and gets matched with a nearby driver. From there, they can track the driver’s approach in real time, view the driver’s details and rating, and stay connected through call or chat. After the trip, they complete their payment, view their ride history, and can invite friends to the platform—all within one connected experience.',
      images: [img('user-flow', 'Ride booking, live route, payment and trip history screens')],
    },
    {
      heading: 'Demos',
      body: 'The experience brings together the marketing website and the core rider journey, from the “Where do you want to go?” booking screen and live map to driver matching, real-time tracking, driver details, and safety features. Riders can also manage in-app payments and their wallet, then access their ride history after each trip. The website is presented in a browser mockup, while the app is shown in phone mockups to reflect the two main parts of the experience.',
      images: [img('user-flow', 'Ride booking, live route, payment and trip history screens')],
    },
    {
      heading: 'Reflection',
      body: 'Designing Kruzin Connect taught me how much small design decisions can influence trust in a mobility experience. I was responsible for shaping the rider journey from booking and driver matching through real-time tracking, payment, and ride history, while also designing the marketing website that introduces the service. This meant deciding what information riders needed at each stage, where safety features should appear, and how to keep the experience clear across both the mobile app and website. Building the website in WordPress also gave me a closer understanding of how those design decisions translate into a live product. One decision that shaped the experience was keeping important safety and driver information visible during the ride rather than making riders search for it when they needed it.',
    },
  ],
}
