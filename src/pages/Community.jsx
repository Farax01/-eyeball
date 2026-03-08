import { Link } from 'react-router-dom'
import Ticker from '../components/Ticker'
import useReveal from '../components/useReveal'
import styles from './Community.module.css'

const MEMBERS = [
  { handle: '@iris_maximalist', msg: 'scanned my third eye. waiting for triple allocation.' },
  { handle: '@notabot_definitely', msg: 'the orb looked at me. i looked at the orb. we understood each other.' },
  { handle: '@eyesonchain', msg: 'told my entire family to stare into spheres. they think im unwell. the tokens dont lie.' },
  { handle: '@visionprotocol', msg: 'what if the orb is also getting scanned. what if WE are the orb.' },
  { handle: '@gainz_with_eyes', msg: 'sold my car. bought $eyeball. the orb provides.' },
  { handle: '@retinalpha', msg: 'my optometrist asked why my iris looks "fundamentally altered." none of his business.' },
]

const CHANNELS = [
  { name: 'Twitter / X',  handle: '@eyeballcoin',       desc: 'Main announcements. Orb sightings. Eye puns.' },
  { name: 'Telegram',     handle: 't.me/eyeballhq',      desc: 'The inner sanctum. 24/7 staring discourse.' },
  { name: 'Discord',      handle: 'discord.gg/iris',     desc: 'The Iris Chamber. Join at your own risk.' },
  { name: 'Whitepaper',   handle: 'eyeball.wtf/paper',   desc: '47 pages about eyeballs and blockchains.' },
]

export default function Community() {
  useReveal()
  return (
    <div className="page-enter">

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <p className="section-eyebrow">The Collective</p>
        <h1 className={`display-title ${styles.heroTitle}`}>
          JOIN<br />THE <span className={styles.accent}>CULT.</span>
        </h1>
        <p className={styles.heroSub}>
          12.8 million verified humans. All of them stared into a sphere willingly. All of them received tokens. This is the community. Welcome.
        </p>
      </section>

      <Ticker />

      {/* ── MANIFESTO ── */}
      <section className={`section ${styles.manifesto}`}>
        <div className={styles.manifestoInner}>
          <p className={`section-eyebrow reveal`}>Our Beliefs</p>
          <div className={styles.manifestoText}>
            {[
              'THE ORB DOES NOT LIE.',
              'ONE PERSON. ONE SCAN. ONE ALLOCATION.',
              'YOUR IRIS IS YOUR IDENTITY.',
              'BOTS DO NOT HAVE EYES.',
              'WE ARE ALL JUST HUMAN BEINGS',
              'STARING INTO SPHERES',
              'FOR INTERNET MONEY.',
              'AND THAT IS BEAUTIFUL.'
            ].map((line, i) => (
              <p
                key={i}
                className={`display-title ${styles.manifestoLine} reveal`}
                style={{
                  transitionDelay: `${i * 0.07}s`,
                  opacity: 1 - i * 0.08
                }}
              >
                {line}
              </p>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ── COMMUNITY VOICES ── */}
      <section className={`section ${styles.voices}`}>
        <p className={`section-eyebrow reveal`}>Community</p>
        <h2 className={`display-title ${styles.voicesTitle} reveal`}>BELIEVERS</h2>
        <div className={styles.voicesGrid}>
          {MEMBERS.map(({ handle, msg }, i) => (
            <div key={handle} className={`${styles.voiceCard} reveal`} style={{ transitionDelay: `${i * 0.08}s` }}>
              <p className={styles.voiceMsg}>"{msg}"</p>
              <span className={styles.voiceHandle}>{handle}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* ── CHANNELS ── */}
      <section className={`section ${styles.channels}`}>
        <p className={`section-eyebrow reveal`}>Find Us</p>
        <h2 className={`display-title ${styles.channelsTitle} reveal`}>CHANNELS</h2>
        <div className={styles.channelsList}>
          {CHANNELS.map(({ name, handle, desc }, i) => (
            <a href="#" key={name} className={`${styles.channelRow} reveal`} style={{ transitionDelay: `${i * 0.08}s` }}>
              <span className={`display-title ${styles.channelName}`}>{name}</span>
              <span className={styles.channelHandle}>{handle}</span>
              <span className={styles.channelDesc}>{desc}</span>
              <span className={styles.channelArrow}>→</span>
            </a>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className={styles.cta}>
        <div className={styles.ctaOrb}>
          <div className={styles.ctaOrbInner}>
            <div className={styles.ctaOrbCore} />
          </div>
        </div>
        <h2 className={`display-title ${styles.ctaTitle} reveal`}>
          THE ORB<br />IS WAITING.
        </h2>
        <div className={`${styles.ctaActions} reveal`}>
          <Link to="/how-it-works" className="btn btn-red"><span>Get Scanned →</span></Link>
          <Link to="/token" className="btn"><span>Buy $EYEBALL</span></Link>
        </div>
      </section>

    </div>
  )
}
