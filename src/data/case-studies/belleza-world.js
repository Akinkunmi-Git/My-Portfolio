import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.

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
  heading: 'Belleza Detty December',
  subtitle: 'Spreading the cost of the festive season across the year.',
  role: 'Product Designer & Developer',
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
      body: 'Belleza Detty December is an e-commerce platform for Nigeria’s festive season. Users choose a provision package, customize their basket, and pay in installments before their order arrives in December.',
    },
    {
      heading: 'The challenge',
      body: 'December provisions arrive when prices are at their highest, which puts real pressure on families. The existing platform was also outdated and hard to use, so the task was to make planning and paying for the season simple enough to do all year.',
      images: [img('problem', 'Belleza Detty December landing page with package selection')],
    },
    {
      heading: 'How I worked',
      body: 'I redesigned the experience end to end and built the front end with Claude Code. The new flow guides users from choosing a package and slots to a new Basket feature, where they pick the products they need, and on to a flexible payment plan. From there they can track payments and orders, choose delivery or collection, and invite others through referrals. Everything was designed mobile-first.',
      images: [img('solution', 'Sign-in screen on a laptop and phone')],
    },
    {
      heading: 'Outcome',
      body: 'Families can plan for December from any point in the year, choose exactly what goes into their basket, and see their progress at a glance. Designing and building the product myself kept what shipped true to the design.',
    },
    {
      heading: 'Key screens',
      body: 'The journey from package to payment plan, followed by the home, payments, delivery, settings and referral screens.',
      images: [
        img('user-flow', 'Flow: pick a package, choose slots, fill your basket, set up a payment plan'),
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
      heading: 'Key takeaways',
      body: 'Giving users control through the Basket made the product feel personal rather than prescriptive. Designing the full journey, not individual screens, kept every step connected. Building with Claude Code shortened the distance between a design and a working product.',
    },
  ],
}
