import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('freshume', {
  hero: [2400, 1350],
  'key-features': [2400, 1350],
  'how-it-works': [2400, 1350],
  sections: [2400, 1350],
  'full-page': [2400, 3399],
})

export const freshume = {
  heading: 'Freshume',
  subtitle: 'Verified credentials, on the blockchain.',
  role: 'Product Designer',
  meta: [
    { label: 'Project', value: 'Personal' },
    { label: 'Platform', value: 'Web3' },
    { label: 'Type', value: 'Landing Page' },
    { label: 'Tool', value: 'Figma' },
  ],
  hero: img('hero', 'Freshume landing page on a laptop, beside the project intro'),
  sections: [
    {
      body: 'Freshume is a personal project: a concept for verifying professional credentials on the blockchain. People sign in with LinkedIn, mint their credentials as NFTs and share proof that employers can verify on-chain. I designed the landing page that introduces it.',
    },
    {
      heading: 'The challenge',
      body: 'Blockchain verification is unfamiliar to most job seekers and recruiters. The page had to explain minting, wallets and on-chain proof in plain terms, and still feel modern enough to match a Web3 product.',
      images: [img('key-features', '“Everything you need to prove it” feature cards in a browser')],
    },
    {
      heading: 'How I worked',
      body: 'I led with the outcome, verified credentials, before the technology. LinkedIn sign-in, credential NFTs, a secure wallet and on-chain verification sit in glowing glass cards, and a numbered six-step flow with a roadmap walks visitors from login to proof.',
      images: [img('how-it-works', '“Six steps from login to proof” section in a browser')],
    },
    {
      heading: 'Outcome',
      body: 'Visitors can follow the whole process, from connecting LinkedIn to sharing a verifiable credential, without needing to understand the blockchain underneath.',
    },
    {
      heading: 'Key screens',
      body: 'The hero, features and how-it-works sections, then the full landing page from top to bottom.',
      images: [
        img('sections', 'Hero, key features and how it works sections in browsers'),
        img('full-page', 'Freshume landing page, top to bottom, with each section labelled'),
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'New technology is easier to accept when the page explains what it does for people before how it works. A numbered process turns an abstract idea into steps anyone can follow.',
    },
  ],
}
