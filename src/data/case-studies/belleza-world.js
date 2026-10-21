import { imageSet } from './images.js'

// Copy, layout and images are transcribed from the Belleza Detty December case-study design.

const img = imageSet('belleza-world', {
  hero: [2400, 1500],
  problem: [1816, 903],
  solution: [2400, 1500],
  'user-flow': [2400, 1357],
  'key-1': [2400, 1694],
  'key-2': [2400, 1694],
  'key-3': [2400, 1266],
  'key-4': [2400, 1266],
  'key-5': [2400, 1380],
})

export const bellezaWorld = {
  heading: 'Belleza detty december',
  meta: [
    { label: 'Platform', value: 'E-commerce' },
    { label: 'Year', value: '2026' },
    { label: 'Tool', value: 'Figma and Claude Code' },
    { label: 'Duration', value: '3 Weeks' },
    { label: 'Website', value: 'bellezaworld.com', href: 'https://www.bellezaworld.com/', size: 'small' },
  ],
  hero: img('hero', 'Belleza Detty December site on a laptop and phone'),
  sections: [
    {
      body: 'Belleza Detty December is an e-commerce platform that helps people prepare for Nigeria’s festive season without the pressure of year-end shopping. Users choose a provision package, customize their basket, and pay in flexible installments before receiving their order in December.',
    },
    {
      heading: 'Problem',
      body: 'December shopping can put pressure on families, especially when provision prices are higher. The existing platform was also outdated and difficult to use. The challenge was to make the experience simpler while helping users plan and spread their payments throughout the year.',
      images: [img('problem', 'Belleza Detty December landing page with package selection')],
    },
    {
      heading: 'Solution',
      body: 'Belleza Detty December lets users pay for festive provisions in installments throughout the year and receive them in December. A new Basket feature lets users choose the products they need, while the redesigned flow guides them from package selection to basket and payment setup.',
      images: [img('solution', 'Sign-in screen on a laptop and phone')],
    },
    {
      heading: 'My Role',
      body: 'I redesigned the Belleza Detty December experience and built it into a working product. This included the user flows, interface, new Basket feature, and front-end development with Claude Code.',
    },
    {
      heading: 'User Flow',
      body: 'Users choose a package, select their slots, build their basket, and set up a flexible payment plan. They can then manage payments, track orders, choose delivery or collection, and invite others through referrals.',
      images: [img('user-flow', 'Flow: pick a package, choose slots, fill your basket, set up a payment plan')],
    },
    {
      heading: 'Key Screens / The Experience',
      body: 'The experience takes users from choosing a package to receiving their order. Key screens cover package selection, building a Basket, setting up payments, tracking progress, and choosing delivery or collection. Referrals and Learn & Explore help keep users engaged throughout the year. The experience was designed mobile-first.',
      images: [
        [
          img('key-1', '5000 Naira savings and member stats screens'),
          img('key-2', 'How Detty December works in four steps'),
        ],
        img('key-3', 'Home, payments, payment details and delivery screens'),
        img('key-4', 'Settings, change password and delivery information screens'),
        img('key-5', 'Referral, announcements and learn & explore screens'),
      ],
    },
    {
      heading: 'Reflection',
      body: 'Redesigning and building Belleza Detty December taught me to focus on the full user journey, not just individual screens. Simplifying the flows and adding the Basket feature showed me the value of giving users more control. Building it with Claude Code also helped connect the design and development process.',
    },
  ],
}
