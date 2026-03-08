import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import Ticker from '../components/Ticker'
import useReveal from '../components/useReveal'
import styles from './Home.module.css'

export default function Home() {
  useReveal()
  const orbRef = useRef(null)

  useEffect(() => {
    const handleMove = (e) => {
      if (!orbRef.current) return
      const rect = orbRef.current.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = (e.clientX - cx) / window.innerWidth
      const dy = (e.clientY - cy) / window.innerHeight
      orbRef.current.style.transform = `translate(${dx * 24}px, ${dy * 24}px)`
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  return (
    <div className="page-enter">

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroLeft}>
          <p className="section-eyebrow">Proof of Eyeball Protocol</p>
          <h1 className={`display-title ${styles.heroTitle}`}>
            WE<br />
            JUST<br />
            NEED<br />
            <span className={styles.accent}>YOUR</span><br />
            EYES.
          </h1>
          <p className={styles.heroSub}>
            $EYEBALL is the world's first biometric memecoin. Stare into the Orb.
            Receive tokens. Ask no questions.
          </p>
          <div className={styles.heroActions}>
            <Link to="/how-it-works" className="btn btn-fill"><span>How It Works</span></Link>
            <Link to="/token" className="btn"><span>Buy $EYEBALL</span></Link>
          </div>
          <div className={styles.heroBadge}>
            <span className={styles.badge}>✓ Totally Legit</span>
            <span className={styles.badge}>✓ Not A Cult</span>
            <span className={styles.badge}>✓ Your Data Is Safe (Probably)</span>
          </div>
        </div>

        <div className={styles.heroRight}>
          <div className={styles.orbWrap} ref={orbRef}>
            <div className={styles.orb}>
              <div className={styles.orbCore} />
              <div className={styles.orbScanLine} />
              {[...Array(8)].map((_, i) => (
                <div key={i} className={styles.orbRing} style={{
                  width: `${55 + i * 6}%`,
                  height: `${55 + i * 6}%`,
                  opacity: 1 - i * 0.1,
                  animationDelay: `${i * 0.18}s`
                }} />
              ))}
            </div>
            <p className={styles.orbLabel}>← stare here</p>
          </div>
        </div>
      </section>

      {/* ── TICKER ── */}
      <Ticker />

      {/* ── STATEMENT ── */}
      <section className={`section ${styles.statement}`}>
        <div className="divider" style={{ marginBottom: '4rem' }} />
        <p className={`display-title ${styles.statementText} reveal`}>
          IN AN AGE OF<br />
          ARTIFICIAL INTELLIGENCE,<br />
          <em className={styles.accent}>HOW DO YOU PROVE</em><br />
          YOU'RE HUMAN?
        </p>
        <p className={`${styles.statementAnswer} reveal`}>
          You let us scan your eyeball. Obviously.
        </p>
        <Link to="/orb" className={`btn reveal`}><span>Meet The Orb →</span></Link>
      </section>

      {/* ── CARDS ── */}
      <section className={`section ${styles.cards}`}>
        <div className={styles.cardsGrid}>
          {[
            { num: '01', title: 'The Orb', sub: 'A device. It scans eyes.', link: '/orb', cta: 'What Is It →' },
            { num: '02', title: 'How It Works', sub: 'You stare. We scan. You get coins.', link: '/how-it-works', cta: 'The Process →' },
            { num: '03', title: '$EYEBALL Token', sub: 'Currency backed by collective staring.', link: '/token', cta: 'Tokenomics →' },
            { num: '04', title: 'The Community', sub: 'Join 12.8 million fellow believers.', link: '/community', cta: 'Join The Cult →' },
          ].map(({ num, title, sub, link, cta }, i) => (
            <Link key={num} to={link} className={`${styles.card} reveal`} style={{ transitionDelay: `${i * 0.08}s` }}>
              <span className={styles.cardNum}>{num}</span>
              <h3 className={`display-title ${styles.cardTitle}`}>{title}</h3>
              <p className={styles.cardSub}>{sub}</p>
              <span className={styles.cardCta}>{cta}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── STATS ── */}
      <section className={styles.stats}>
        {[
          { val: '12.8M', label: 'Eyeballs Scanned' },
          { val: '160+',  label: 'Countries (They Said Yes)' },
          { val: '$0.00', label: 'Idea What We\'re Doing' },
          { val: '∞',     label: 'Belief In The Orb' },
        ].map(({ val, label }) => (
          <div key={label} className={`${styles.stat} reveal`}>
            <span className={`display-title ${styles.statVal}`}>{val}</span>
            <span className={styles.statLabel}>{label}</span>
          </div>
        ))}
      </section>

    </div>
  )
}
