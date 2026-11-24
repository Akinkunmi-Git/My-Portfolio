import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('kraven', {
  hero: [2400, 1350],
  highlights: [2400, 1350],
  'send-money-feature': [2400, 1350],
  'flow-sign-in': [2400, 1350],
  'flow-create-account': [2400, 1350],
  'flow-home': [2400, 1350],
  'flow-add-money': [2400, 1350],
  'flow-send-money': [2400, 1350],
  'flow-bills': [2400, 1350],
  'flow-request-profile': [2400, 1350],
  'screens-overview': [2400, 1500],
})

export const kraven = {
  heading: 'Kraven Mobile App',
  subtitle: 'Money moves, made simple.',
  role: 'Product Designer',
  meta: [
    { label: 'Project', value: 'Personal' },
    { label: 'Platform', value: 'Fintech' },
    { label: 'Type', value: 'Mobile App' },
    { label: 'Tool', value: 'Figma' },
  ],
  hero: img('hero', 'Kraven app screens on phones, beside the project intro'),
  sections: [
    {
      body: 'Kraven is a personal project: a concept Nigerian mobile wallet for instant transfers, bills, airtime and cashback, with a quick sign-up built around BVN and a 4-digit PIN. I designed the full app, from onboarding to every money flow.',
    },
    {
      heading: 'The challenge',
      body: 'Sending money has to feel fast and safe at the same time. Users need to see exactly how much is leaving their account, confirm it once, and know what they earn back, without extra steps slowing them down.',
      images: [img('highlights', 'Kraven highlights on phones')],
    },
    {
      heading: 'How I worked',
      body: 'I designed every flow, from onboarding and sign-up (phone, details, password, BVN, PIN and Face ID) to the home tabs, adding money, transfers, bills and profile. The transfer flow takes four steps, keeps the amount front and centre, shows the cashback before you confirm, and asks for a PIN or Face ID only once.',
      images: [img('send-money-feature', 'The four-step send money flow, with notes on the design')],
    },
    {
      heading: 'Outcome',
      body: 'From a calm first-day home, users can fund the wallet, send money, pay bills and request payments, each with a clear review step and a single approval.',
    },
    {
      heading: 'Key screens',
      body: 'Every user flow in the app, then all screens at a glance.',
      images: [
        img('flow-sign-in', 'Flow 1: welcome and sign in'),
        img('flow-create-account', 'Flow 2: create an account'),
        img('flow-home', 'Flow 3: home and main tabs'),
        img('flow-add-money', 'Flow 4: add money'),
        img('flow-send-money', 'Flow 5: send money'),
        img('flow-bills', 'Flow 6: bills and payments'),
        img('flow-request-profile', 'Flow 7: request money and profile'),
        img('screens-overview', 'Every Kraven screen at a glance'),
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'In a money app, confidence comes from clarity at the moment of commitment. Keeping the amount visible and showing the reward before confirming made each transfer feel both quick and safe.',
    },
  ],
}
