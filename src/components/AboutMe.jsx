import styles from './AboutMe.module.css'

const EMAIL = 'Akinkunmivictor5545@gmail.com'
// WhatsApp needs the international number: 0816 640 1692 → +234 816 640 1692.
const WHATSAPP = 'https://wa.me/2348166401692'

const details = [
  { label: 'Name', value: 'Akinkunmi Victor' },
  { label: 'Role', value: 'Product Designer · UI/UX Designer · Web Designer & Developer' },
  { label: 'Location', value: 'Lagos, Nigeria · Open to remote' },
  { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
]

// Matches the Core skills on the CV.
const expertise = [
  'Product Design',
  'UI/UX Design',
  'User Flows',
  'Information Architecture',
  'Wireframing',
  'Interactive Prototyping',
  'Design Systems',
  'Dashboards & Admin',
  'E-commerce & Checkout',
  'Responsive Design',
  'Figma',
  'WordPress & Elementor',
  'HTML & CSS',
  'ChatGPT',
  'Claude Code',
  'Design Reviews & Handoff',
]

// Content and layout follow the About Me popup design.
export default function AboutMe() {
  return (
    <article className={styles.about}>
      <h2 className={styles.title}>About Me</h2>

      <div className={styles.profile}>
        <img
          className={styles.portrait}
          src="/assets/about/portrait.webp"
          width="880"
          height="992"
          alt="Portrait of Akinkunmi Victor"
        />
        {/* Contact details stay selectable and copyable for recruiters. */}
        <dl className={styles.details} data-copyable>
          {details.map((item) => (
            <div key={item.label} className={styles.row}>
              <dt className={styles.label}>{item.label}</dt>
              <dd className={styles.value}>
                {item.href ? <a href={item.href}>{item.value}</a> : item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <section className={styles.card}>
        <p className={styles.body}>
          I’m a Product Designer with over three years of freelance experience designing web and mobile products
          for e-commerce, healthcare, entertainment, travel, events, mobility and nonprofit clients.
        </p>
        <p className={styles.body}>
          I work with product managers from user flows and wireframes to high-fidelity UI, interactive prototypes
          and reusable components in Figma, then hand off to developers or build the site myself in WordPress
          (Elementor), HTML/CSS and Claude Code.
        </p>
        <p className={styles.body}>
          I’ve designed and built four live client websites. After launch, one grew users by over 40%, another
          raised donations by 20%, and a third lifted enquiry form submissions by 12%.
        </p>
        <p className={styles.body}>
          I use AI tools in my everyday workflow: ChatGPT for research and copywriting, and Claude Code to
          prototype and build websites faster.
        </p>
      </section>

      <section className={styles.card}>
        <h3 className={styles.heading}>Expertise</h3>
        <p className={styles.body}>{expertise.join(' · ')}</p>
      </section>

      <a className={styles.contact} href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Contact me on WhatsApp (opens in a new tab)">
        Contact me
      </a>
    </article>
  )
}
