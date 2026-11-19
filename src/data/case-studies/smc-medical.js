import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('smc-medical', {
  hero: [2400, 1421],
  problem: [2400, 1421],
  solution: [2400, 1421],
  'design-approach': [2400, 4059],
  'demo-divisions': [2400, 1972],
  'demo-engagement-models': [2400, 1451],
  'demo-service-lines': [2400, 1451],
  'demo-how-it-works': [2400, 1168],
  'demo-forms': [2400, 3210],
})

export const smcMedical = {
  subtitle: 'Making complex healthcare services easy to choose.',
  role: 'UI/UX Designer & WordPress Developer',
  meta: [
    { label: 'Platform', value: 'B2B / Healthcare' },
    { label: 'Year', value: '2025' },
    { label: 'Tool', value: 'Figma and WordPress' },
    { label: 'Duration', value: '2 Weeks' },
    { label: 'Website', value: 'selectedmedicalconsultants.com', href: 'https://selectedmedicalconsultants.com/', size: 'xsmall' },
  ],
  hero: img('hero', 'SMC Medical Consultants homepage shown on a laptop'),
  sections: [
    {
      body: 'Selected Medical Consultants (SMC) helps medical providers manage insurance reimbursement and recover lost revenue, and runs care divisions for post-op recovery and adult residential care.',
    },
    {
      heading: 'The challenge',
      body: 'SMC offers technical revenue-cycle work, from denials and appeals to coding, compliance and recovery, alongside its care divisions. Busy healthcare providers needed to find the right service quickly, trust the firm’s expertise, and know exactly how to get started.',
      images: [img('problem', '“Our Commitment to Excellence” section shown on a laptop')],
    },
    {
      heading: 'How I worked',
      body: 'I designed the site in Figma and built it in WordPress. The homepage opens on one clear promise, “Guiding Healthcare Providers, From Eligibility to Reimbursement,” then breaks the offer down: each care division gets its own card, on-demand services sit beside the longer engagement models, and a short “How It Works” list explains the process. A single “Request Services” action repeats across the site, and a deep green and cream palette with real photos keeps it calm and human.',
      images: [img('solution', '“On Demand Services” section shown on a laptop')],
    },
    {
      heading: 'Outcome',
      body: 'SMC went from a dense list of services to clear paths to the right help. Providers can see what the firm does before they scroll, choose a single service or a full engagement, and request it in a few steps. Owning both design and build kept the live site true to the design.',
    },
    {
      heading: 'Key screens',
      body: 'The divisions, service lines, process and request forms, as they appear on the live site.',
      images: [
        [
          img('demo-divisions', '“Divisions of Selected Medical Consultants” section'),
          img('demo-service-lines', '“Our Service Lines” section'),
        ],
        [
          img('demo-how-it-works', '“How It Works” step list'),
          img('demo-engagement-models', '“Engagement Models Built Around Your Needs” section'),
        ],
        img('demo-forms', 'Service request forms for Post-Op Care and Adult Residential Care'),
        img('design-approach', 'SMC homepage and About page, top to bottom'),
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'Complex services become easier to choose when they are grouped by what the visitor needs, not by how the business is organised. Owning both the design and the WordPress build kept the live site faithful to the design. On the next iteration, I would simplify the service-heavy sections further so each page leads with a single priority.',
    },
  ],
}
