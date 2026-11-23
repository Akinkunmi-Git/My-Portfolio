import { useState } from 'react'
import styles from './Notes.module.css'

// Same structure and wording as the CV (Akinkunmi_Victor_Resume.pdf).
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
      'Mapped the purchase journey (package, delivery slot, basket, payment and delivery) into a clearer checkout, redesigned the admin side, and built the site using Claude Code.',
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
      'Designed the website in Figma and built it in WordPress.',
      'Structured service pages and enquiry routes so healthcare providers can understand complex services and find the right support.',
      'Presented design documentation for the proposed experience; the client approved it after one round of revisions.',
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
      'Designed artist flows, artist dashboards and admin interfaces.',
      'Worked with the product manager to define user needs and review proposed experiences.',
      'Received design approval and handed off the completed designs to developers.',
    ],
  },
  {
    company: 'The RightWay Foundation',
    role: 'UI/UX & Web Designer',
    dates: 'Jul 2025 to Sep 2025',
    context: 'Nonprofit',
    site: { label: 'therightwayfoundation.org', href: 'https://therightwayfoundation.org/' },
    points: [
      'Designed the website in Figma and built it in WordPress, with responsive layouts for desktop, tablet and mobile.',
      'Delivered programme, donation, support-service, events, shop and blog pages that the organisation now uses.',
      'Structured the site so visitors can explore programmes and resources easily.',
    ],
    result: 'donations rose 20% after launch, helped by faster load times and a fully mobile-responsive layout.',
  },
  {
    company: 'InstaPass',
    role: 'Product Designer',
    dates: 'Nov 2024 to Dec 2024',
    context: 'Events and ticketing',
    points: [
      'Designed an event discovery and ticketing experience covering concerts, sports, festivals, comedy and theatre.',
      'Defined the information architecture, user flows, wireframes and high-fidelity UI, including filters, event cards and the booking flow.',
      'Gathered feedback on the flows through team-based user simulations.',
      'Received design approval and handed off the completed designs to developers.',
    ],
  },
  {
    company: 'Breadcrumbz',
    role: 'Product Designer',
    dates: 'Sep 2024 to Oct 2024',
    context: 'Travel · Mobile app',
    points: [
      'Designed a travel discovery and planning app covering destinations, trails, itineraries, maps and travel resources.',
      'Reviewed user needs with the product manager and gathered informal feedback through team-based testing.',
      'Produced responsive mobile UI and interactive prototypes in Figma.',
      'Received design approval and handed off the completed designs to developers.',
    ],
  },
  {
    company: 'NamelessShop',
    role: 'UI/UX & Product Designer',
    dates: 'Jan 2024 to Jul 2024',
    context: 'E-commerce and membership',
    site: { label: 'namelessshop.biz', href: 'https://namelessshop.biz/' },
    points: [
      'Designed a live e-commerce and membership platform: storefront, checkout, membership features, customer dashboard, admin interface and transactional emails.',
      'Structured the shopping experience to make the shared-ownership and membership model easier to understand.',
      'Created responsive layouts and reusable UI components in Figma, implemented by the development team.',
      'Worked with the product manager and developers through regular design reviews to align the designs with product requirements.',
    ],
  },
  {
    company: 'Kruzin Connect',
    role: 'Product Designer',
    dates: 'Apr 2023 to May 2024',
    context: 'Mobility (ride-hailing)',
    site: { label: 'kruzinconnect.com', href: 'https://kruzinconnect.com/' },
    points: [
      'Designed web and mobile interfaces centred on a simple booking experience; the client approved the designs.',
      'Defined the user flows and core ride-booking and trip-management screens.',
      'Designed and built the company’s responsive website in WordPress and Elementor.',
    ],
  },
]

// Self-initiated concepts, written in the same pattern as client work.
const personal = [
  {
    company: 'Kraven',
    role: 'Product Designer',
    context: 'Fintech · Mobile wallet app',
    points: [
      'Designed a mobile wallet for instant transfers, bills, airtime and cashback, from onboarding to every money flow.',
      'Designed a sign-up flow built around BVN verification, a 4-digit PIN and Face ID.',
      'Designed a four-step transfer flow that keeps the amount in view and asks for approval only once.',
    ],
  },
  {
    company: 'Neuro',
    role: 'Product Designer',
    context: 'AI and Web3 · Web and mobile app',
    points: [
      'Designed a decentralised AI workspace for uploading datasets, training models and deploying AI agents.',
      'Designed the landing page, a wallet-connected web dashboard and a companion mobile app.',
      'Structured long upload forms into clear groups so they stay usable on a small screen.',
    ],
  },
  {
    company: 'Breadcrumbz Travel',
    role: 'Product Designer',
    context: 'Travel · Web and mobile app',
    points: [
      'Explored a new product direction for Breadcrumbz: flight and hotel booking, trip management, an AI assistant and rewards.',
      'Designed matching web and mobile experiences, from search to confirmed booking.',
    ],
  },
  {
    company: 'Breadcrumbz City AI',
    role: 'Product Designer',
    context: 'AI product · Website',
    points: [
      'Designed a nine-page website for an AI city concierge delivered by SMS.',
      'Designed dedicated solution pages for city services, tourism, sport and events, plus social and favicon assets.',
    ],
  },
  {
    company: 'Breadcrumbz.ai',
    role: 'Product Designer',
    context: 'Travel and AI · Responsive web',
    points: [
      'Designed a responsive landing page and plan-based sign-up for an AI travel assistant.',
      'Designed separate layouts for desktop, tablet and mobile, including email and phone verification.',
    ],
  },
  {
    company: 'BriskPay',
    role: 'Product Designer',
    context: 'Fintech · Landing page',
    points: ['Designed a landing page for a payments app covering bill splitting, international transfers and virtual cards.'],
  },
  {
    company: 'VitaSync',
    role: 'Product Designer',
    context: 'HealthTech · Landing page',
    points: ['Designed a landing page for a health-tracking platform, including value cards, a care-team section and subscription plans.'],
  },
  {
    company: 'Freshume',
    role: 'Product Designer',
    context: 'Web3 · Landing page',
    points: ['Designed a landing page that explains blockchain-verified credentials through feature cards and a six-step process.'],
  },
]

const about = [
  'I’m Akinkunmi, a Product Designer based in Lagos, Nigeria, and open to remote work.',
  'For over three years, I’ve worked as a freelance product designer, designing web and mobile products for e-commerce, healthcare, entertainment, travel, events, mobility and nonprofit clients.',
  'I work with product managers from user flows and wireframes to high-fidelity UI, interactive prototypes and reusable components in Figma, then hand off to developers or build the site myself in WordPress (Elementor), HTML/CSS and Claude Code.',
  'I’ve designed and built four live client websites. After launch, one grew users by over 40%, another raised donations by 20%, and a third lifted enquiry form submissions by 12%.',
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
            <p className={styles.groupContext}>Self-initiated concepts</p>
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
