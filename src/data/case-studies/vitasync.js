import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('vitasync', {
  hero: [2400, 1350],
  'why-vitasync': [2400, 1350],
  features: [2400, 1350],
  'care-team': [2400, 1350],
  plans: [2400, 1350],
  sections: [2400, 1350],
  'full-page': [2400, 5565],
})

export const vitasync = {
  heading: 'VitaSync',
  subtitle: 'Personal health tracking that feels human.',
  role: 'Product Designer',
  meta: [
    { label: 'Project', value: 'Personal' },
    { label: 'Platform', value: 'HealthTech' },
    { label: 'Type', value: 'Landing Page' },
    { label: 'Tool', value: 'Figma' },
  ],
  hero: img('hero', 'VitaSync landing page on a laptop, beside the project intro'),
  sections: [
    {
      body: 'VitaSync is a personal project: a concept health-tracking platform with personalised monitoring, expert support and simple subscription plans. I designed its landing page around the line “Where innovation enhances healthcare.”',
    },
    {
      heading: 'The challenge',
      body: 'People are careful about who they trust with their health. The page had to show the value of tracking, put real clinicians forward, and make choosing a plan simple, without feeling clinical or cold.',
      images: [img('why-vitasync', '“Built for better health tracking” value cards in a browser')],
    },
    {
      heading: 'How I worked',
      body: 'I balanced proof with warmth: value cards backed by real stats, chat-style health updates and doctor profiles that make the product feel personal, a care-team section that puts clinicians and their specialties front and centre, and three plans with their features listed side by side.',
      images: [img('features', '“Features for better health” section in a browser')],
    },
    {
      heading: 'Outcome',
      body: 'Visitors see what VitaSync tracks, who stands behind it and what it costs, and can compare plans in seconds before talking to an expert.',
    },
    {
      heading: 'Key screens',
      body: 'The care team and plans sections, key sections side by side, and the full landing page from top to bottom.',
      images: [
        img('care-team', '“Meet the people behind your care” section in a browser'),
        img('plans', '“Choose the right plan” pricing section in a browser'),
        img('sections', 'Why VitaSync, getting started and plans sections in browsers'),
        img('full-page', 'VitaSync landing page, top to bottom, with each section labelled'),
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'In healthcare, trust comes from people. Showing real clinicians and clear pricing early answers the questions visitors are already asking.',
    },
  ],
}
