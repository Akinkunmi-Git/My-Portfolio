import { useState } from 'react'
import styles from './Notes.module.css'

// Content and layout follow the Notes popup design (Experience and About notes).
const experience = [
  {
    role: 'Product Designer & Developer',
    company: 'Belleza Detty December',
    year: '2026',
    points: [
      'Redesigned the e-commerce experience end to end and developed the new platform using Claude Code.',
      'Introduced a personalized Basket feature that lets users build and manage their own prepaid provision plans.',
      'Designed clear installment-based checkout and payment-plan flows across desktop and mobile.',
    ],
  },
  {
    role: 'UI/UX Designer & WordPress Developer',
    company: 'Selected Medical Consultants',
    year: '2025',
    points: [
      'Led the end-to-end design and build of a healthcare revenue-cycle consulting website in Figma and WordPress.',
      'Presented complex healthcare services as a clear, credible experience across multiple divisions and service lines.',
      'Structured service information and request flows to help providers find the right service and get started.',
    ],
  },
  {
    role: 'UI/UX Designer & WordPress Developer',
    company: 'The RightWay Foundation',
    year: '2025',
    points: [
      'Designed and built the website in Figma and WordPress for a nonprofit supporting transition-age foster youth.',
      'Connected the organization’s mission to clear pathways for donations, programs and community involvement.',
      'Organized a broad range of programs and events into a clear, action-focused structure.',
    ],
  },
  {
    role: 'Product & Landing Page Designer',
    company: 'TapPlay',
    year: '2025',
    points: [
      'Designed the mobile app and landing page for an NFC platform that turns physical merchandise into instant digital access.',
      'Brought the artist and fan experiences together into one clear, two-sided product.',
      'Explained a new and unfamiliar concept through a focused landing page that communicates its value at a glance.',
    ],
  },
  {
    role: 'Product Designer & Developer',
    company: 'NamelessShop',
    year: '2024',
    points: [
      'Designed the e-commerce and membership experience for a fashion brand built around shared ownership.',
      'Created a connected system spanning the storefront, member and owner dashboards, accounts and admin.',
      'Simplified the co-ownership model across user tiers, making it easier to understand and navigate.',
    ],
  },
  {
    role: 'Product Designer',
    company: 'Breadcrumbz',
    year: '2024',
    points: [
      'Designed the end-to-end experience and interactive prototype for a travel discovery app.',
      'Defined the journey from discovering destinations to planning and booking trips shared by other travelers.',
      'Brought destinations, travel tips, photos, maps and bookings together in one cohesive mobile experience.',
    ],
  },
  {
    role: 'UI/UX Designer',
    company: 'InstaPass',
    year: '2024',
    points: [
      'Designed the UI/UX for an event discovery and ticketing platform covering sports, concerts, festivals, comedy and theater.',
      'Created a visual, easy-to-scan browsing experience with a fast path from discovery to purchase.',
    ],
  },
  {
    role: 'Product Designer & WordPress Developer',
    company: 'Kruzin Connect',
    year: '2023',
    points: [
      'Led the product design for a ride-hailing platform across web and mobile, focused on safe and accessible transport.',
      'Designed the booking, live tracking, in-app payment and safety flows, and developed the marketing website in WordPress.',
      'Built trust throughout the rider journey with driver details, real-time ETAs and one-tap safety options.',
    ],
  },
]

const about = [
  'I’m Akinkunmi, a Product Designer who creates digital products that are simple, useful and easy to navigate.',
  'For over three years, I’ve designed digital products and websites across e-commerce, healthcare, entertainment, travel, events and the nonprofit sector. My work covers the full process, from user flows and wireframes to high-fidelity UI, prototypes and responsive web design.',
  'I believe good design should look good, but more importantly, it should make things easier for people. My approach combines thoughtful UX, clear visual systems and simple interfaces to turn complex ideas into products people can understand and use.',
  'Alongside design, I build websites in WordPress and use HTML, CSS and Claude Code to bring ideas to life. Understanding both design and development helps me create work that is practical to build.',
  'I’m always interested in working on products that solve real problems, create meaningful experiences and have room to grow.',
]

const notes = [
  { id: 'experience', title: 'Experience', preview: 'My professional journey.' },
  {
    id: 'about',
    title: 'About',
    preview: 'I’m Akinkunmi, a produ…',
    // Phones have room for more, so show a longer preview there.
    mobilePreview: 'I’m Akinkunmi, a Product Designer who creates digital products that are simple, useful and easy to navigate.',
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
