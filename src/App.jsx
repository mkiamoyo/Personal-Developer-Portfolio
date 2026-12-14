import {
  useState,
  useEffect,
  useCallback,
  useContext,
  useMemo,
  lazy,
  Suspense
} from 'react'

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation
} from 'react-router-dom'

import { ThemeContext } from './context/ThemeContext'

import Intro from './components/Intro'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LegacyBadge from './components/LegacyBadge'

import './App.css'
import './Theme.css'

// LAZY-LOADED PAGES
const Home = lazy(() => import('./pages/Home'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const SkillsPage = lazy(() => import('./pages/SkillsPage.jsx'))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const GalleryPage = lazy(() => import('./pages/GalleryPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))

const PAGE_TITLES = {
  '/': 'Home',
  '/about': 'About',
  '/skills': 'Skills',
  '/projects': 'Projects',
  '/gallery': 'Gallery',
  '/contact': 'Contact & Guestbook'
}

const LoadingScreen = () => (
  <div className="section-label" role="status">
    Loading content...
  </div>
)

const AppContent = () => {
  const [showIntro, setShowIntro] = useState(true)
  const [showPortfolio, setShowPortfolio] = useState(false)

  const { darkMode } = useContext(ThemeContext)
  const { pathname } = useLocation()

  // Dynamic document title
  useEffect(() => {
    const page = showIntro ? 'Welcome' : PAGE_TITLES[pathname] ?? 'Home'
    document.title = `${page} | Mari Krisha Iana Amoyo`
  }, [pathname, showIntro])

  // Always start at the top when the page changes
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  const enterPortfolio = useCallback(() => {
    setShowIntro(false)
    setShowPortfolio(true)
  }, [])

  const replayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setShowIntro(true)
    setShowPortfolio(false)
  }, [])

  // CSS-in-JS: theme-dependent custom properties consumed by aurora.scss
  const themeStyle = useMemo(
    () => ({
      '--aurora-opacity': darkMode ? 0.2 : 0.08,
      '--glow-color': darkMode
        ? 'rgba(72, 214, 176, 0.28)'
        : 'rgba(0, 51, 102, 0.14)'
    }),
    [darkMode]
  )

  return (
    <>
      {showIntro && <Intro onEnter={enterPortfolio} />}

      <div
        style={themeStyle}
        className={`portfolio ${darkMode ? 'dark-mode' : 'light-mode'} ${
          showPortfolio ? 'portfolio-visible' : 'portfolio-hidden'
        }`}
      >
        <div className="aurora aurora-one"></div>
        <div className="aurora aurora-two"></div>
        <div className="aurora aurora-three"></div>
        <div className="stars"></div>

        <a href="#main-content" className="skip-link">Skip to content</a>

        <LegacyBadge />
        <Navbar onReplayIntro={replayIntro} />

        <main id="main-content">
          <Suspense fallback={<LoadingScreen />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/skills" element={<SkillsPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
      </div>
    </>
  )
}

const App = () => (
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <AppContent />
  </BrowserRouter>
)

export default App