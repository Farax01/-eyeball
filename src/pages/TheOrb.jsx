import { Link } from 'react-router-dom'
import Ticker from '../components/Ticker'
import useReveal from '../components/useReveal'
import styles from './TheOrb.module.css'

const SPECS = [
  { key: 'Scan Duration',       val: '< 30 seconds' },
  { key: 'Method',              val: 'Iris Biometrics' },
  { key: 'Data Retained',       val: 'None (Trust Us)' },
  { key: 'Accuracy',            val: '99.99%' },
  { key: 'Shape',               val: 'Sphere. Obviously.' },
  { key: 'Vibe',                val: 'Unsettling But Cool' },
  { key: 'Eye Contact Required',val: 'Yes' },
  { key: 'Soul Scan',           val: 'Complimentary' },
]

export default function TheOrb() {
  useReveal()
  return (
    <div className="page-enter">

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className="section-eyebrow">Hardware</p>
          <h1 className={`display-title ${styles.heroTitle}`}>
            THE<br /><span className={styles.accent}>ORB</span>
          </h1>
          <p className={styles.heroSub}>
            A precision-engineered sphere that stares back. The Orb is the physical gateway to the $EYEBALL protocol and the most politely invasive device ever created.
          </p>
          <Link to="/how-it-works" className="btn"><span>See How It Works →</span></Link>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.orbBig}>
            <div className={styles.orbGlow} />
            <div className={styles.orbCore} />
            <div className={styles.scanLine} />
            {[...Array(10)].map((_, i) => (
              <div key={i} className={styles.ring} style={{
                width: `${40 + i * 6}%`,
                height: `${40 + i * 6}%`,
                animationDelay: `${i * 0.15}s`,
                opacity: 1 - i * 0.08
              }} />
            ))}
          </div>
          <div className={styles.scanTag}>
            <span className={styles.scanTagDot} />
            SCANNING...
          </div>
        </div>
      </section>

      <Ticker />

      {/* ── WHAT IS IT ── */}
      <section className={`section ${styles.what}`}>
        <div className={styles.whatGrid}>
          <div className="reveal">
            <p className="section-eyebrow">What Is The Orb</p>
            <h2 className={`display-title ${styles.whatTitle}`}>
              IT SCANS<br />EYEBALLS.<br />THAT'S IT.
            </h2>
          </div>
          <div className={styles.whatBody}>
            <p className="reveal">The Orb is a spherical imaging device that captures the unique patterns of your iris to create an irrefutable proof that you are, in fact, a human person with eyes.</p>
            <p className="reveal">No photos stored. No identity retained. Just a cryptographic fingerprint of your stare, forever on the blockchain.</p>
            <p className="reveal">Is it weird to let a sphere scan your eyeballs? Yes. Do you get tokens? Also yes.</p>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ── SPECS ── */}
      <section className={`section ${styles.specs}`}>
        <p className={`section-eyebrow reveal`}>Technical Specifications</p>
        <h2 className={`display-title ${styles.specsTitle} reveal`}>ORB SPECS</h2>
        <div className={styles.specsGrid}>
          {SPECS.map(({ key, val }, i) => (
            <div key={key} className={`${styles.specRow} reveal`} style={{ transitionDelay: `${i * 0.06}s` }}>
              <span className={styles.specKey}>{key}</span>
              <span className={styles.specVal}>{val}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* ── FIND AN ORB ── */}
      <section className={`section ${styles.find}`}>
        <div className={styles.findInner}>
          <div className="reveal">
            <p className="section-eyebrow">Availability</p>
            <h2 className={`display-title ${styles.findTitle}`}>FIND AN ORB<br />NEAR YOU</h2>
            <p className={styles.findSub}>Orbs are deployed in 160+ countries. Find your nearest Orb, walk up to it, and stare into it. The rest takes care of itself.</p>
            <div className={styles.findActions}>
              <Link to="/how-it-works" className="btn btn-fill"><span>Start The Process</span></Link>
            </div>
          </div>
          <div className={`${styles.findMap} reveal`}>
            <div className={styles.mapDot} style={{ top: '30%', left: '22%' }} />
            <div className={styles.mapDot} style={{ top: '25%', left: '48%' }} />
            <div className={styles.mapDot} style={{ top: '40%', left: '55%' }} />
            <div className={styles.mapDot} style={{ top: '35%', left: '72%' }} />
            <div className={styles.mapDot} style={{ top: '55%', left: '30%' }} />
            <div className={styles.mapDot} style={{ top: '60%', left: '60%' }} />
            <div className={styles.mapDot} style={{ top: '50%', left: '15%' }} />
            <p className={styles.mapLabel}>You Are In The Orb Zone™</p>
          </div>
        </div>
      </section>

    </div>
  )
}
