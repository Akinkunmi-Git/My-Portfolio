import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('nameless-shop', {
  hero: [2400, 1350],
  responsive: [2400, 1350],
  'claim-own-earn': [2400, 1550],
  'landing-breakpoints': [2400, 5375],
  'product-page': [2400, 1350],
  'browse-search': [2400, 1350],
  wallet: [2400, 1550],
  'grow-brand': [2400, 1550],
  admin: [2400, 1550],
  'account-recovery': [2400, 1550],
})

export const namelessShop = {
  heading: 'NamelessShop',
  subtitle: 'Turning shoppers into co‑owners of a fashion brand.',
  role: 'UI/UX & Product Designer',
  meta: [
    { label: 'Platform', value: 'E-commerce' },
    { label: 'Year', value: '2024' },
    { label: 'Tool', value: 'Figma' },
    { label: 'Duration', value: '6 Weeks' },
    { label: 'Website', value: 'namelessshop.biz', href: 'https://namelessshop.biz/', size: 'small' },
  ],
  hero: img('hero', 'NamelessShop landing page on a laptop, beside the project intro'),
  sections: [
    {
      body: 'NamelessShop is a fashion marketplace where anyone can claim, own and grow a T-shirt brand, with no inventory, no minimum order and no startup capital. I designed the live platform: storefront, product and search pages, customer and brand-owner dashboards, wallet, admin and account flows.',
    },
    {
      heading: 'The challenge',
      body: 'Shared ownership is new to most shoppers. The platform had to work as a familiar online store while also explaining how to claim a brand, earn from it and withdraw earnings, and every screen had to work on desktop, tablet and mobile.',
      images: [img('responsive', 'NamelessShop on a laptop, tablet and phone')],
    },
    {
      heading: 'How I worked',
      body: 'I designed one visual language across every breakpoint and every type of user. Customers track their brands and purchases and claim a new brand in three playful steps. A wallet flow takes them from adding a bank to a verified payout, Pro owners unlock customer insights and subscriptions, and the Nameless team runs orders, products, claim codes and categories from the admin. I built reusable components in Figma for the development team and reviewed designs regularly with the product manager and developers.',
      images: [img('claim-own-earn', 'Customer dashboard and the three-step brand claiming flow')],
    },
    {
      heading: 'Outcome',
      body: 'Shopping and ownership sit in one connected experience. Customers can browse, buy and claim a brand, owners can grow it with Pro tools, and the team manages the whole marketplace from a single admin.',
    },
    {
      heading: 'Key screens',
      body: 'The storefront across breakpoints, product and search pages, wallet, Pro and admin dashboards, and account recovery.',
      images: [
        img('landing-breakpoints', 'Full landing page on desktop, tablet and mobile'),
        img('product-page', 'Single product page on a laptop, tablet and phone'),
        img('browse-search', 'All products and search results pages'),
        img('wallet', 'Wallet, add bank, payout request, verification and account settings screens'),
        img('grow-brand', 'Pro brand owner dashboard, customers, wallet and subscription screens'),
        img('admin', 'Admin dashboard, orders, customers, products, claim codes and categories'),
        img('account-recovery', 'Four-step password recovery flow'),
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'A product with several audiences works best when it is designed as one connected system. Clear status and hierarchy matter most when users have different roles and benefits. Next, I would test the claiming flow with first-time shoppers to make ownership even easier to grasp.',
    },
  ],
}
