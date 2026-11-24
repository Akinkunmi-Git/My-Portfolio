import { useState } from 'react'
import styles from './Notes.module.css'

// Same structure and wording as the CV (public/Akinkunmi_Victor_Resume.pdf).
const freelance = {
  title: 'Freelance Product Designer & Web Developer',
  dates: 'Apr 2023 to Sep 2026',
  context: 'Freelance · Client projects across seven industries',
}

const experience = [
  {
    company: 'Belleza Detty December',
    role: 'UI/UX & Web Designer',
    dates: 'Jul 2026 to Sep 2026',
    context: 'E-commerce',
    site: { label: 'bellezaworld.com', href: 'https://www.bellezaworld.com/' },
    points: [
      'Redesigned and launched the e-commerce experience, simplifying package selection and the shopping flow.',
      'Introduced a personalised basket that lets customers choose products based on their preferences.',
      'Restructured the purchase journey (package, delivery slot, basket, payment and delivery) into a streamlined checkout, rebuilt the admin experience and developed the site with Claude Code.',
    ],
    result: 'users grew by over 40% after the redesign (admin metrics), and existing users responded positively to the easier product discovery and navigation.',
  },
  {
    company: 'SMC Medical Consultants',
    role: 'UI/UX & Web Designer',
    dates: 'Sep 2025 to Oct 2025',
    context: 'Healthcare revenue-cycle consulting',
    site: { label: 'selectedmedicalconsultants.com', href: 'https://selectedmedicalconsultants.com/' },
    points: [
      'Took the website from Figma concept to a live WordPress build.',
      'Structured service pages and enquiry routes so healthcare providers can understand complex services and find the right support.',
      'Presented the proposed experience with supporting documentation, securing client sign-off after a single revision round.',
    ],
    result: 'built working enquiry forms for providers to submit service requests; form submissions rose 12% after launch.',
  },
  {
    company: 'TapPlay',
    role: 'Product Designer',
    dates: 'Aug 2025 to Oct 2025',
    context: 'Entertainment · NFC-powered music platform',
    points: [
      'Mapped the fan journey from NFC tap and artist discovery to merchandise and music playback.',
      'Created artist flows, artist dashboards and admin interfaces.',
      'Partnered with the product manager to define user needs and evaluate proposed experiences.',
      'Secured stakeholder approval and delivered developer-ready specifications for build.',
    ],
  },
  {
    company: 'The RightWay Foundation',
    role: 'UI/UX & Web Designer',
    dates: 'Jul 2025 to Sep 2025',
    context: 'Nonprofit',
    site: { label: 'therightwayfoundation.org', href: 'https://therightwayfoundation.org/' },
    points: [
      'Delivered the website from Figma to WordPress, with responsive layouts across desktop, tablet and mobile.',
      'Launched programme, donation, support-service, events, shop and blog pages that remain in active use.',
      'Organised the information architecture so visitors can find programmes and resources quickly.',
    ],
    result: 'donations rose 20% after launch, helped by faster load times and a fully mobile-responsive layout.',
  },
  {
    company: 'InstaPass',
    role: 'Product Designer',
    dates: 'Nov 2024 to Dec 2024',
    context: 'Events and ticketing',
    points: [
      'Shaped an event discovery and ticketing experience spanning concerts, sports, festivals, comedy and theatre.',
      'Defined the information architecture, user flows, wireframes and high-fidelity UI, including filters, event cards and the booking flow.',
      'Validated key flows through team-based user simulations.',
      'Obtained final approval and prepared a complete developer handoff.',
    ],
  },
  {
    company: 'Breadcrumbz',
    role: 'Product Designer',
    dates: 'Sep 2024 to Oct 2024',
    context: 'Travel · Mobile app',
    points: [
      'Crafted a travel discovery and planning app covering destinations, trails, itineraries, maps and travel resources.',
      'Aligned on user needs with the product manager and refined the experience through team-based testing.',
      'Produced responsive mobile UI and interactive prototypes in Figma.',
      'Signed off the designs with stakeholders and handed over production-ready files to engineering.',
    ],
  },
  {
    company: 'NamelessShop',
    role: 'UI/UX & Product Designer',
    dates: 'Jan 2024 to Jul 2024',
    context: 'E-commerce and membership',
    site: { label: 'namelessshop.biz', href: 'https://namelessshop.biz/' },
    points: [
      'Led UI/UX for a live e-commerce and membership platform: storefront, checkout, membership features, customer dashboard, admin interface and transactional emails.',
      'Simplified the shopping experience so the shared-ownership and membership model is easy to grasp.',
      'Assembled a library of responsive layouts and reusable Figma components, implemented by the development team.',
      'Ran regular design reviews with the product manager and developers to keep the product aligned with its requirements.',
    ],
  },
  {
    company: 'Kruzin Connect',
    role: 'Product Designer',
    dates: 'Apr 2023 to May 2024',
    context: 'Mobility (ride-hailing)',
    site: { label: 'kruzinconnect.com', href: 'https://kruzinconnect.com/' },
    points: [
      'Developed client-approved web and mobile interfaces centred on a frictionless booking experience.',
      'Outlined the user flows and the core ride-booking and trip-management screens.',
      'Shipped the company’s responsive website in WordPress and Elementor.',
    ],
  },
]

// Personal projects, in the CV's format: "Name · Type", then bullets.
const personalIntro = 'Self-initiated concept products, designed end to end in Figma and presented as case studies on this site.'

const personal = [
  {
    company: 'Kraven',
    role: 'Fintech mobile app (iOS & Android)',
    points: [
      'Conceived a Nigerian mobile wallet for instant transfers, bill payments, airtime and cashback.',
      'Architected the end-to-end journey: onboarding, account creation with BVN verification and a 4-digit PIN, password and PIN sign-in, and password recovery.',
      'Unified the everyday money screens (send, pay, beneficiaries and profile) in a consistent, component-based UI.',
    ],
  },
  {
    company: 'VitaSync',
    role: 'HealthTech landing page',
    points: [
      'Built the landing page for a health-tracking platform offering personalised monitoring and expert support.',
      'Composed sections for value metrics, chat-style health updates, a care-team showcase and a three-tier pricing comparison.',
    ],
  },
  {
    company: 'Neuro',
    role: 'AI platform (web & mobile)',
    points: [
      'Envisioned a decentralised AI workspace for uploading datasets, training models and deploying AI agents.',
      'Visualised usage, compute and earnings in a wallet-connected dashboard, alongside a built-in code editor and agent configuration for desktop and mobile.',
    ],
  },
  {
    company: 'Freshume',
    role: 'Web3 landing page',
    points: [
      'Positioned a Web3 credentials product through a landing page covering LinkedIn sign-in, NFT-minted credentials and on-chain verification for employers.',
      'Clarified the blockchain process with a six-step user flow and a phased product roadmap.',
    ],
  },
  {
    company: 'BriskPay',
    role: 'Fintech landing page',
    points: [
      'Communicated a payments app’s core value (bill splitting, savings goals, international transfers and virtual cards) in a single-scroll landing page.',
      'Devised a country-by-country rate table that makes cross-border transfer costs easy to compare.',
    ],
  },
  // Not on the CV, but on the desktop, so it is listed here too.
  {
    company: 'Breadcrumbz Concepts',
    role: 'Travel and AI (websites & web app)',
    points: [
      'Explored three new product directions for Breadcrumbz: an AI city concierge delivered by SMS, an AI travel assistant with a plan-based sign-up, and a web and mobile app for booking and managing trips.',
    ],
  },
]

const about = [
  'I’m Akinkunmi, a Product Designer based in Lagos, Nigeria, and open to remote work.',
  'For over three years, I’ve worked as a freelance product designer, designing web and mobile products for e-commerce, healthcare, entertainment, travel, events, mobility and nonprofit clients.',
  'I work with product managers from user flows and wireframes to high-fidelity UI, interactive prototypes and reusable components in Figma, then hand off to developers or build the site myself in WordPress (Elementor), HTML/CSS and Claude Code.',
  'I’ve designed and built four live client websites. After launch, one grew users by over 40%, another raised donations by 20%, and a third lifted enquiry form submissions by 12%.',
  'I use AI tools in my everyday workflow: ChatGPT for research and copywriting, and Claude Code to prototype and build websites faster.',
  'I’m always interested in working on products that solve real problems, create meaningful experiences and have room to grow.',
]

const notes = [
  { id: 'experience', title: 'Experience', preview: 'My professional journey.' },
  {
    id: 'about',
    title: 'About',
    preview: 'I’m Akinkunmi, a produ…',
    // Phones have room for more, so show a longer preview there.
    mobilePreview: 'I’m Akinkunmi, a Product Designer based in Lagos, Nigeria, and open to remote work.',
  },
]

// "Company · Role · Dates", a grey context line, bullets, then a bold Result if there is one.
function Job({ job }) {
  return (
    <section className={styles.job}>
      <h4 className={styles.jobTitle}>
        {[job.company, job.role, job.dates].filter(Boolean).join(' · ')}
      </h4>
      {job.context && (
        <p className={styles.jobContext}>
          {job.context}
          {job.site && (
            <>
              {' · '}
              <a href={job.site.href} target="_blank" rel="noopener noreferrer">
                {job.site.label}
              </a>
            </>
          )}
        </p>
      )}
      <ul className={styles.points}>
        {job.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
        {job.result && (
          <li>
            <strong>Result:</strong> {job.result}
          </li>
        )}
      </ul>
    </section>
  )
}

export default function Notes() {
  const [current, setCurrent] = useState('experience')

  return (
    <div className={styles.notes}>
      <nav className={styles.sidebar} aria-label="Notes">
        {notes.map((note) => (
          <button
            key={note.id}
            type="button"
            className={`${styles.item} ${current === note.id ? styles.selected : ''}`}
            aria-current={current === note.id ? 'true' : undefined}
            onClick={() => setCurrent(note.id)}
          >
            <span className={styles.itemTitle}>{note.title}</span>
            <span className={`${styles.itemPreview} ${note.mobilePreview ? styles.desktopOnly : ''}`}>{note.preview}</span>
            {note.mobilePreview && (
              <span className={`${styles.itemPreview} ${styles.mobileOnly}`}>{note.mobilePreview}</span>
            )}
          </button>
        ))}
      </nav>

      <article className={styles.note}>
        {current === 'experience' ? (
          <>
            <h2 className={styles.title}>Experience</h2>
            <h3 className={styles.groupTitle}>
              {freelance.title} · {freelance.dates}
            </h3>
            <p className={styles.groupContext}>{freelance.context}</p>
            {experience.map((job) => (
              <Job key={job.company} job={job} />
            ))}

            <h2 className={`${styles.title} ${styles.subTitle}`}>Personal projects</h2>
            <p className={styles.groupContext}>{personalIntro}</p>
            {personal.map((job) => (
              <Job key={job.company} job={job} />
            ))}
          </>
        ) : (
          <>
            <h2 className={styles.title}>About</h2>
            {about.map((text) => (
              <p key={text} className={styles.paragraph}>{text}</p>
            ))}
          </>
        )}
      </article>
    </div>
  )
}
