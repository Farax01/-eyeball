import { Link } from 'react-router-dom'
import Ticker from '../components/Ticker'
import useReveal from '../components/useReveal'
import styles from './HowItWorks.module.css'

const STEPS = [
  {
    num: '01',
    title: 'Find The Orb',
    subtitle: 'Use your eyes (while you still can)',
    body: 'Locate a World Orb near you. There are over 7,500 deployed across 160 countries. You can find one by opening the app, or simply following the unsettling feeling that a sphere is watching you.',
    tag: 'Location'
  },
  {
    num: '02',
    title: 'Stare Into It',
    subtitle: 'Maintain eye contact. Do not blink.',
    body: 'Stand in front of the Orb. The Orb will scan your iris. This takes under 30 seconds. The Orb will not judge you. The Orb simply witnesses. You may feel a connection. This is normal.',
    tag: 'Biometrics'
  },
  {
    num: '03',
    title: 'Receive Tokens',
    subtitle: 'The Orb provides.',
    body: 'Once your humanity is confirmed, your $EYEBALL allocation is released to your wallet. You are now one of us. Please do not tell people about the Orb. Actually, tell everyone about the Orb!',
    tag: 'Compensation'
  },
]

const FAQ = [
  { q: 'Does it hurt?', a: 'The scan is non-invasive. The existential dread is optional.' },
  { q: 'What happens to my iris data?', a: 'It is converted into a zero-knowledge proof and the original data is deleted. The Orb does not want your eyes. It just needs to look at them.' },
  { q: 'Can I scan twice?', a: 'No. One scan. One person. One allocation. The Orb remembers.' },
  { q: 'What if I refuse?', a: 'Then you remain unverified. The Orb holds no grudges. Probably.' },
  { q: 'Is this a cult?', a: 'We prefer "protocol." But the merchandise is very good.' },
]

export default function HowItWorks() {
  useReveal()
  return (
    <div className="page-enter">

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <p className="section-eyebrow">The Process</p>
        <h1 className={`display-title ${styles.heroTitle}`}>
          THREE STEPS.<br />
          ONE <span className={styles.accent}>ORB.</span><br />
          INFINITE TOKENS.
        </h1>
        <p className={styles.heroSub}>
          Getting your $EYEBALL is simple. Find a sphere. Look at it. Profit. We've optimized the process for minimal friction and maximum staring.
        </p>
      </section>

      <Ticker />

      {/* ── STEPS ── */}
      <section className={`section ${styles.steps}`}>
        {STEPS.map(({ num, title, subtitle, body, tag }, i) => (
          <div
            key={num}
            className={`${styles.step} reveal`}
            style={{ transitionDelay: `${i * 0.1}s` }}
          >
            <div className={styles.stepLeft}>
              <span className={styles.stepNum}>{num}</span>
              <span className={styles.stepTag}>{tag}</span>
            </div>
            <div className={styles.stepContent}>
              <h2 className={`display-title ${styles.stepTitle}`}>{title}</h2>
              <p className={styles.stepSub}>{subtitle}</p>
              <p className={styles.stepBody}>{body}</p>
            </div>
            <div className={styles.stepOrb}>
              <div className={styles.miniOrb}>
                <div className={styles.miniCore} />
                {[...Array(4)].map((_, j) => (
                  <div key={j} className={styles.miniRing} style={{
                    width: `${45 + j * 14}%`,
                    height: `${45 + j * 14}%`,
                    animationDelay: `${j * 0.2}s`
                  }} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      <div className="divider" />

      {/* ── FAQ ── */}
      <section className={`section ${styles.faq}`}>
        <p className={`section-eyebrow reveal`}>Questions</p>
        <h2 className={`display-title ${styles.faqTitle} reveal`}>FREQUENTLY<br />ASKED</h2>
        <div className={styles.faqList}>
          {FAQ.map(({ q, a }, i) => (
            <div key={q} className={`${styles.faqItem} reveal`} style={{ transitionDelay: `${i * 0.08}s` }}>
              <p className={styles.faqQ}>{q}</p>
              <p className={styles.faqA}>{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className={styles.cta}>
        <h2 className={`display-title ${styles.ctaTitle} reveal`}>READY TO<br />STARE?</h2>
        <div className={`${styles.ctaActions} reveal`}>
          <Link to="/orb" className="btn btn-fill"><span>Find an Orb →</span></Link>
          <Link to="/token" className="btn"><span>View $EYEBALL Token</span></Link>
        </div>
      </section>

    </div>
  )
}
