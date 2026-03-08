import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <p className={styles.name}>$EYEBALL</p>
          <p className={styles.tagline}>We just need your eyes.</p>
        </div>
        <nav className={styles.nav}>
          <div className={styles.col}>
            <p className={styles.colHead}>Protocol</p>
            <Link to="/orb">The Orb</Link>
            <Link to="/how-it-works">How It Works</Link>
            <Link to="/token">$EYEBALL Token</Link>
          </div>
          <div className={styles.col}>
            <p className={styles.colHead}>Community</p>
            <Link to="/community">Join the Cult</Link>
            <a href="#">Twitter / X</a>
            <a href="#">Telegram</a>
            <a href="#">Discord</a>
          </div>
          <div className={styles.col}>
            <p className={styles.colHead}>Legal(ish)</p>
            <a href="#">Not Financial Advice</a>
            <a href="#">Privacy (lol)</a>
            <a href="#">Whitepaper</a>
          </div>
        </nav>
      </div>
      <div className={styles.bottom}>
        <span>© 2025 $EYEBALL Foundation. Your iris is on the blockchain now.</span>
        <span>CA: 0x1r1s...4lyf</span>
      </div>
    </footer>
  )
}
