import { Link } from 'react-router-dom'
import Ticker from '../components/Ticker'
import useReveal from '../components/useReveal'
import styles from './Token.module.css'

const TOKENOMICS = [
  { label: 'Total Supply',     val: '10,000,000,000',   note: 'Ten billion. Yes.' },
  { label: 'Eyeball Holders',  val: '12,800,000',        note: 'Verified humans' },
  { label: 'Community Pool',   val: '75%',               note: 'For the people' },
  { label: 'Team Allocation',  val: '10%',               note: '3yr vesting (trust)' },
  { label: 'Liquidity',        val: '10%',               note: 'Locked forever' },
  { label: 'Marketing',        val: '5%',                note: 'Orb maintenance' },
]

const WHY = [
  { title: 'It\'s Backed By Eyeballs', body: 'Every token is issued to a verified human. Not a bot. Not a VC. A real person with real eyes who stared into a real orb.' },
  { title: 'Fixed Supply', body: 'Hard capped at 10 billion. No more can ever be made. Unlike eyes, which you were also born with and cannot make more of.' },
  { title: 'You Already Paid For It', body: 'You paid with the most intimate thing you own — a biometric scan of your iris. The least we can do is give you tokens.' },
]

export default function Token() {
  useReveal()
  return (
    <div className="page-enter">

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroLeft}>
          <p className="section-eyebrow">The Currency</p>
          <h1 className={`display-title ${styles.heroTitle}`}>
            $EYE<br /><span className={styles.accent}>BALL</span>
          </h1>
          <p className={styles.heroCa}>
            <span className={styles.caLabel}>CA</span>
            0x1r1s4ly...f0rever
          </p>
          <p className={styles.heroSub}>
            The world's only currency backed by collective human staring. Each token represents a verified gaze. A proof that someone, somewhere, looked directly into the sphere.
          </p>
          <div className={styles.heroActions}>
            <a href="#" className="btn btn-fill"><span>Buy on Raydium</span></a>
            <a href="#" className="btn"><span>View Chart</span></a>
          </div>
        </div>

        <div className={styles.heroRight}>
          <div className={styles.coin}>
            <div className={styles.coinFace}>
              <span className={styles.coinSymbol}>👁</span>
              <span className={styles.coinTicker}>$EYEBALL</span>
            </div>
          </div>
          <div className={styles.priceCard}>
            <div className={styles.priceRow}>
              <span className={styles.priceLabel}>PRICE</span>
              <span className={styles.priceVal}>$0.0000084</span>
            </div>
            <div className={styles.priceRow}>
              <span className={styles.priceLabel}>24H</span>
              <span className={styles.priceChange}>+420.69%</span>
            </div>
            <div className={styles.priceRow}>
              <span className={styles.priceLabel}>MCAP</span>
              <span className={styles.priceVal}>$84,000,000</span>
            </div>
          </div>
        </div>
      </section>

      <Ticker />

      {/* ── WHY ── */}
      <section className={`section ${styles.why}`}>
        <p className={`section-eyebrow reveal`}>Investment Thesis</p>
        <h2 className={`display-title ${styles.whyTitle} reveal`}>WHY<br />$EYEBALL</h2>
        <div className={styles.whyGrid}>
          {WHY.map(({ title, body }, i) => (
            <div key={title} className={`${styles.whyCard} reveal`} style={{ transitionDelay: `${i * 0.1}s` }}>
              <h3 className={`display-title ${styles.whyCardTitle}`}>{title}</h3>
              <p className={styles.whyCardBody}>{body}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* ── TOKENOMICS ── */}
      <section className={`section ${styles.tokenomics}`}>
        <p className={`section-eyebrow reveal`}>Distribution</p>
        <h2 className={`display-title ${styles.tokenTitle} reveal`}>TOKEN<br />OMICS</h2>
        <div className={styles.tokenGrid}>
          {TOKENOMICS.map(({ label, val, note }, i) => (
            <div key={label} className={`${styles.tokenRow} reveal`} style={{ transitionDelay: `${i * 0.07}s` }}>
              <span className={styles.tokenLabel}>{label}</span>
              <span className={styles.tokenVal}>{val}</span>
              <span className={styles.tokenNote}>{note}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* ── DISCLAIMER ── */}
      <section className={`section ${styles.disclaimer}`}>
        <div className={`${styles.disclaimerInner} reveal`}>
          <p className={styles.disclaimerTitle}>⚠ IMPORTANT LEGAL DISCLAIMER</p>
          <p className={styles.disclaimerBody}>
            $EYEBALL is a memecoin. It has no intrinsic value. It is not an investment. It is not financial advice. The "price" displayed above may not reflect reality. Your iris data was already on the blockchain before you read this. Past performance of staring contests is not indicative of future returns. Please do not sell your house to buy $EYEBALL. Do not tell your parents about $EYEBALL. We are not responsible for anything.
          </p>
        </div>
      </section>

    </div>
  )
}
