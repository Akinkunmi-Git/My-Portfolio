/*
  Dock items, left to right. The divider sits after `notes`.
  `window` items open a desktop window; `link` items open an external URL.
  TODO: add the real TikTok profile URL.
*/
export const dockItems = [
  { id: 'about-me', name: 'About Me', icon: '/assets/dock/about-me.png', type: 'window' },
  { id: 'notes', name: 'Notes', icon: '/assets/dock/notes.png', type: 'window', dividerAfter: true },
  { id: 'linkedin', name: 'LinkedIn', icon: '/assets/dock/linkedin.png', type: 'link', url: 'https://www.linkedin.com/in/akinkunmi-victor-293403334/' },
  { id: 'tiktok', name: 'TikTok', icon: '/assets/dock/tiktok.png', type: 'link', url: '' },
  { id: 'contact', name: 'Contact', icon: '/assets/dock/contact.png', type: 'window' },
]
