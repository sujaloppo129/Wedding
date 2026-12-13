'use client'
import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ceremony, hospitality, validPhone, locales } from '../lib/wedding.mjs'
import { maps, time } from '../lib/calendar.mjs'
import styles from './TravelStay.module.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const travel = {
  hotel: 'The Royal Aangan Residency',
  airport: 'Sardar Vallabhbhai Patel International Airport',
  station: 'Ahmedabad Junction',
  desk: 'Dhruv Shah',
  dates: [
    ['Check-in|આગમન|आगमन', 11, '1200'],
    ['Check-out|પ્રસ્થાન|प्रस्थान', 16, '1100'],
  ],
  shuttle:
    'Complimentary shuttle service between accommodation and wedding venues.|રહેઠાણ અને લગ્નનાં સ્થળો વચ્ચે નિઃશુલ્ક શટલ સેવા.|आवास और विवाह स्थलों के बीच निःशुल्क शटल सेवा।',
}

function Artwork({ name, alt = '', className }) {
  const base = '/assets/travel/' + name
  const strip = name === 'toran-strip'
  return (
    <picture className={className}>
      <source type="image/webp" srcSet={base + '.webp'} />
      <img
        loading="lazy"
        width={strip ? 300 : 640}
        height={{ airplane: 617, train: 131, bus: 212, 'toran-strip': 1578 }[name]}
        src={base + '.png'}
        alt={alt}
      />
    </picture>
  )
}
function Building({ palace }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width="44"
      height="44"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 41h40M20 41V30q4-6 8 0v11" />
      {palace ? (
        <path d="M6 41V21h8v20m20 0V21h8v20M5 21l5-9 5 9m18 0 5-9 5 9M14 21h20M16 21Q11 14 24 6Q37 14 32 21M24 6V2M10 28v4m28-4v4" />
      ) : (
        <path d="M11 41V7h26v34M8 7h32M17 13v3m7-3v3m7-3v3m-14 5v3m7-3v3m7-3v3M6 41V23h5m26 0h5v18" />
      )}
    </svg>
  )
}

function useRoute(root) {
  useGSAP(
    () => {
      const section = root.current
      const route = section.querySelector('ol')
      const stops = Array.from(route.children)
      const mm = gsap.matchMedia()
      mm.add(
        {
          wide: '(min-width: 900px)',
          mobile: '(max-width: 899px)',
          reduce: '(prefers-reduced-motion: reduce)',
        },
        ({ conditions }) => {
          if (conditions.reduce) return
          const move = conditions.wide ? 'xPercent' : 'yPercent'
          const scale = conditions.wide ? 'scaleX' : 'scaleY'
          const enter = gsap.timeline({
            scrollTrigger: { trigger: section, start: 'top 92%', once: true },
          })
          enter
            .from(
              section.querySelectorAll('[data-edge]'),
              { x: (i) => (i ? 40 : -40), opacity: 0, duration: 0.85 },
              0,
            )
            .from(
              section.querySelectorAll('header > *'),
              { y: 22, opacity: 0, stagger: 0.1, duration: 0.6 },
              0,
            )
          const line = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: route,
              start: 'top 93%',
              end: conditions.wide ? 'bottom 39%' : 'bottom 48%',
              scrub: 0.65,
              invalidateOnRefresh: true,
            },
          })
          const road = section.querySelector('[data-road]')
          const axis = conditions.wide ? 'x' : 'y'
          const step = () => (conditions.wide ? road.offsetWidth : road.offsetHeight) / 3
          const leg = 2.4
          const ease = 'sine.inOut'
          // The same timeline plays backwards on scroll-up, including each handoff.
          gsap.set(road, { [scale]: 0 })
          stops.forEach((el, i) => {
            const at = i * leg
            const symbol = el.querySelector('[data-symbol]')
            line
              .from(
                symbol,
                {
                  scale: 0.8,
                  opacity: 0,
                  duration: 0.32,
                },
                i === 3 ? at - 0.72 : at,
              )
              .from(
                el.querySelectorAll('[data-label]'),
                { opacity: 0, y: 7, duration: 0.3 },
                i === 3 ? at - 0.45 : at + 0.12,
              )
            if (i < 3) {
              line.to(road, { [scale]: (i + 1) / 3, duration: leg - 0.3, ease }, at + 0.3)
            }
            if (i < 2) {
              line.to(
                symbol,
                {
                  [axis]: () => {
                    if (i === 0 || conditions.wide) return step()
                    // Keep the train nose clear of the mobile residency badge.
                    return (
                      step() -
                      symbol.querySelector('picture').offsetWidth / 2 -
                      stops[2].querySelector('[data-symbol] span').offsetHeight / 2 -
                      6
                    )
                  },
                  duration: leg - 0.4,
                  ease,
                },
                at + 0.3,
              )
              line.to(symbol, { opacity: 0, duration: 0.26 }, at + leg - 0.16)
            }
          })
          const bus = section.querySelector('[data-shuttle]')
          line.fromTo(
            bus,
            { [move]: conditions.wide ? -100 : -26 },
            { [move]: 0, duration: leg - 0.3, ease },
            leg * 2 + 0.3,
          )
          line.from(bus, { opacity: 0, duration: 0.25 }, leg * 2)
          const cards = section.querySelector('[data-cards]')
          const reveal = gsap.from(cards.children, {
            y: 32,
            opacity: 0,
            stagger: 0.15,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: { trigger: cards, start: 'top 84%', once: true },
          })
          // The gallery pin and countdown can change the route's position after load.
          const observer = new ResizeObserver(() => {
            for (const animation of [enter, line, reveal]) {
              animation.scrollTrigger?.refresh()
            }
          })
          observer.observe(section.closest('main'))
          return () => observer.disconnect()
        },
      )
      return () => mm.revert()
    },
    { scope: root },
  )
}

export default function TravelStay({ heading, t, lang }) {
  const root = useRef(null)
  useRoute(root)
  const stops = [
    ['Fly in|વિમાનથી|हवाई मार्ग', travel.airport, 'airplane'],
    ['By train|ટ્રેનથી|रेल मार्ग', travel.station, 'train'],
    ['Stay|રોકાણ|आवास', travel.hotel],
    ['Ceremony|લગ્નવિધિ|विवाह', ceremony[4]],
  ]
  const format = (day, withDay = false) =>
    new Intl.DateTimeFormat(locales[lang], {
      day: withDay ? 'numeric' : undefined,
      month: withDay ? 'short' : 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(Date.UTC(2027, 1, day)))
  return (
    <section id="stay" className={styles.stay} ref={root} aria-labelledby="travel-title">
      <div data-edge="" className={styles.left}>
        <Artwork name="toran-strip" />
      </div>
      <div data-edge="" className={styles.right}>
        <Artwork name="toran-strip" />
      </div>
      <div className={styles.content}>
        <header>
          <div className={styles.tag}>{t('How to reach us|અહીં કેવી રીતે પહોંચવું|यहाँ कैसे पहुँचें')}</div>
          <h2 id="travel-title">{heading}</h2>
          <p>
            {t(
              'Join us in Ahmedabad for the wedding celebrations.|લગ્નની ઉજવણી માટે અમદાવાદમાં આપનું સ્વાગત છે.|शादी के उत्सव में अहमदाबाद में हमारे साथ जुड़ें।',
            )}
          </p>
        </header>
        <div className={styles.route}>
          <div data-road="" className={styles.road} />
          <ol>
            {stops.map(([tag, name, vehicle], i) => (
              <li key={tag}>
                <span data-label="" className={styles.tag}>
                  {t(tag)}
                </span>
                <div data-symbol="" className={styles.symbol}>
                  {vehicle ? (
                    <Artwork
                      name={vehicle}
                      alt={i === 0 ? 'Flower-painted airplane' : 'Garlanded wedding train'}
                    />
                  ) : (
                    <span className={styles.badge}>
                      <Building palace={i === 3} />
                    </span>
                  )}
                </div>
                <span data-label="" className={styles.name}>
                  {name}
                </span>
              </li>
            ))}
          </ol>
          <div data-shuttle="" className={styles.shuttle}>
            <Artwork name="bus" alt="Decorated wedding shuttle bus" />
            <span>{t('Free shuttle|નિઃશુલ્ક શટલ|मुफ़्त शटल')}</span>
          </div>
        </div>
        <div data-cards="" className={styles.cards}>
          <div>
            <article className={styles.ticket}>
              <div className={styles.tag}>{t('Accommodation|રહેઠાણ|आवास')}</div>
              <h3>{travel.hotel}</h3>
              <div className={styles.divider} />
              <div className={styles.dates}>
                {travel.dates.map(([label, day, hour]) => (
                  <div key={day}>
                    <div className={styles.tag}>{t(label)}</div>
                    <b>{day}</b>
                    <span>{format(day)}</span>
                    <strong>{time(hour)}</strong>
                  </div>
                ))}
              </div>
              <p>{t(travel.shuttle)}</p>
            </article>
          </div>
          <div>
            <article className={styles.ceremony}>
              <div className={styles.tag}>{t(ceremony[3])}</div>
              <h3>{ceremony[4]}</h3>
              <div className={styles.when}>{format(ceremony[0], true)}</div>
              <address>{ceremony[5]}</address>
              <a href={maps(ceremony)} target="_blank" rel="noopener noreferrer">
                {t('Get directions|માર્ગ જુઓ|दिशा देखें')} <span aria-hidden="true">↗</span>
              </a>
            </article>
          </div>
        </div>
        <p className={styles.help}>
          {t(
            'Need help getting here? Hospitality desk|મદદ જોઈએ છે? આતિથ્ય ડેસ્ક|यहाँ पहुँचने में मदद चाहिए? आतिथ्य डेस्क',
          )}{' '}
          · {travel.desk}
          {validPhone(hospitality) && (
            <>
              {' '}
              · <a href={'tel:+' + hospitality}>+{hospitality}</a>
            </>
          )}
        </p>
      </div>
    </section>
  )
}
