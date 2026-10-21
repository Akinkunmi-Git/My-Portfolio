import { imageSet } from './images.js'

// Copy and layout are transcribed from the NamelessShop case-study design.

const img = imageSet('nameless-shop', {
  hero: [2400, 1500],
  problem: [2400, 1500],
  solution: [2400, 1500],
  'design-approach': [2400, 2371],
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
      body: 'NamelessShop is the e-commerce platform for Nameless, a fashion brand built around community and shared ownership. Instead of the usual relationship between a brand and its customers, Nameless allows people to claim a unique code and become co-owners, turning shoppers into stakeholders. The platform brings the entire experience together in one place, from shopping and membership tiers to personal dashboards, account management, and the admin backend.',
    },
    {
      heading: 'Problem',
      body: 'Shared ownership is a new idea for many shoppers, so NamelessShop needed to make the process easy to understand. The platform had to work as an online store while also supporting memberships, owner benefits, and code claiming. It also needed an admin system and transactional emails to support the full experience. The main challenge was making shared ownership feel simple while keeping the experience clear for different types of users.',
      images: [img('problem', 'NamelessShop brand page shown on a laptop')],
    },
    {
      heading: 'Solution',
      body: 'The platform brings shopping and ownership together in one simple experience. User dashboards show each member’s status and benefits, while the Pro tier gives owners extra access. A simple code-claiming flow helps new owners get started. The admin dashboard manages products, users, and orders, while transactional emails support the experience. Bold streetwear branding gives the platform a strong and aspirational feel.',
      images: [img('solution', '“How We Make It Easy” section shown on a laptop')],
    },
    {
      heading: 'My Role',
      body: 'The full NamelessShop experience was designed in Figma, covering the storefront, memberships, user dashboards, and admin system. The goal was to keep the shopping and ownership experiences clear and connected. Each part of the platform was designed for its specific users while keeping the same Nameless brand throughout.',
    },
    {
      heading: 'Design Approach',
      body: 'The goal was to keep the bold streetwear style consistent across the entire platform. This included product pages, add-to-cart, checkout, user dashboards, Pro accounts, admin, and emails. Strong typography and an energetic visual style give the brand its character, while a consistent layout keeps everything connected. The main focus was making ownership easy to understand, including each user’s tier, benefits, and available features, while keeping shopping simple.',
      images: [img('design-approach', 'Collage of NamelessShop page designs')],
    },
    {
      heading: 'Demos',
      body: 'The NamelessShop experience covers the full journey, from browsing products to adding items to the cart and checking out. Users can manage their accounts, view their membership and benefits, and access the Pro dashboard. The Admin dashboard gives the brand control over products, users, and orders, while email templates support key parts of the journey. The screens are shown in browser mockups and designed to work across mobile as well.',
      images: [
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
      heading: 'Reflection',
      body: 'Working on NamelessShop taught me to think of a product as one connected system. I learned how to keep the experience consistent across the store, dashboards, Pro experience, admin, and emails. It also showed me how important clear status and hierarchy are when users have different tiers and benefits.',
    },
  ],
}
