import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('belleza-world', {
  hero: [2400, 1350],
  'build-baskets': [2400, 1623],
  'pay-and-confirm': [2400, 2103],
  'sign-up': [2400, 1844],
  'track-order': [2400, 2103],
  'learn-and-manage': [2400, 2088],
  'full-landing': [2400, 5429],
})

export const bellezaWorld = {
  heading: 'Belleza Detty December',
  subtitle: 'Spreading the cost of the festive season across the year.',
  role: 'UI/UX & Web Designer',
  meta: [
    { label: 'Platform', value: 'E-commerce' },
    { label: 'Year', value: '2026' },
    { label: 'Tool', value: 'Figma and Claude Code' },
    { label: 'Duration', value: '3 Weeks' },
    { label: 'Website', value: 'bellezaworld.com', href: 'https://www.bellezaworld.com/', size: 'small' },
  ],
  hero: img('hero', 'Belleza Detty December landing page on a laptop, beside the project intro'),
  sections: [
    {
      body: 'Belleza Detty December is a prepaid December food-package platform. Customers pick a package, build their baskets, pay in instalments and track delivery from one dashboard. I redesigned the experience end to end, including the admin side, and built the site with Claude Code.',
    },
    {
      heading: 'The challenge',
      body: 'December provisions arrive when prices are at their highest, which puts real pressure on families. The old platform was outdated and hard to use, and choosing a package, filling it and paying for it took too many unclear steps.',
      images: [img('build-baskets', 'Order flow: pick a package, choose slots, build three baskets and review them')],
    },
    {
      heading: 'How I worked',
      body: 'I mapped the purchase journey (package, slots, basket, payment and delivery) into one guided order flow. Customers pick a package, choose how many slots they need, then fill each basket with what their family wants, a new personalised Basket feature. A first instalment and a clear success screen finish the order, and photo-led modals keep sign-up, sign-in and phone verification short.',
      images: [img('pay-and-confirm', 'Review baskets, first instalment, payment success and the dashboard')],
    },
    {
      heading: 'Outcome',
      body: 'Customers can plan for December at any point in the year and follow their baskets, instalments and delivery status from a single dashboard. Users grew by over 40% after the redesign, and existing customers responded well to the easier product discovery and navigation.',
    },
    {
      heading: 'Key screens',
      body: 'Sign-up and sign-in, the customer dashboard, learning and account screens, and the full landing page.',
      images: [
        img('sign-up', 'Create account, welcome back and phone verification modals'),
        img('track-order', 'Dashboard, basket, payments and delivery tracking screens'),
        img('learn-and-manage', 'Learn and explore, notifications, settings and basket screens'),
        img('full-landing', 'Belleza Detty December landing page, top to bottom, with each section labelled'),
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'Giving customers control through the Basket made the product feel personal rather than prescriptive. Designing the full journey, not individual screens, kept every step connected. Building with Claude Code shortened the distance between a design and a working product.',
    },
  ],
}
