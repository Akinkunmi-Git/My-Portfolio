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
    { label: 'Year', value: '2026' },
    { label: 'Tool', value: 'Figma' },
    { label: 'Duration', value: '6 Weeks' },
  ],
  hero: img('hero', 'NamelessShop homepage on a laptop and phone'),
  sections: [
    {
      body: 'NamelessShop is the e-commerce platform for Nameless, a fashion brand built around community and shared ownership. Instead of the usual relationship between a brand and its customers, Nameless allows people to claim a unique code and become co-owners, turning shoppers into stakeholders. The platform brings the entire experience together in one place, from shopping and membership tiers to personal dashboards, account management, and the admin backend.',
    },
    {
      heading: 'Problem',
      body: 'Shared ownership of a fashion brand is an unfamiliar idea, and it asks a lot from a single platform. NamelessShop had to work as both a normal online store and a membership system, handling different user tiers, owner perks, and the code-claiming process that turns a customer into a co-owner without overwhelming users. It also needed a proper admin backend to manage the brand and transactional emails to support the experience. The challenge was making an unconventional ownership model feel simple and desirable while creating a clear, connected experience for different types of users.',
      images: [img('problem', 'NamelessShop brand page shown on a laptop')],
    },
    {
      heading: 'Solution',
      body: 'The platform brings shopping and ownership together in one connected experience. User dashboards make each member’s status and benefits clear, while the Pro owner tier provides exclusive access and a simple code-claiming flow helps new owners get started. An admin dashboard gives the brand control over products, users, and orders, while consistent transactional emails extend the experience beyond the platform. The experience is tied together with bold, energetic streetwear branding that makes ownership feel aspirational rather than transactional.',
      images: [img('solution', '“How We Make It Easy” section shown on a laptop')],
    },
    {
      heading: 'My Role',
      body: 'The full NamelessShop experience was designed in Figma, covering the user journeys, membership and tier structure, storefront, account dashboards, and admin experience. The work focused on creating a consistent system that could support both the shopping experience and the brand’s ownership model, while keeping each flow clear for its specific type of user. From the storefront to the admin backend, every part of the platform was designed to feel connected and aligned with the Nameless brand.',
    },
    {
      heading: 'Design Approach',
      body: 'The core of the approach was holding a bold streetwear identity together across a large, multi-surface system—from product discovery, product details, add-to-cart and checkout to the user dashboard, Pro dashboard, account, admin, and transactional emails. An energetic palette and strong typography give the brand its edge, while a consistent layout language keeps every surface feeling like one connected product. The key design problem was making the ownership model easy to understand at a glance: clearly showing a user’s tier, what they’ve unlocked, and what ownership gets them, while keeping everyday shopping actions like viewing products, adding to cart, and checking out simple and familiar.',
      images: [img('design-approach', 'Collage of NamelessShop page designs')],
    },
    {
      heading: 'Demos',
      body: 'The experience brings together the full NamelessShop journey, from browsing products and viewing product details to adding items to the cart and completing checkout. From there, users can manage their account, view their membership status and benefits, or access the Pro dashboard as an owner. The Admin dashboard gives the brand control over products, users, and orders, while transactional email templates carry key moments of the journey beyond the platform. Because the experience is dashboard-heavy, the screens are presented in browser mockups where the layouts read most clearly, with the design structured to adapt across mobile as well.',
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
      body: 'Designing NamelessShop taught me to think about the platform as one connected system. I had to keep the experience consistent across the storefront, dashboards, Pro experience, admin, and emails. It also showed me the importance of clear status and hierarchy when a product has different users, tiers, and benefits.',
    },
  ],
}
