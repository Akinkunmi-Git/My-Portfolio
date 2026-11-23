import { imageSet } from './images.js'

// Card layout, with a short subtitle and challenge / how I worked / outcome sections.
const img = imageSet('smc-medical', {
  hero: [2400, 1350],
  services: [2400, 1350],
  'hybrid-model': [2400, 1350],
  founder: [2400, 1350],
  'request-forms': [2400, 1485],
  'full-pages': [2400, 3713],
})

export const smcMedical = {
  subtitle: 'Guiding healthcare providers from eligibility to reimbursement.',
  role: 'UI/UX & Web Designer',
  meta: [
    { label: 'Platform', value: 'B2B / Healthcare' },
    { label: 'Year', value: '2025' },
    { label: 'Tool', value: 'Figma and WordPress' },
    { label: 'Duration', value: '2 Weeks' },
    { label: 'Website', value: 'selectedmedicalconsultants.com', href: 'https://selectedmedicalconsultants.com/', size: 'xsmall' },
  ],
  hero: img('hero', 'SMC Medical Consultants homepage on a laptop, beside the project intro'),
  sections: [
    {
      body: 'Selected Medical Consultants (SMC) helps healthcare providers with insurance reimbursement and revenue recovery, and runs care divisions for post-op recovery and adult residential care. I designed the website in Figma and built it in WordPress: services, the founder story, a hybrid consulting model and detailed service request forms.',
    },
    {
      heading: 'The challenge',
      body: 'SMC offers technical revenue-cycle work alongside two care divisions and a set of on-demand services. Busy providers needed to understand that range quickly, trust the people behind it, and request the right service without getting lost in long intake forms.',
      images: [img('services', '“Divisions of Selected Medical Consultants” section in a browser')],
    },
    {
      heading: 'How I worked',
      body: 'I organised the site around how providers decide. Clear service divisions and on-demand offerings come first, a step-by-step section explains how SMC works alongside each provider, and a personal founder page builds trust with credentials and a clear story. The long intake forms for post-hip and residential care are broken into numbered sections with clear labels and spacing. A deep green palette and real photography keep it calm and human.',
      images: [img('hybrid-model', 'The hybrid consulting model, explained step by step')],
    },
    {
      heading: 'Outcome',
      body: 'Providers can see what SMC does, understand how the partnership works and submit a service request in one place. The client approved the design after one round of revisions, and enquiry form submissions rose 12% after launch.',
    },
    {
      heading: 'Key screens',
      body: 'The founder page, the two service request forms, and the home and About pages from top to bottom.',
      images: [
        img('founder', '“Meet the founder” page in a browser'),
        img('request-forms', 'Post-hip care and adult residential care request forms'),
        img('full-pages', 'SMC home and About pages, top to bottom'),
      ],
    },
    {
      heading: 'Key takeaways',
      body: 'Complex services become easier to choose when they are grouped by what the visitor needs, not by how the business is organised. Long forms feel shorter when they are split into numbered, clearly labelled sections. Owning both the design and the WordPress build kept the live site faithful to the design.',
    },
  ],
}
