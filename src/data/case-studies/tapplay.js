import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('tapplay', {
  hero: [1350, 858],
  problem: [2132, 1504],
  solution: [1920, 1440],
  'user-flow': [2400, 1186],
  'fan-1': [2032, 1440],
  'fan-2': [1524, 1080],
  'fan-3': [2400, 1186],
  'fan-4': [2400, 1186],
  'fan-5': [2400, 1605],
  'fan-6': [2400, 1605],
})

export const tapplay = {
  heading: 'TapPlay Mobile App',
  subtitle: 'One tap from merch to an artist’s world.',
  role: 'Product Designer',
  meta: [
    { label: 'Platform', value: 'Music App' },
    { label: 'Year', value: '2025' },
    { label: 'Tool', value: 'Figma' },
    { label: 'Duration', value: '4 Weeks' },
  ],
  hero: img('hero', 'Five TapPlay app screens shown on phones'),
  sections: [
    {
      body: 'TapPlay connects fans with artists through NFC. Fans tap or scan to open an artist’s profile, then explore their music, videos and merchandise in one place.',
    },
    {
      // The challenge and How I worked sit side by side.
      columns: [
        {
          heading: 'The challenge',
          body: 'Fans use different platforms to discover an artist, listen to their music, view merchandise and follow their content, which makes the experience scattered and harder to navigate.',
          images: [img('problem', 'Artist selection, now-playing and artist-picker screens')],
        },
        {
          heading: 'How I worked',
          body: 'I designed the full fan experience, from the user journey to high-fidelity designs and a prototype. A single tap or scan takes fans straight to an artist’s profile, where music, videos and merch live together.',
          images: [img('solution', 'Ready-to-scan screen next to TapPlay preferences')],
        },
      ],
    },
    {
      heading: 'Outcome',
      body: 'Discovering an artist, listening, watching and shopping now happen in one app, starting with a single tap. Each step is short, so fans reach the content they came for quickly.',
    },
    {
      heading: 'Key screens',
      body: 'The user flow, followed by onboarding, home, artist profiles, merch, podcasts, profile and library.',
      // Multi-phone images run full width so the screens are readable; the two
      // close-up shots (fan-5, fan-6) sit side by side (a nested array) so they are not oversized.
      images: [
        img('user-flow', 'User flow: tap, scan, artist profile, merch, play song'),
        img('fan-1', 'Onboarding: choose a role, create an account, log in'),
        img('fan-2', 'Choose favourite artists, home feed and artist list'),
        img('fan-3', 'Artist profile, album, now playing, trending merch and merch detail'),
        img('fan-4', 'Podcast pages, episode player, search and video feed'),
        [
          img('fan-5', 'Profile menu and premium subscription screens'),
          img('fan-6', 'Library and popular songs screens'),
        ],
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'A new interaction like tap-to-unlock works best when everything after it feels familiar and simple. Designing the full journey, not individual screens, kept each interaction clear and purposeful.',
    },
  ],
}
