'use client'
import { useRef, useState } from 'react'
import { preload } from 'react-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import css from './sticky-cards.module.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)
type Card = { id: string; image: string | null; alt: string; caption: string; focus: number }
type Props = { cards: Card[]; heading: string; closeLabel: string }
const num = (n: number) => String(n).padStart(2, '0')

// Adapted from Skiper UI Skiper17 / StickyCard002 by @gurvinder-singh02 (https://gxuri.me).
export default function StickyCard002({ cards, heading, closeLabel }: Props) {
  const root = useRef<HTMLElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [active, setActive] = useState(0)
  const [viewer, setViewer] = useState<number | null>(null)
  const touch = useRef(0)
  const total = cards.length
  cards.slice(0, 2).forEach(({ image }) => {
    if (image) preload(image, { as: 'image' })
  })
  useGSAP(
    () => {
      const section = root.current
      if (!section || total < 2) return
      ScrollTrigger.config({ ignoreMobileResize: true })
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const figures = Array.from(section.querySelectorAll<HTMLElement>('figure'))
        section.classList.add(css.stacked)
        let current = -1
        function select(i: number) {
          if (i === current) return
          current = i
          setActive(i)
          figures.forEach((el, j) => {
            el.inert = i !== j
          })
        }
        select(0)
        gsap.set(figures, { yPercent: (i) => (i === 0 ? 0 : 100), scale: 1, rotation: 0 })
        const scrollTimeline = gsap.timeline({
          defaults: { duration: 1, ease: 'none' },
          onUpdate() {
            select(Math.round(this.progress() * (total - 1)))
          },
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => '+=' + window.innerHeight * (total - 1),
            pin: true,
            pinSpacing: true,
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        })
        for (let i = 0; i < total - 1; i++) {
          scrollTimeline.to(figures[i], { scale: 0.7, rotation: 3 }, i)
          scrollTimeline.to(figures[i + 1], { yPercent: 0 }, i)
        }
        // Recalculate the pin after fonts and any expanded event details shift the section.
        let raf = 0
        const observer = new ResizeObserver(() => {
          cancelAnimationFrame(raf)
          raf = requestAnimationFrame(() => scrollTimeline.scrollTrigger?.refresh())
        })
        // The countdown and hero can grow after hydration, shifting the pin start.
        const main = section.closest('main')
        if (main) {
          for (const sibling of Array.from(main.children)) {
            if (sibling.contains(section)) break
            observer.observe(sibling)
          }
        }
        return () => {
          observer.disconnect()
          cancelAnimationFrame(raf)
          scrollTimeline.scrollTrigger?.kill()
          scrollTimeline.kill()
          section.classList.remove(css.stacked)
          figures.forEach((el) => {
            el.inert = false
          })
        }
      })
      return () => mm.revert()
    },
    { scope: root, dependencies: [total], revertOnUpdate: true },
  )

  function move(dir: number) {
    if (viewer === null) return
    for (let n = 1; n <= total; n++) {
      const index = (viewer + dir * n + total) % total
      if (cards[index].image) {
        setViewer(index)
        return
      }
    }
  }
  const selected = viewer === null ? null : cards[viewer]
  return (
    <>
      <section ref={root} id="gallery" className={css.gallery} aria-label={heading}>
        <header>
          <h2>{heading}</h2>
        </header>
        <div className={css.stage}>
          <div className={css.viewport}>
            {cards.map(({ image, id, alt, caption, focus }, i) => (
              <figure key={id}>
                <div className={css.frame}>
                  {image && (
                    <button
                      type="button"
                      aria-label={'Open ' + caption}
                      onClick={() => {
                        setViewer(i)
                        dialog.current?.showModal()
                      }}
                    >
                      <img
                        src={image}
                        style={{ objectPosition: '50% ' + focus + '%' }}
                        loading={i < 2 ? 'eager' : 'lazy'}
                        width={1122}
                        height={1402}
                        alt={alt || caption}
                      />
                    </button>
                  )}
                </div>
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className={css.status} aria-live="polite" aria-atomic="true">
          <div>{cards[active].caption}</div>
          <div className={css.progress}>
            <span>
              {num(active + 1)} / {num(total)}
            </span>
          </div>
        </div>
      </section>
      <dialog
        ref={dialog}
        data-lenis-prevent=""
        aria-label={selected?.caption}
        onClose={() => setViewer(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') move(-1)
          if (e.key === 'ArrowRight') move(1)
        }}
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const d = touch.current - e.changedTouches[0].clientX
          if (Math.abs(d) > 50) move(Math.sign(d))
        }}
      >
        <button onClick={() => dialog.current?.close()}>{closeLabel} ×</button>
        {selected?.image && <img src={selected.image} alt={selected.alt || selected.caption} />}
        <div>
          <button aria-label="Previous picture" onClick={() => move(-1)}>
            ←
          </button>
          {selected?.caption}
          <button aria-label="Next picture" onClick={() => move(1)}>
            →
          </button>
        </div>
      </dialog>
    </>
  )
}
