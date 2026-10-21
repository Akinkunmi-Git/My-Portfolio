import { imageSet } from './images.js'

// Copy is transcribed from the SMC mobile design (the corrected version).
const img = imageSet('smc-medical', {
  hero: [2400, 1421],
  problem: [2400, 1421],
  solution: [2400, 1421],
  'design-approach': [2400, 2371],
  'demo-divisions': [2400, 1972],
  'demo-engagement-models': [2400, 1451],
  'demo-service-lines': [2400, 1451],
  'demo-how-it-works': [2400, 1168],
  'demo-forms': [2400, 2371],
})

export const smcMedical = {
  meta: [
    { label: 'Platform', value: 'B2B / Healthcare' },
    { label: 'Year', value: '2025' },
    { label: 'Tool', value: 'Figma and Wordpress' },
    { label: 'Duration', value: '2 Weeks' },
    { label: 'Website', value: 'selectedmedicalconsultants.com', href: 'https://selectedmedicalconsultants.com/', size: 'xsmall' },
  ],
  hero: img('hero', 'SMC Medical Consultants homepage shown on a laptop'),
  sections: [
    {
      body: 'Selected Medical Consultants (SMC) is a healthcare consulting firm that helps medical providers manage insurance reimbursement and recover lost revenue. The company also offers specialized care services, including post-op recovery and adult residential care. The website makes these services easy to understand, builds trust, and guides healthcare providers toward requesting services.',
    },
    {
      heading: 'Problem',
      body: 'SMC offers complex revenue-cycle services, including denials, appeals, coding, compliance, and recovery, alongside specialized care services. The challenge was to organize this information into a clear and credible experience that helps busy healthcare providers quickly find the right service. The website also needed to communicate SMC’s expertise, build trust, and make it easy for visitors to take the next step.',
      images: [img('problem', '“Our Commitment to Excellence” section shown on a laptop')],
    },
    {
      heading: 'Solution',
      body: 'The website starts with a clear message: “Guiding Healthcare Providers, From Eligibility to Reimbursement.” Services are grouped into clear sections, making it easy to find the right support. Care divisions are shown in simple cards, while on-demand services give providers more flexibility. A simple “How It Works” section explains the process, with clear “Request Services” buttons guiding visitors to the next step. The result is a clear, professional website that makes SMC’s services easy to understand.',
      images: [img('solution', '“On Demand Services” pricing section shown on a laptop')],
    },
    {
      heading: 'My Role',
      body: 'The SMC website was taken from concept to a live product, covering the full experience from content structure and service architecture to visual direction. The site was designed in Figma and developed in WordPress, with both design and development handled end to end. This ensured the final product stayed consistent with the original vision, with minimal loss between design and implementation.',
    },
    {
      heading: 'Design Approach',
      body: 'The goal was to make SMC feel professional while keeping the website simple and easy to use. A deep green and cream color palette creates a calm and trustworthy look, while real photos make the site feel more human. Services are grouped into clear sections so providers can quickly find what they need. Consistent “Request Services” buttons and simple forms make it easy to take the next step.',
      images: [img('design-approach', 'Collage of SMC Medical Consultants page designs')],
    },
    {
      heading: 'Demos',
      body: 'The SMC website brings together the key services and information in one clear experience. The homepage introduces the brand and its “Eligibility to Reimbursement” message, followed by Divisions, On-Demand Services, Service Lines, Engagement Models, and “How It Works.” Simple request forms give providers a clear way to get started. The website was designed for both desktop and mobile, with the main screens presented in browser mockups.',
      images: [
        img('demo-divisions', '“Divisions of Selected Medical Consultants” section'),
        img('demo-engagement-models', '“Engagement Models Built Around Your Needs” section'),
        img('demo-service-lines', '“Our Service Lines” section'),
        img('demo-how-it-works', '“How It Works” step list'),
        img('demo-forms', 'Service request forms for Post-Op Care and Adult Residential Care'),
      ],
    },
    {
      heading: 'Reflection',
      body: 'Working on SMC taught me how to make complex information simple and easy to understand. I learned how to group services clearly and guide users through the website without making it feel crowded. Building the site from Figma in WordPress also helped me understand how design choices work in a real website. Next time, I would simplify some sections even more.',
    },
  ],
}
