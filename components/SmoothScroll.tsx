'use client'
import { useEffect } from 'react'
import { ReactLenis, useLenis } from 'lenis/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

function ScrollSync() {
  const lenis = useLenis()
  useEffect(() => {
    if (!lenis) return
    gsap.registerPlugin(ScrollTrigger)
    ScrollTrigger.config({ ignoreMobileResize: true })
    const tick = (s: number) => lenis.raf(s * 1000)
    const resize = () => lenis.resize()
    const unsubscribe = lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(tick)
    ScrollTrigger.addEventListener('refresh', resize)
    resize()
    return () => {
      unsubscribe()
      gsap.ticker.remove(tick)
      ScrollTrigger.removeEventListener('refresh', resize)
    }
  }, [lenis])
  return null
}

export default function SmoothScroll() {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: false,
        lerp: 0.115,
        // Let native scrolling handle the opening snap points, touch and reduced motion.
        virtualScroll: ({ deltaY }) => {
          const root = document.documentElement
          return (
            root.classList.contains('std-past-hero') &&
            !root.classList.contains('std-scroll-locked') &&
            !matchMedia('(prefers-reduced-motion: reduce)').matches &&
            !document.querySelector('dialog[open]') &&
            window.scrollY + deltaY >
              (document.querySelector('.std-track')?.clientHeight ?? 0) + innerHeight * 0.2
          )
        },
      }}
    >
      <ScrollSync />
    </ReactLenis>
  )
}
