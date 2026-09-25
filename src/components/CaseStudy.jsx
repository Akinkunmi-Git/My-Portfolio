import styles from './CaseStudy.module.css'

export default function CaseStudy({ title, meta, hero, sections }) {
  return (
    <article className={styles.caseStudy}>
      <h2 className={styles.title}>{title}</h2>

      <dl className={styles.meta}>
        {meta.map((item, i) => (
          <div key={i} className={styles.metaCard}>
            <dt className={styles.metaLabel}>{item.label} :</dt>
            <dd className={`${styles.metaValue} ${item.size ? styles[item.size] : ''}`}>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer">{item.value}</a>
              ) : (
                item.value
              )}
            </dd>
          </div>
        ))}
      </dl>

      <Media image={hero} className={styles.hero} eager />

      {sections.map((section, i) => (
        <section key={i} className={styles.card}>
          {section.heading && <h3 className={styles.heading}>{section.heading}</h3>}
          <p className={styles.body}>{section.body}</p>
          {section.images && (
            <div className={styles.images}>
              {section.images.map((image) => (
                <Media key={image.src} image={image} className={styles.image} />
              ))}
            </div>
          )}
        </section>
      ))}
    </article>
  )
}

// Phones get the crop from the mobile design; everything wider uses the desktop crop.
function Media({ image, className, eager = false }) {
  return (
    <picture>
      {image.mobile && (
        <source
          media={MOBILE_QUERY}
          srcSet={image.mobile.src}
          width={image.mobile.width}
          height={image.mobile.height}
        />
      )}
      <img
        className={className}
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </picture>
  )
}

const MOBILE_QUERY = '(max-width: 640px)'
