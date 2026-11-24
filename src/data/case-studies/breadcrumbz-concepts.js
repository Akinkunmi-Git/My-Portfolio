import { imageSet } from './images.js'

// Three personal concepts for Breadcrumbz in one case study. Images stay in their own folders.
const cityAi = imageSet('breadcrumbz-city-ai', {
  hero: [2400, 1350],
  pages: [2400, 2014],
  'ai-solutions': [2400, 2014],
  'full-pages': [2400, 2986],
  'solution-pages': [2400, 2132],
  'brand-social': [2400, 1350],
})

const ai = imageSet('breadcrumbz-ai', {
  hero: [2400, 1350],
  responsive: [2400, 1350],
  'sign-up': [2400, 1350],
  'sign-up-responsive': [2400, 1350],
})

const travel = imageSet('breadcrumbz-travel', {
  hero: [2400, 1350],
  'web-and-mobile': [2400, 1350],
  'web-flight': [2400, 1619],
  'web-hotel': [2400, 1619],
  'web-bookings': [2400, 1891],
  'web-ai-assistant': [2400, 1891],
  'web-rewards': [2400, 1619],
  'mobile-flight': [2400, 1350],
  'mobile-ai-assistant': [2400, 1350],
  'mobile-rewards': [2400, 1350],
})

export const breadcrumbzConcepts = {
  heading: 'Breadcrumbz Concepts',
  subtitle: 'Three new product directions for Breadcrumbz, powered by AI.',
  role: 'Product Designer',
  meta: [
    { label: 'Project', value: 'Personal' },
    { label: 'Platform', value: 'Travel / AI' },
    { label: 'Type', value: 'Websites & Web App' },
    { label: 'Tool', value: 'Figma' },
  ],
  hero: cityAi('hero', 'Breadcrumbz City AI landing page on a laptop, beside the project intro'),
  sections: [
    {
      body: 'Breadcrumbz Concepts is a personal project exploring where Breadcrumbz could go next. I designed three directions: an AI city concierge delivered by SMS, an AI travel assistant with a plan-based sign-up, and a web and mobile app for booking and managing trips.',
    },
    {
      heading: 'The challenge',
      body: 'Each concept serves a different audience, from city councils and tourism boards to everyday travellers. Every direction had to explain an AI product simply, earn trust quickly and give people a clear next step, while still feeling like part of the same brand.',
    },
    {
      heading: 'Breadcrumbz City AI',
      body: 'An AI concierge that answers residents’ and visitors’ questions by text message. I designed a nine-page website where every page opens with a bold photographic hero and a clear next step. Core pages cover the service, the team and the company, and four solution pages tailor the same AI to city services, tourism, sport and events. I also designed the social share images and favicons.',
      images: [
        cityAi('pages', 'Landing, services, team and about pages in browsers'),
        cityAi('ai-solutions', 'City services, tourism, sport and events solution pages in browsers'),
        cityAi('full-pages', 'Landing, services, team and about pages, top to bottom'),
        cityAi('solution-pages', 'The four AI solution pages, top to bottom'),
        cityAi('brand-social', 'Social share images and favicon'),
      ],
    },
    {
      heading: 'Breadcrumbz.ai',
      body: 'An AI travel assistant that books flights, hotels and restaurants. I designed a responsive landing page with playful travel illustrations, and a sign-up that compares three plans, confirms the chosen one and verifies by email or phone in a single step. Each breakpoint is designed on its own, with plan cards stacking one by one on mobile.',
      images: [
        ai('hero', 'Breadcrumbz.ai landing page on a laptop, beside the project intro'),
        ai('responsive', 'Landing page on a laptop, tablet and phone'),
        ai('sign-up', 'Choose a plan and verify by email or phone'),
        ai('sign-up-responsive', 'Sign-up and verification on tablet and mobile'),
      ],
    },
    {
      heading: 'Breadcrumbz Travel',
      body: 'A web and mobile app to search and book flights and hotels, manage trips, chat with an AI assistant and earn rewards. I designed both platforms as one product, plan on desktop and travel with mobile, with focused booking steps from search to confirmation, all bookings in one place, and a travel wallet and referral programme that reward loyalty.',
      images: [
        travel('web-and-mobile', 'The web app on a laptop beside the mobile app on phones'),
        travel('web-flight', 'Web flight booking from search to trip confirmation'),
        travel('web-hotel', 'Web hotel booking from search to confirmation'),
        travel('web-bookings', 'Upcoming and past bookings on the web'),
        travel('web-ai-assistant', 'AI assistant chat and settings on the web'),
        travel('web-rewards', 'Travel wallet, companions and referral rewards on the web'),
        travel('mobile-flight', 'Mobile flight booking in five screens'),
        travel('mobile-ai-assistant', 'Mobile AI assistant, saved chats and travel preferences'),
        travel('mobile-rewards', 'Mobile referral and rewards screens'),
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'Exploring three directions side by side showed how one brand can stretch across very different audiences when the core story stays the same. In every concept, short and focused steps mattered more than showing everything at once.',
    },
  ],
}
