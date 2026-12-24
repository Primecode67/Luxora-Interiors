import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../animations/gsap'

export default function SmoothScroll() {
  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lenis
    let removeScrollListener

    const updateScroll = (time) => {
      if (lenis) lenis.raf(time * 1000)
    }

    function syncScrollMode() {
      if (lenis) {
        gsap.ticker.remove(updateScroll)
        removeScrollListener()
        lenis.destroy()
        lenis = null
      }

      if (motionPreference.matches) return

      lenis = new Lenis({ duration: 1.1, smoothWheel: true })
      removeScrollListener = lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(updateScroll)
    }

    syncScrollMode()
    motionPreference.addEventListener('change', syncScrollMode)

    return () => {
      motionPreference.removeEventListener('change', syncScrollMode)
      if (lenis) {
        gsap.ticker.remove(updateScroll)
        removeScrollListener()
        lenis.destroy()
      }
    }
  }, [])

  return null
}
