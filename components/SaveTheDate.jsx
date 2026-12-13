'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { saveTheDateConfig } from '../lib/saveTheDateConfig.mjs'

const PRELOAD_IMAGES = [
  '/assets/garland-top.webp',
  '/assets/garland-bottom.webp',
  '/assets/car.webp',
]

// 13 deterministic falling petals (red, orange, pink) with varied sizes, delays, and speeds
const PETALS = [
  { id: 1, color: '#D32F2F', left: '8%', size: 1.35, duration: 9.2, delay: 0.4, drift: '2.5vw', rot: '220deg' },
  { id: 2, color: '#FB8C00', left: '16%', size: 1.05, duration: 11.4, delay: 2.1, drift: '-2vw', rot: '-180deg' },
  { id: 3, color: '#EC407A', left: '24%', size: 1.5, duration: 8.6, delay: 4.3, drift: '3vw', rot: '260deg' },
  { id: 4, color: '#D32F2F', left: '33%', size: 1.15, duration: 10.8, delay: 1.2, drift: '-2.8vw', rot: '190deg' },
  { id: 5, color: '#FB8C00', left: '42%', size: 1.4, duration: 9.8, delay: 5.5, drift: '2.2vw', rot: '-240deg' },
  { id: 6, color: '#D81B60', left: '51%', size: 1.0, duration: 12.1, delay: 0.9, drift: '-1.8vw', rot: '210deg' },
  { id: 7, color: '#D32F2F', left: '59%', size: 1.45, duration: 9.0, delay: 3.4, drift: '2.6vw', rot: '-200deg' },
  { id: 8, color: '#FB8C00', left: '67%', size: 1.2, duration: 10.3, delay: 6.2, drift: '-2.5vw', rot: '245deg' },
  { id: 9, color: '#EC407A', left: '74%', size: 1.3, duration: 11.6, delay: 1.8, drift: '1.9vw', rot: '-220deg' },
  { id: 10, color: '#D32F2F', left: '81%', size: 1.1, duration: 8.9, delay: 4.9, drift: '-2.1vw', rot: '180deg' },
  { id: 11, color: '#FB8C00', left: '88%', size: 1.45, duration: 10.5, delay: 2.8, drift: '2.4vw', rot: '-255deg' },
  { id: 12, color: '#D81B60', left: '94%', size: 1.15, duration: 11.9, delay: 0.2, drift: '-2.3vw', rot: '230deg' },
  { id: 13, color: '#EC407A', left: '47%', size: 1.25, duration: 9.5, delay: 7.1, drift: '1.7vw', rot: '-195deg' },
]

const clamp01 = (v) => Math.max(0, Math.min(1, v))
const smoothstep = (x) => x * x * (3 - 2 * x)

function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new window.Image()
    img.onload = resolve
    img.onerror = resolve
    img.src = src
    if (img.complete) resolve()
  })
}

export default function SaveTheDate({ children, ...props }) {
  const config = { ...saveTheDateConfig, ...props }
  const trackRef = useRef(null)
  const heroRef = useRef(null)
  const introTimerRef = useRef(null)
  const smoothRef = useRef({ targetP3: 0, currentP3: 0, rafId: 0, lastTime: 0 })

  const [assetsReady, setAssetsReady] = useState(false)
  const [introUnlocked, setIntroUnlocked] = useState(false)
  const [replayCount, setReplayCount] = useState(0)

  const applyP3 = useCallback((p3Value, tValue) => {
    const hero = heroRef.current
    if (!hero) return
    hero.style.setProperty('--p3', p3Value.toFixed(4))
    hero.classList.toggle('std-home-visible', p3Value > 0.001)
    hero.classList.toggle('std-home-active', tValue > 2.95 && p3Value > 0.96)
  }, [])

  const syncScrollVars = useCallback(() => {
    const track = trackRef.current
    const hero = heroRef.current
    if (!track || !hero) return

    const trackHeight = track.offsetHeight
    const viewportHeight = hero.offsetHeight || window.innerHeight
    const denom = Math.max(1, trackHeight - viewportHeight)
    const t = Math.max(0, Math.min(3, (window.scrollY / denom) * 3))

    const p1 = smoothstep(clamp01(t))
    const p2 = smoothstep(clamp01(t - 1))
    const targetP3 = smoothstep(clamp01(t - 2))

    hero.style.setProperty('--p1', p1.toFixed(4))
    hero.style.setProperty('--p2', p2.toFixed(4))
    hero.classList.toggle('std-scrolled', t > 0.04)
    document.documentElement.classList.toggle(
      'std-past-hero',
      window.scrollY > trackHeight - viewportHeight * 0.25,
    )

    const s = smoothRef.current
    s.targetP3 = targetP3

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      s.currentP3 = targetP3
      applyP3(targetP3, t)
      return
    }

    if (!s.rafId) {
      s.lastTime = performance.now()
      const step = (now) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - s.lastTime) / 1000))
        s.lastTime = now
        const diff = s.targetP3 - s.currentP3
        if (Math.abs(diff) < 0.001) {
          s.currentP3 = s.targetP3
          s.rafId = 0
        } else {
          s.currentP3 += diff * (1 - Math.exp(-2.4 * dt))
          s.rafId = window.requestAnimationFrame(step)
        }
        const curT = Math.max(0, Math.min(3, (window.scrollY / denom) * 3))
        applyP3(s.currentP3, curT)
      }
      s.rafId = window.requestAnimationFrame(step)
    }
  }, [applyP3])

  const resetToTop = useCallback(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    const html = document.documentElement
    const prevSnap = html.style.scrollSnapType
    html.style.scrollSnapType = 'none'
    html.classList.remove('std-past-hero')
    window.scrollTo(0, 0)
    const s = smoothRef.current
    if (s.rafId) {
      window.cancelAnimationFrame(s.rafId)
      s.rafId = 0
    }
    s.targetP3 = 0
    s.currentP3 = 0
    if (heroRef.current) {
      heroRef.current.style.setProperty('--p1', '0')
      heroRef.current.style.setProperty('--p2', '0')
      heroRef.current.style.setProperty('--p3', '0')
      heroRef.current.classList.remove('std-scrolled', 'std-home-visible', 'std-home-active')
    }
    window.requestAnimationFrame(() => {
      html.style.scrollSnapType = prevSnap
    })
  }, [])

  const unlockIntro = useCallback((skipToFinal) => {
    window.clearTimeout(introTimerRef.current)
    document.documentElement.classList.remove('std-scroll-locked')
    if (skipToFinal && heroRef.current) {
      heroRef.current.classList.remove('std-play')
      heroRef.current.classList.add('std-intro-done')
    }
    setIntroUnlocked(true)
  }, [])

  // Force scroll position 0 before first paint, on load, and on bfcache pageshow
  useLayoutEffect(() => {
    resetToTop()
  }, [resetToTop])

  useEffect(() => {
    const onLoad = () => resetToTop()
    const onPageShow = (e) => {
      if (e.persisted) {
        resetToTop()
        setReplayCount((c) => c + 1)
      }
    }
    window.addEventListener('load', onLoad)
    window.addEventListener('pageshow', onPageShow)
    return () => {
      window.removeEventListener('load', onLoad)
      window.removeEventListener('pageshow', onPageShow)
    }
  }, [resetToTop])

  // Preload all three WebP images before starting the intro
  useEffect(() => {
    let active = true
    Promise.all(PRELOAD_IMAGES.map(preloadImage)).then(() => {
      if (active) setAssetsReady(true)
    })
    return () => {
      active = false
    }
  }, [])

  // Start or replay the intro once assets are ready
  useEffect(() => {
    if (!assetsReady || !heroRef.current) return

    resetToTop()
    const hero = heroRef.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) {
      hero.classList.remove('std-play')
      hero.classList.add('std-intro-done')
      document.documentElement.classList.remove('std-scroll-locked')
      setIntroUnlocked(true)
      syncScrollVars()
      return
    }

    setIntroUnlocked(false)
    document.documentElement.classList.add('std-scroll-locked')
    hero.classList.remove('std-intro-done', 'std-play')
    void hero.offsetWidth
    hero.classList.add('std-play')
    syncScrollVars()

    introTimerRef.current = window.setTimeout(() => {
      unlockIntro(false)
    }, 11500)

    const onSkipGesture = (e) => {
      if (!e.isTrusted) return
      if (e.type === 'keydown' && (e.metaKey || e.ctrlKey || e.altKey)) return
      unlockIntro(true)
    }

    const rafSkip = window.requestAnimationFrame(() => {
      window.addEventListener('wheel', onSkipGesture, { passive: true, once: true })
      window.addEventListener('touchstart', onSkipGesture, { passive: true, once: true })
      window.addEventListener('keydown', onSkipGesture, { once: true })
    })

    return () => {
      window.cancelAnimationFrame(rafSkip)
      window.clearTimeout(introTimerRef.current)
      window.removeEventListener('wheel', onSkipGesture)
      window.removeEventListener('touchstart', onSkipGesture)
      window.removeEventListener('keydown', onSkipGesture)
      document.documentElement.classList.remove('std-scroll-locked')
    }
  }, [assetsReady, replayCount, resetToTop, syncScrollVars, unlockIntro])

  // RequestAnimationFrame-throttled passive scroll listener
  useEffect(() => {
    let rafId = 0
    const onScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        syncScrollVars()
      })
    }

    syncScrollVars()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [syncScrollVars])

  function handleReplayIntro() {
    resetToTop()
    setReplayCount((c) => c + 1)
  }

  return (
    <div
      ref={trackRef}
      className="std-track"
      role="region"
      aria-label={config.saveTheDateTitle}
    >
      {/* Four 1px scroll-snap markers at 0, 100svh, 200svh, 300svh */}
      <div className="std-snap std-snap-0" aria-hidden="true" />
      <div className="std-snap std-snap-1" aria-hidden="true" />
      <div className="std-snap std-snap-2" aria-hidden="true" />
      <div className="std-snap std-snap-3" aria-hidden="true" />

      <div ref={heroRef} className="std-hero">
        {/* Falling petals */}
        <div className="std-petals" aria-hidden="true">
          {PETALS.map((p) => (
            <span
              key={p.id}
              className="std-petal"
              style={{
                '--petal-color': p.color,
                '--petal-left': p.left,
                '--petal-size': p.size,
                '--petal-duration': `${p.duration}s`,
                '--petal-delay': `${p.delay}s`,
                '--petal-drift': p.drift,
                '--petal-rot': p.rot,
              }}
            />
          ))}
        </div>

        {/* Real homepage hero section revealed behind the driving car on scroll step 3 */}
        <div className="std-home-layer">{children}</div>

        {/* Top garland: scroll wrapper outside intro inner */}
        <div className="std-garland-scroll std-garland-top-scroll" aria-hidden="true">
          <div className="std-garland std-garland-top">
            <picture>
              <source srcSet="/assets/garland-top.webp" type="image/webp" />
              <img
                src="/assets/garland-top.png"
                alt=""
                width={1500}
                height={289}
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </picture>
          </div>
        </div>

        {/* Bottom garland: scroll wrapper outside intro inner */}
        <div className="std-garland-scroll std-garland-bottom-scroll" aria-hidden="true">
          <div className="std-garland std-garland-bottom">
            <picture>
              <source srcSet="/assets/garland-bottom.webp" type="image/webp" />
              <img
                src="/assets/garland-bottom.png"
                alt=""
                width={1500}
                height={287}
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </picture>
          </div>
        </div>

        {/* Car: scroll wrapper outside intro inner */}
        <div className="std-car-scroll">
          <div className="std-car-wrap">
            <div className="std-car-shadow" aria-hidden="true" />
            <picture className="std-car-picture">
              <source srcSet="/assets/car.webp" type="image/webp" />
              <img
                className="std-car-img"
                src="/assets/car.png"
                alt={config.carAlt}
                width={1000}
                height={435}
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </picture>
          </div>
        </div>

        {/* Save The Date text block: scroll wrapper outside intro inner */}
        <div className="std-text-scroll">
          <div className="std-text-area">
            <p className="std-intro-title" aria-hidden="true">
              {config.saveTheDateTitle}
            </p>

            <div className="std-text-block">
              <p className="std-line std-line-1 std-heading">
                {config.saveTheDateTitle}
              </p>
              <p className="std-line std-line-2 std-days">
                {config.daysToGo}
              </p>
              <div className="std-line std-line-3 std-date-group">
                <p className="std-day">
                  {config.day}
                  <sup className="std-day-suffix">{config.daySuffix}</sup>
                </p>
                <p className="std-month-year">{config.monthYear}</p>
              </div>
              <p className="std-line std-line-4 std-festivities">
                {config.festivitiesLine}
              </p>
              <p className="std-line std-line-5 std-names">
                {config.coupleNames}
              </p>
            </div>
          </div>
        </div>

        {/* Scroll cue pill */}
        <div
          className={`std-scroll-cue${introUnlocked ? ' is-visible' : ''}`}
          aria-hidden={!introUnlocked}
        >
          <span>Scroll</span>
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path
              d="M8 2v11m-4-4 4 4 4-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Replay intro button in bottom-right corner */}
        <button
          type="button"
          className="std-replay"
          onClick={handleReplayIntro}
          aria-label="Replay intro animation"
        >
          Replay intro
        </button>
      </div>
    </div>
  )
}
