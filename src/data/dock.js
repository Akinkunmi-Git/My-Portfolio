/*
  Dock items, left to right. The divider sits after `notes`.
  `window` items open a desktop window; `link` items open an external URL.
*/
export const dockItems = [
  { id: 'about-me', name: 'About Me', icon: '/assets/dock/about-me.png', type: 'window' },
  { id: 'notes', name: 'Notes', icon: '/assets/dock/notes.png', type: 'window', dividerAfter: true },
  { id: 'linkedin', name: 'LinkedIn', icon: '/assets/dock/linkedin.png', type: 'link', url: 'https://www.linkedin.com/in/akinkunmi-victor-293403334/' },
  { id: 'resume', name: 'Resume', icon: '/assets/dock/resume.png', type: 'link', url: '/Akinkunmi_Victor_Resume.pdf' },
  // WhatsApp needs the international number: 0816 640 1692 → +234 816 640 1692.
  { id: 'whatsapp', name: 'WhatsApp', icon: '/assets/dock/whatsapp.png', type: 'link', url: 'https://wa.me/2348166401692' },
]
