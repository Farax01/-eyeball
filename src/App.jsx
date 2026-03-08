import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import TheOrb from './pages/TheOrb'
import HowItWorks from './pages/HowItWorks'
import Token from './pages/Token'
import Community from './pages/Community'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Nav />
      <main>
        <Routes>
          <Route path="/"              element={<Home />} />
          <Route path="/orb"           element={<TheOrb />} />
          <Route path="/how-it-works"  element={<HowItWorks />} />
          <Route path="/token"         element={<Token />} />
          <Route path="/community"     element={<Community />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
