import { NavLink, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import styles from './Nav.module.css'

const links = [
  { to: '/orb',          label: 'The Orb' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/token',        label: '$EYEBALL' },
  { to: '/community',    label: 'Community' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <NavLink to="/" className={styles.logo}>
        <span className={styles.logoOrb} />
        <span>$EYEBALL</span>
      </NavLink>

      <ul className={styles.links}>
        {links.map(({ to, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                `${styles.link} ${isActive ? styles.active : ''}`
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>

      <NavLink to="/token" className={`btn btn-fill ${styles.cta}`}>
        <span>Buy $EYEBALL</span>
      </NavLink>
    </nav>
  )
}
