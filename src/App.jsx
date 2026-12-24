import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import ScrollToTop from './components/ScrollToTop'
import SmoothScroll from './components/SmoothScroll'
import './styles/global.css'

function AnimatedRouter() {
  const location = useLocation()

  useEffect(() => {
    const titles = {
      '/': 'LUXORA Interiors | Interior Design & Renovation',
      '/about': 'About the Studio | LUXORA Interiors',
      '/services': 'Interior Design Services | LUXORA Interiors',
      '/projects': 'Selected Projects | LUXORA Interiors',
      '/contact': 'Contact the Studio | LUXORA Interiors',
    }
    document.title = titles[location.pathname] || 'LUXORA Interiors'
  }, [location.pathname])

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll />
      <AnimatedRouter />
    </BrowserRouter>
  )
}
