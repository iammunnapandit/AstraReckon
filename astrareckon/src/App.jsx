import { useEffect } from 'react'
import './App.css'
import ContactProvider from './components/ContactDialog'
import Header from './components/Header'
import useReveal from './hooks/useReveal'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import ProcessPage from './pages/ProcessPage'
import SolutionsPage from './pages/SolutionsPage'
import Footer from './sections/Footer'

// data-page value (see the HTML entries) → page
const PAGES = {
  home: HomePage,
  about: AboutPage,
  services: ServicesPage,
  process: ProcessPage,
  solutions: SolutionsPage,
}

// The page renders after the browser has tried to jump to the URL's #anchor, so jump once it exists
function useHashTarget() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id || id === 'contact') return
    const raf = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' }))
    return () => cancelAnimationFrame(raf)
  }, [])
}

export default function App({ page }) {
  useReveal()
  useHashTarget()
  const Page = PAGES[page] ?? HomePage

  return (
    <ContactProvider>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header page={page} />
      <main id="main">
        <Page />
      </main>
      <Footer />
    </ContactProvider>
  )
}
