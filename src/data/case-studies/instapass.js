import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('instapass', {
  hero: [2400, 1350],
  ticketing: [2400, 1350],
  'ai-assistant': [2400, 1350],
  'qr-codes': [2400, 1350],
  'full-pages': [2400, 2623],
  'pitch-deck': [2400, 1184],
  'pitch-story': [2400, 1350],
  'pitch-market': [2400, 1350],
})

export const instapass = {
  heading: 'InstaPass',
  subtitle: 'Tickets, events and QR engagement in one platform.',
  role: 'Product Designer',
  meta: [
    { label: 'Platform', value: 'Events Marketplace' },
    { label: 'Year', value: '2024' },
    { label: 'Tool', value: 'Figma' },
    { label: 'Duration', value: '1 Week' },
  ],
  hero: img('hero', 'InstaPass landing page on a laptop, beside the project intro'),
  sections: [
    {
      body: 'InstaPass helps fans discover and buy tickets to concerts, sports, festivals, comedy and theatre, with an AI assistant that recommends events and dynamic QR codes that brands use to drive engagement. I designed the web pages and the investor pitch deck.',
    },
    {
      heading: 'The challenge',
      body: 'Ticket sites are often cluttered: discovery is hard, and the key details of what, where, when and how much get buried. InstaPass also had to introduce two newer ideas, an AI that suggests events and QR codes for brands, without making the product feel complicated.',
      images: [img('ticketing', 'Ticket marketplace and InstaPass AI events page in browsers')],
    },
    {
      heading: 'How I worked',
      body: 'I defined the information architecture, user flows, wireframes and high-fidelity UI, including filters, event cards and the booking flow. The InstaPass AI page works as a conversational assistant that matches fans with events they will love, and I explored two directions for the QR product page: a clean feature-led layout and a bolder, mascot-led version. I also designed an 18-slide investor deck, and gathered feedback on the flows through team-based user simulations.',
      images: [img('ai-assistant', 'InstaPass AI assistant recommending events in a browser')],
    },
    {
      heading: 'Outcome',
      body: 'Fans can browse by category, ask the assistant for ideas and book a ticket in a few steps, while brands get a clear story for using dynamic QR codes. The designs were approved and handed off to developers.',
    },
    {
      heading: 'Key screens',
      body: 'Two directions for the QR code product page, four pages from top to bottom, and the investor pitch deck.',
      images: [
        img('qr-codes', 'Two directions for the dynamic QR codes product page'),
        img('full-pages', 'Ticketing, InstaPass AI and QR code pages, top to bottom'),
        img('pitch-deck', 'All 18 slides of the InstaPass investor deck'),
        [
          img('pitch-story', 'Pitch deck cover and story slides'),
          img('pitch-market', 'Pitch deck product and market slides'),
        ],
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'A content-heavy marketplace becomes usable when each screen shows only what matters most. Exploring two visual directions for the same page made it easier for the team to choose with confidence, and designing the pitch deck kept the product story consistent from website to investors.',
    },
  ],
}
