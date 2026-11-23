import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('kruzin-connect', {
  hero: [2400, 1350],
  mission: [2400, 1350],
  booking: [2400, 1350],
  testimonials: [2400, 1350],
  team: [2400, 1958],
  sections: [2400, 1350],
  'full-pages': [2400, 2904],
})

export const kruzinConnect = {
  heading: 'Kruzin Connect',
  subtitle: 'Safe, reliable, customer-first rides.',
  role: 'Product Designer',
  meta: [
    { label: 'Platform', value: 'Mobility' },
    { label: 'Year', value: '2023' },
    { label: 'Tool', value: 'Figma and WordPress' },
    { label: 'Duration', value: '2 Weeks' },
    { label: 'Website', value: 'kruzinconnect.com', href: 'https://kruzinconnect.com/', size: 'small' },
  ],
  hero: img('hero', 'Kruzin Connect home page on a laptop, beside the project intro'),
  sections: [
    {
      body: 'Kruzin Connect is a transportation service offering door-to-door rides, mobility assistance and alternative transport. I designed and built its responsive website in WordPress and Elementor: a home page and a team page, with easy booking and contact.',
    },
    {
      heading: 'The challenge',
      body: 'For many riders, reliable transport is essential, whether for work, medical appointments or community services. The website had to explain the service clearly, earn trust quickly, and make booking a ride or getting in touch feel effortless.',
      images: [img('mission', '“Our Mission” and “Why Kruzin” sections in a browser')],
    },
    {
      heading: 'How I worked',
      body: 'The home page moves from a clear promise to the company mission and the reasons riders choose Kruzin. Rider testimonials and quick answers to common questions build confidence before booking, and a strong call to action sits next to a simple contact form, with the phone number always in view. A matching team page introduces every leader with a photo card.',
      images: [img('booking', '“Get Kruzin today” call to action beside the contact form')],
    },
    {
      heading: 'Outcome',
      body: 'Visitors can understand the service, see who runs it and book or get in touch from anywhere on the page. Building the site myself in WordPress kept it faithful to the design. I also designed the web and mobile booking experience, which the client approved.',
    },
    {
      heading: 'Key screens',
      body: 'Testimonials and FAQs, the team page, key home page sections, and the home and team pages from top to bottom.',
      images: [
        img('testimonials', '“What clients say” testimonials and FAQs in a browser'),
        img('team', '“Meet the people behind Kruzin” team page in a browser'),
        img('sections', 'Home, Why Kruzin and Get Kruzin today sections in browsers'),
        img('full-pages', 'Kruzin Connect home and team pages, top to bottom'),
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'Trust in a transport service comes from small details: a clear promise, real voices and a phone number that is never hard to find. Building the website in WordPress showed me how the design holds up as a real product.',
    },
  ],
}
