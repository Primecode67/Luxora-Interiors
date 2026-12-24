import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP } from './gsap'

export default function usePageAnimations(dependencies = []) {
  const pageRef = useRef(null)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = (event) => setPrefersReducedMotion(event.matches)

    motionPreference.addEventListener('change', updatePreference)
    return () => motionPreference.removeEventListener('change', updatePreference)
  }, [])

  useGSAP(() => {
    if (prefersReducedMotion || !pageRef.current) return

    const page = pageRef.current
    const intro = page.querySelector('.hero-content, .page-hero-content, .contact-hero-copy')

    if (intro) {
      gsap.from(intro.children, {
        y: 30,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
      })
    }

    const heroImage = page.querySelector('.hero-media img, .page-hero > img')
    if (heroImage) {
      gsap.fromTo(heroImage, { scale: 1.05 }, {
        scale: 1,
        duration: 10,
        ease: 'none',
      })
    }

    const revealElements = [
      ...gsap.utils.toArray('.reveal', page),
      ...gsap.utils.toArray('.section-heading', page)
        .filter((heading) => !heading.closest('.reveal')),
    ]

    revealElements.forEach((element) => {
      gsap.fromTo(element, { y: 32, autoAlpha: 0 }, {
        y: 0,
        autoAlpha: 1,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 88%',
          once: true,
        },
      })
    })

    gsap.utils.toArray('.image-reveal img', page).forEach((image) => {
      gsap.fromTo(image, { scale: 1.06 }, {
        scale: 1,
        duration: 1.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: image,
          start: 'top 90%',
          once: true,
        },
      })
    })

    ScrollTrigger.refresh()
  }, {
    scope: pageRef,
    dependencies: [prefersReducedMotion, ...dependencies],
    revertOnUpdate: true,
  })

  return pageRef
}
