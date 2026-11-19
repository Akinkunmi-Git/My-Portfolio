import styles from './AboutMe.module.css'

const EMAIL = 'Akinkunmivictor5545@gmail.com'
// WhatsApp needs the international number: 0816 640 1692 → +234 816 640 1692.
const WHATSAPP = 'https://wa.me/2348166401692'

const details = [
  { label: 'Name', value: 'Akinkunmi Victor' },
  { label: 'Role', value: 'Product Designer · Front-End Developer' },
  { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
]

const expertise = [
  'Product Design',
  'UI/UX',
  'Web Design',
  'Front-End Development',
  'Figma',
  'WordPress',
  'Claude Code',
  'Prototyping',
  'Responsive Design',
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
          I’m a Product Designer with over three years of experience designing clear, intuitive digital products
          for web and mobile. My work spans product design, UI/UX design and web design, turning ideas into
          user-centered solutions that balance usability, visual quality and business goals.
        </p>
        <p className={styles.body}>
          I work across the full design process, from user research and journey mapping to wireframes,
          high-fidelity interfaces, prototypes and design systems, with a focus on clarity and purpose in every
          project. I also build responsive websites in WordPress and use Figma, HTML, CSS and Claude Code to take
          designs from concept to a working product.
        </p>
        <p className={styles.body}>
          I believe good design goes beyond appearance. It should solve real problems, simplify complex
          interactions and create meaningful experiences for the people who use it. I enjoy collaborating with
          teams to turn ambitious ideas into thoughtful, well-crafted digital products.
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
