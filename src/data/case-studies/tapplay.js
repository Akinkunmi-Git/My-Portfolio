import { imageSet } from './images.js'

// Copy is transcribed from the Tapplay case-study design.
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
  heading: 'Tapplay Mobile App',
  meta: [
    { label: 'Platform', value: 'Music App' },
    { label: 'Year', value: '2024' },
    { label: 'Tool', value: 'Figma' },
    { label: 'Duration', value: '4 Weeks' },
  ],
  hero: img('hero', 'Five TapPlay app screens shown on phones'),
  sections: [
    {
      body: [
        'TapPlay is a digital platform that helps fans connect with artists more easily. Using NFC, fans can tap or scan to access an artist’s profile and explore their music, videos, merchandise, and more.',
        'The experience makes it easier for fans to discover and engage with an artist in one place. From tapping to discovering music and shopping for merchandise, every step is designed to be simple, fast, and easy to use.',
      ],
    },
    {
      // Problem and Solution sit side by side.
      columns: [
        {
          heading: 'Problem',
          body: 'Fans often use different platforms to discover an artist, listen to their music, view merchandise, and explore their content. This makes the experience less direct and harder to navigate.',
          images: [img('problem', 'Artist selection, now-playing and artist-picker screens')],
        },
        {
          heading: 'Solution',
          body: 'TapPlay brings everything into one simple experience. Fans can tap or scan to access an artist’s profile, discover their music, explore merchandise, and interact with their content in one place.',
          images: [img('solution', 'Ready-to-scan screen next to TapPlay preferences')],
        },
      ],
    },
    {
      heading: 'My Role',
      body: 'I designed the complete fan experience for TapPlay, from mapping the user journey to creating the final high-fidelity designs and prototype. The focus was on making it simple and intuitive for fans to discover artists, explore music and merchandise, and interact with content through a tap or scan.',
    },
    {
      heading: 'User Flow',
      body: 'The TapPlay fan journey starts with a simple tap or scan. Fans are taken directly to an artist’s profile, where they can explore their music, watch videos, browse merchandise, and discover more content. The flow is designed to make moving from discovering an artist to engaging with their work quick, simple, and seamless.',
      images: [img('user-flow', 'User flow: tap, scan, artist profile, merch, play song')],
    },
    {
      heading: 'Fan Experience',
      body: 'Key screens from the TapPlay fan experience, showing the journey from tapping or scanning to discovering an artist, exploring their content, and shopping for merchandise.',
      // A nested array is a row of images shown side by side.
      images: [
        [
          img('fan-1', 'Onboarding: choose a role, create an account, log in'),
          img('fan-2', 'Choose favourite artists, home feed and artist list'),
        ],
        img('fan-3', 'Artist profile, album, now playing, trending merch and merch detail'),
        img('fan-4', 'Podcast pages, episode player, search and video feed'),
        [
          img('fan-5', 'Profile menu and premium subscription screens'),
          img('fan-6', 'Library and popular songs screens'),
        ],
      ],
    },
    {
      heading: 'Reflection',
      body: 'Working on TapPlay taught me to focus on the full user journey, not just individual screens. The goal was to make the tap-and-scan experience simple while giving fans quick access to music, content, and merchandise. It also helped me simplify the flow and make each interaction clear and purposeful.',
    },
  ],
}
