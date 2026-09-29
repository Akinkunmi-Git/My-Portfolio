/*
  Copy is transcribed from the SMC mobile design (the corrected version).
  Images are exported from the original files in the SMC image folder:
  2400px wide for desktop, 760px wide (`-mobile`) for phones.
*/
const SIZES = {
  hero: [2400, 1421],
  problem: [2400, 1421],
  solution: [2400, 1421],
  'design-approach': [2400, 2371],
  'demo-divisions': [2400, 1972],
  'demo-engagement-models': [2400, 1451],
  'demo-service-lines': [2400, 1451],
  'demo-how-it-works': [2400, 1168],
  'demo-forms': [2400, 2371],
}

const img = (name, alt) => {
  const [width, height] = SIZES[name]
  return {
    src: `/assets/projects/smc-medical/${name}.webp`,
    width,
    height,
    alt,
    mobile: {
      src: `/assets/projects/smc-medical/${name}-mobile.webp`,
      width: 760,
      height: Math.round((760 * height) / width),
    },
  }
}

export const smcMedical = {
  meta: [
    { label: 'Platform', value: 'B2B / Healthcare' },
    { label: 'Year', value: '2024' },
    { label: 'Tool', value: 'Figma and Wordpress' },
    { label: 'Duration', value: '4 Weeks' },
  ],
  hero: img('hero', 'SMC Medical Consultants homepage shown on a laptop'),
  sections: [
    {
      body: 'Selected Medical Consultants (SMC) is a healthcare revenue-cycle consulting firm that helps medical providers recover lost revenue and navigate the complexities of insurance reimbursement from eligibility to reimbursement. The company also operates specialized care divisions, including post-op recovery and adult residential care. Its website serves as the firm’s digital front door, making complex services easier to understand, showcasing its divisions and expertise, building trust with healthcare providers, and guiding visitors toward requesting its services.',
    },
    {
      heading: 'Problem:',
      body: 'SMC’s services are complex, covering technical revenue-cycle work such as denials, appeals, coding, compliance, and recovery, alongside several specialized care divisions. The challenge was to organize all of this into a clear and credible experience for busy healthcare providers who need to understand the right service quickly. The website needed to communicate SMC’s expertise, build trust, and make it easy for visitors to find the services relevant to their needs and take the next step.',
      images: [img('problem', '“Our Commitment to Excellence” section shown on a laptop')],
    },
    {
      heading: 'Solution:',
      body: 'The site leads with a clear value proposition—“Guiding Healthcare Providers, From Eligibility to Reimbursement” and then breaks down the complexity behind it. The mission is explained in simple terms, while the different care divisions are presented as clear, scannable cards. An “On-Demand Services” section allows providers to choose specific services without committing to a long-term contract. A transparent consulting and engagement model sets expectations, while a simple “How It Works” flow makes the process easy to understand. Clear request forms and “Request Services” calls-to-action guide visitors toward taking the next step. The result is a professional and approachable experience that makes a complex healthcare service easier to understand and navigate.',
      images: [img('solution', '“On Demand Services” pricing section shown on a laptop')],
    },
    {
      heading: 'My Role',
      body: 'The SMC website was taken from concept to a live product, covering the full experience from content structure and service architecture to visual direction. The site was designed in Figma and developed in WordPress, with both design and development handled end to end. This ensured the final product stayed consistent with the original vision, with minimal loss between design and implementation.',
    },
    {
      heading: 'Design Approach',
      body: 'The core of the approach was balancing authority with clarity. A calm deep green and cream palette creates a professional and trustworthy feel, while real photography of care settings keeps the experience human. The main focus was structuring SMC’s wide range of services into clear sections, divisions, service lines, engagement models, and process steps so healthcare providers could quickly find what they needed without feeling overwhelmed. Consistent “Request Services” calls-to-action and simple request forms keep the next step clear and accessible throughout the site.',
      images: [img('design-approach', 'Collage of SMC Medical Consultants page designs')],
    },
    {
      heading: 'Demos',
      body: 'The SMC experience brings together the key parts of the website, from the mission-led homepage and “Eligibility to Reimbursement” hero to the Divisions section, On-Demand Services, Service Lines, Engagement Models, and “How It Works” process. Service and placement request forms provide clear paths for providers to take action. The website was designed responsively for desktop and mobile, with the screens presented in browser mockups to reflect the primary web experience while maintaining a consistent experience across mobile.',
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
      body: 'Designing and developing the SMC site taught me how to personally take complex, technical information and turn it into a clear, trustworthy experience. I had to make decisions about what information providers needed first, how services should be grouped, and how each section should guide them toward the next step without feeling overwhelmed. Carrying the work from Figma into a live WordPress build also strengthened my ability to think beyond the design file and consider how my decisions would translate into the final product. One thing I would refine next time is simplifying some of the content even further, especially in areas where multiple services and details compete for attention.',
    },
  ],
}
