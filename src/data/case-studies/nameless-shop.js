import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.

const img = imageSet('nameless-shop', {
  hero: [2400, 1500],
  problem: [2400, 1500],
  solution: [2400, 1500],
  'design-approach': [2400, 3078],
  'user-dashboard-1': [2400, 1672],
  'user-dashboard-2': [2400, 1672],
  'user-dashboard-3': [2400, 1672],
  'pro-dashboard-1': [2400, 1672],
  'pro-dashboard-2': [2400, 1672],
  'pro-dashboard-3': [2400, 1672],
  'account-settings': [2400, 1672],
  'account-brands': [2400, 1672],
  'account-withdrawal': [2400, 1672],
  'admin-dashboard': [2400, 1774],
  'admin-customers': [2400, 1774],
  'email-templates': [2400, 1370],
})

export const namelessShop = {
  heading: 'NamelessShop',
  subtitle: 'Turning shoppers into co‑owners of a fashion brand.',
  role: 'Product Designer & Developer',
  meta: [
    { label: 'Platform', value: 'E-commerce' },
    { label: 'Year', value: '2024' },
    { label: 'Tool', value: 'Figma' },
    { label: 'Duration', value: '6 Weeks' },
    { label: 'Website', value: 'namelessshop.biz', href: 'https://namelessshop.biz/', size: 'small' },
  ],
  hero: img('hero', 'NamelessShop homepage on a laptop and phone'),
  sections: [
    {
      body: 'NamelessShop is the e-commerce platform for Nameless, a fashion brand built on community and shared ownership. Shoppers can claim a unique code and become co-owners, and the platform brings shopping, memberships, dashboards, account management and an admin backend together in one place.',
    },
    {
      heading: 'The challenge',
      body: 'Shared ownership is new to most shoppers. The platform had to work as an online store while also supporting memberships, owner benefits and code claiming, along with an admin system and transactional emails, and still feel simple for every type of user.',
      images: [img('problem', 'NamelessShop brand page shown on a laptop')],
    },
    {
      heading: 'How I worked',
      body: 'I designed the full platform in Figma: the storefront, memberships, user and Pro dashboards, admin and emails. Dashboards show each member’s status, tier and benefits, a short code-claiming flow gets new owners started, and the admin dashboard manages products, users and orders. Bold streetwear typography and a consistent layout tie it all together.',
      images: [img('solution', '“How We Make It Easy” section shown on a laptop')],
    },
    {
      heading: 'Outcome',
      body: 'Shopping and ownership sit in one connected experience. Members see their tier and benefits at a glance, owners get their own Pro tools, and the brand runs everything from a single admin.',
    },
    {
      heading: 'Key screens',
      body: 'The homepage, user and Pro dashboards, account settings, admin and email templates.',
      images: [
        img('design-approach', 'NamelessShop homepage, top to bottom'),
        img('user-dashboard-1', 'User dashboard'),
        img('user-dashboard-2', 'User dashboard, purchases'),
        img('user-dashboard-3', 'User dashboard, Pro brand owner benefits'),
        img('pro-dashboard-1', 'Pro user dashboard'),
        img('pro-dashboard-2', 'Pro user dashboard, brand listings'),
        img('pro-dashboard-3', 'Pro user dashboard, claim your own brand'),
        img('account-settings', 'Account settings'),
        img('account-brands', 'Account, brand earnings'),
        img('account-withdrawal', 'Account, withdrawal request'),
        img('admin-dashboard', 'Admin dashboard'),
        img('admin-customers', 'Admin dashboard, customers'),
        img('email-templates', 'Email templates'),
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'A product with several audiences works best when it is designed as one connected system. Clear status and hierarchy matter most when users have different tiers and benefits. Next, I would test the code-claiming flow with first-time shoppers to make ownership even easier to grasp.',
    },
  ],
}
