import { useState } from 'react'
import styles from './Notes.module.css'

// Content and layout follow the Notes popup design (Experience and About notes).
const experience = [
  {
    role: 'Product Designer & Developer',
    company: 'Belleza Detty December',
    year: '2026',
    points: [
      'Redesigned the e-commerce experience from the ground up and developed the new platform using Claude Code.',
      'Introduced a personalized Basket feature that allows users to build and manage prepaid provision plans.',
      'Designed seamless installment-based checkout and payment-plan flows across desktop and mobile.',
    ],
  },
  {
    role: 'UI/UX Designer & WordPress Developer',
    company: 'Selected Medical Consultants',
    year: '2025',
    points: [
      'Led the end-to-end creation of a healthcare revenue-cycle consulting website in Figma and WordPress.',
      'Translated complex healthcare services into a clear, credible digital experience across multiple divisions and service lines.',
      'Structured dense offerings and inquiry flows to help providers understand services and take action.',
    ],
  },
  {
    role: 'UI/UX Designer & WordPress Developer',
    company: 'The RightWay Foundation',
    year: '2025',
    points: [
      'Built the nonprofit website in Figma and WordPress for an organization supporting transition-age foster youth.',
      'Connected the organization’s mission with clear pathways for donations, programs, and community involvement.',
      'Simplified a broad range of programs and events into an intuitive, action-driven structure.',
    ],
  },
  {
    role: 'Product & Landing Page Designer',
    company: 'TapPlay',
    year: '2025',
    points: [
      'Crafted the product and landing page for an NFC platform that turns physical merchandise into instant digital access.',
      'Unified artist and fan experiences into a clear two-sided product ecosystem.',
      'Translated a new and unfamiliar concept into a concise landing-page experience that communicates its value at a glance.',
    ],
  },
  {
    role: 'Product Designer & Developer',
    company: 'NamelessShop',
    year: '2024',
    points: [
      'Shaped the e-commerce and membership experience for a fashion brand built around shared ownership.',
      'Established a connected system spanning the storefront, member and owner dashboards, accounts, and admin.',
      'Simplified the co-ownership model across different user tiers, making the experience easier to understand and navigate.',
    ],
  },
  {
    role: 'Product Designer',
    company: 'Breadcrumbz',
    year: '2024',
    points: [
      'Developed the end-to-end experience and interactive prototype for a travel-discovery app.',
      'Defined the journey from discovering destinations to planning and booking trips shared by other travelers.',
      'Combined destinations, travel tips, photos, maps, and bookings into a cohesive mobile experience.',
    ],
  },
  {
    role: 'UI/UX Designer',
    company: 'InstaPass',
    year: '2024',
    points: [
      'Designed the UI/UX for an event ticketing and discovery platform',
      'Built a scannable, visual-first browsing experience with fast paths to purchase',
    ],
  },
  {
    role: 'Product Designer & WordPress Developer',
    company: 'Kruzin Connect',
    year: '2023',
    points: [
      'Led the product experience for a ride-hailing and mobility platform across web and mobile, focused on safe and accessible transport.',
      'Defined booking, live tracking, in-app payments, and safety flows, while developing the marketing website in WordPress.',
      'Prioritized trust throughout the rider journey with driver details, real-time ETAs, and one-tap safety options.',
    ],
  },
]

const about = [
  'I’m Akinkunmi, a Product Designer focused on creating digital experiences that are simple, useful, and easy to navigate.',
  'For the past 3+ years, I’ve been designing digital products and websites across e-commerce, healthcare, entertainment, travel, events, and nonprofit. My work covers everything from user flows and wireframes to high-fidelity UI, prototypes, and responsive web design.',
  'I believe good design should look good, but more importantly, it should make things easier for people. My approach combines thoughtful UX, clear visual systems, and simple interfaces to turn complex ideas into products people can understand and use.',
  'Alongside design, I build websites with WordPress and use HTML, CSS, and Claude Code to bring ideas to life. This helps me understand both the design and development side of a product and create work that is practical to build.',
  'I’m always interested in working on products that solve real problems, create meaningful experiences, and have room to grow.',
]

const notes = [
  { id: 'experience', title: 'Experience', preview: 'My professional journey.' },
  {
    id: 'about',
    title: 'About',
    preview: 'I’m Akinkunmi , a produ....',
    // Phones have room for more, so show a longer preview there.
    mobilePreview: 'I’m Akinkunmi, a Product Designer focused on creating digital experiences that are simple, useful, and easy to navigate.',
  },
]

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
            {experience.map((job) => (
              <section key={job.company} className={styles.job}>
                <h3 className={styles.jobTitle}>
                  {job.role} — {job.company} · [{job.year}]
                </h3>
                <ul className={styles.points}>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </section>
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
