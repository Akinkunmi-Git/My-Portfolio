import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('neuro', {
  hero: [2400, 1350],
  'web-and-mobile': [2400, 1350],
  dashboard: [2400, 1550],
  'landing-page': [2400, 2121],
  'connect-code-deploy': [2400, 2079],
  'datasets-models': [2400, 2079],
  'mobile-explore': [2400, 1350],
  'mobile-workspaces': [2400, 1350],
  'mobile-upload-forms': [2400, 1350],
})

export const neuro = {
  heading: 'Neuro',
  subtitle: 'A decentralised AI workspace on web and mobile.',
  role: 'Product Designer',
  meta: [
    { label: 'Project', value: 'Personal' },
    { label: 'Platform', value: 'AI / Web3' },
    { label: 'Type', value: 'Web & Mobile App' },
    { label: 'Tool', value: 'Figma' },
  ],
  hero: img('hero', 'Neuro landing page on a laptop, beside the project intro'),
  sections: [
    {
      body: 'Neuro is a personal project: a concept for a decentralised AI workspace where people upload datasets, train models and deploy AI agents from a wallet-connected dashboard. I designed the landing page, the web app and the mobile app.',
    },
    {
      heading: 'The challenge',
      body: 'AI tooling is dense: datasets, models, agents, compute and earnings all need a home. The product had to make that power approachable on a large screen and still be usable on a phone.',
      images: [img('web-and-mobile', 'Neuro dashboard on a laptop beside the landing page and AI agent screens on phones')],
    },
    {
      heading: 'How I worked',
      body: 'I organised the workspace around a single dashboard that shows usage, compute and earnings at a glance, with quick access to datasets, models and agents. Wallet connection, a built-in code editor and clear upload flows sit one step away. On mobile, each workspace gets its own home, and long upload forms are broken into clear groups.',
      images: [img('dashboard', 'The Neuro workspace dashboard in a browser')],
    },
    {
      heading: 'Outcome',
      body: 'People can build on desktop and monitor on mobile: connect a wallet, upload data, train a model and deploy an agent, with the same structure on both screens.',
    },
    {
      heading: 'Key screens',
      body: 'The landing page, the web workspace and the mobile app.',
      images: [
        img('landing-page', 'Neuro landing page, top to bottom'),
        img('connect-code-deploy', 'Connect wallet, code editor, AI agents and add agent screens'),
        img('datasets-models', 'Datasets, add dataset, dataset details and models screens'),
        img('mobile-explore', 'Mobile landing, wallet connection, dashboard and code editor'),
        img('mobile-workspaces', 'Mobile AI agents, datasets and models screens'),
        img('mobile-upload-forms', 'Mobile forms for adding an agent, a dataset and a model'),
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'Complex products feel simpler when every feature hangs off one clear home. Designing web and mobile together kept the structure consistent, so people do not have to relearn the product on a smaller screen.',
    },
  ],
}
