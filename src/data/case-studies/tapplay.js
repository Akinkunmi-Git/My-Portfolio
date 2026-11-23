import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('tapplay', {
  hero: [2400, 1350],
  'fans-artists': [2400, 1350],
  'flow-onboarding': [2400, 1350],
  'flow-discover': [2400, 1350],
  'flow-listen': [2400, 1350],
  'flow-podcasts': [2400, 1350],
  'flow-shop': [2400, 1350],
  'artist-dashboard': [2400, 1350],
  'artist-upload': [2400, 1350],
  'artist-events': [2400, 1350],
  'artist-earnings': [2400, 1350],
  'now-playing': [2400, 1350],
  'screens-overview': [2400, 1500],
  'web-artist-admin': [2400, 1350],
  'web-commerce': [2400, 1550],
  'web-money': [2400, 1550],
  'web-create-event': [2400, 1550],
  'web-admin-platform': [2400, 1550],
  'web-admin-payouts': [2400, 1550],
  'web-admin-panels': [2400, 1550],
})

export const tapplay = {
  heading: 'TapPlay Mobile App',
  subtitle: 'One app for fans to stream and shop, and for artists to sell and grow.',
  role: 'Product Designer',
  meta: [
    { label: 'Platform', value: 'Music App' },
    { label: 'Year', value: '2025' },
    { label: 'Tool', value: 'Figma' },
    { label: 'Duration', value: '4 Weeks' },
  ],
  hero: img('hero', 'TapPlay app screens on three phones, beside the project intro'),
  sections: [
    {
      body: 'TapPlay is a music platform where fans stream songs, podcasts and videos and shop artist merch, while artists upload, sell and track everything from one app. Fans can reach an artist’s world with a single NFC tap. I designed the fan and artist sides of the mobile app, plus web dashboards for artists and the TapPlay team.',
    },
    {
      heading: 'The challenge',
      body: 'Fans usually discover an artist, listen, watch and buy merch on different platforms, and artists manage their music, events and earnings in yet more places. TapPlay had to bring both sides into one product without making either feel crowded.',
      images: [img('fans-artists', 'Fan and artist sides of the TapPlay app on phones')],
    },
    {
      heading: 'How I worked',
      body: 'I worked with the product manager to define user needs, then mapped the fan journey from NFC tap and artist discovery to merch and playback. For fans, that means onboarding that ends on a personalised home, discovery built around the artists they follow, an immersive player with full-screen visuals and synced lyrics, podcasts, and merch and Premium in a few taps. For artists, I designed a dashboard with audience insights, one upload hub for songs, albums, videos and merch, event and ticket creation, and earnings with bank withdrawals.',
      images: [img('now-playing', 'The immersive now playing screen, with notes on the design')],
    },
    {
      heading: 'Outcome',
      body: 'Fans can discover, listen, watch and shop in one app, and artists can publish, sell and get paid in the same place. The designs were approved and handed off to developers.',
    },
    {
      heading: 'Key screens',
      body: 'The five fan flows, the four artist flows, and every screen at a glance.',
      images: [
        img('flow-onboarding', 'Fan flow 1: onboarding'),
        img('flow-discover', 'Fan flow 2: discover'),
        img('flow-listen', 'Fan flow 3: listen'),
        img('flow-podcasts', 'Fan flow 4: podcasts'),
        img('flow-shop', 'Fan flow 5: shop and Premium'),
        img('artist-dashboard', 'Artist flow 1: dashboard and insights'),
        img('artist-upload', 'Artist flow 2: upload content'),
        img('artist-events', 'Artist flow 3: events and tickets'),
        img('artist-earnings', 'Artist flow 4: earnings and withdrawals'),
        img('screens-overview', 'Every TapPlay app screen at a glance'),
      ],
    },
    {
      heading: 'Web dashboards',
      body: 'Alongside the app, I designed two web dashboards: one for artists to run their music, merch, events and NFC drops, and one for the TapPlay team to oversee artists, users, songs, products, orders, events and withdrawals across the platform.',
      images: [
        img('web-artist-admin', 'Artist dashboard and master admin overview side by side'),
        img('web-commerce', 'Artist dashboard: overview, orders, music, products, customers and marketing'),
        img('web-money', 'Artist dashboard: payments, finance, analytics, events and NFC scans'),
        img('web-create-event', 'Five-step create an event flow'),
        img('web-admin-platform', 'Master admin: overview, artists, users, songs, products and orders'),
        img('web-admin-payouts', 'Master admin: events, event review, NFC tags and withdrawals'),
        img('web-admin-panels', 'Master admin slide-over panels for artists, users and events'),
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'A new interaction like tap-to-unlock works best when everything after it feels familiar and simple. Designing the fan, artist and admin experiences together kept the whole platform consistent, so each side supports the other.',
    },
  ],
}
