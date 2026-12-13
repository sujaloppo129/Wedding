'use client'
import { useRef, useState, useEffect } from 'react'
import {
  language,
  locales,
  approved,
  ceremony,
  photo,
} from '../lib/wedding.mjs'
import { maps } from '../lib/calendar.mjs'
import { observeSections } from '../lib/scroll'
import TravelStay from './TravelStay'
import Countdown from './Countdown'
import OurStory from './OurStory'
import Schedule from './Schedule'
import Gallery from './Gallery'
import { Music, Sharing } from './Actions'
import SaveTheDate from './SaveTheDate'
function HeroCarousel({ t }) {
  const strip = useRef(null)
  const motion = useRef({ offset: 0, pending: 0, drag: null })
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setPaused(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])
  useEffect(() => {
    const el = strip.current
    const state = motion.current
    let frame,
      last = 0,
      visible = false
    function tick(now) {
      const dt = Math.min(50, now - last) / 1000
      last = now
      if (state.drag === null) {
        if (state.pending) {
          const delta =
            Math.abs(state.pending) < 0.4 ? state.pending : state.pending * (1 - Math.exp(-10 * dt))
          state.offset += delta
          state.pending -= delta
        } else if (!paused) state.offset += dt / 36
      }
      // Both sets are identical, so wrapping by one full set is invisible.
      state.offset = ((state.offset % 1) + 1) % 1
      el.style.transform = 'translate3d(' + -state.offset * 50 + '%,0,0)'
      frame = 0
      if (!paused || state.pending) wake()
    }
    function wake() {
      if (visible && !frame) frame = requestAnimationFrame(tick)
    }
    state.wake = wake
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) wake()
      else {
        cancelAnimationFrame(frame)
        frame = 0
      }
    })
    observer.observe(el.parentElement)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [paused])
  function move(step) {
    const state = motion.current
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) state.offset += step / 5
    else state.pending += step / 5
    state.wake?.()
  }
  return (
    <div className="ribbon" role="group" aria-label={t('Wedding carousel|લગ્નની ઝલક|शादी की झलक')}>
      <div
        className="strip"
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return
          e.currentTarget.setPointerCapture(e.pointerId)
          motion.current.drag = e.clientX
          motion.current.pending = 0
        }}
        onPointerMove={(e) => {
          const state = motion.current
          if (state.drag === null || !e.isPrimary) return
          state.offset += (state.drag - e.clientX) / (e.currentTarget.offsetWidth / 2)
          state.drag = e.clientX
          state.wake?.()
        }}
        onLostPointerCapture={() => {
          motion.current.drag = null
        }}
        onDragStart={(e) => e.preventDefault()}
        ref={strip}
        tabIndex={0}
        onKeyDown={(e) => {
          if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
            e.preventDefault()
            move(e.key === 'ArrowLeft' ? -1 : 1)
          }
        }}
      >
        {[0, 1].map((copy) => (
          <div className="stripSet" key={copy} aria-hidden={copy === 1}>
            {['mandap', 'lawn', 'veil', 'dinner'].map((id, i) => (
              <img
                key={id}
                width="768"
                height="512"
                src={'/assets/scene-' + id + '.webp'}
                alt={
                  [
                    'Flower-covered mandap by the lake',
                    'Garden ceremony under a tree',
                    'Illustration of a bridal veil in golden light',
                    'Candlelit reception table',
                  ][i]
                }
                lang="en"
              />
            ))}
            <div className="lakePair">
              <img
                className="back"
                src="/assets/lake-palace.jpeg"
                width="480"
                height="640"
                alt=""
              />
              <img
                src="/assets/couple-cutout.webp"
                width="1100"
                height="1374"
                alt="Bride and groom by the lake"
                lang="en"
              />
            </div>
          </div>
        ))}
      </div>
      <button
        className="ribbonPlay"
        onClick={() => setPaused((value) => !value)}
        aria-label={
          paused
            ? t('Play carousel|ફોટા ચલાવો|स्लाइड चलाएँ')
            : t('Pause carousel|ફોટા રોકો|स्लाइड रोकें')
        }
      >
        {paused ? '▶' : 'Ⅱ'}
      </button>
      {[-1, 1].map((step) => (
        <button
          key={step}
          onClick={() => move(step)}
          aria-label={
            step < 0
              ? t('Previous photo|અગાઉનો ફોટો|पिछली तस्वीर')
              : t('Next photo|આગલો ફોટો|अगली तस्वीर')
          }
        >
          {step < 0 ? '‹' : '›'}
        </button>
      ))}
    </div>
  )
}
function Dock({ t, directions }) {
  const icon = (path) => (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  )
  return (
    <nav id="dock" aria-label={t('Guest shortcuts|ઝડપી લિંક્સ|त्वरित लिंक')}>
      <a href="#events">
        {icon('M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M7 14h2m4 0h2m-8 3h2')}
        {t('Schedule|સમયપત્રક|कार्यक्रम')}
      </a>
      <a
        href={maps(ceremony)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={directions() + ' · ' + ceremony[4]}
      >
        {icon('M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 0-6 0 3 3 0 1 0 6 0')}
        {directions()}
      </a>
    </nav>
  )
}
const lotus = (
  <svg className="fleur" aria-hidden="true" viewBox="0 0 160 48">
    <use href="#lotus" />
  </svg>
)
function fallback({ currentTarget: img }) {
  if (img.src.endsWith('/vows.webp')) img.hidden = true
  else {
    img.src = '/assets/vows.webp'
    img.alt = ''
  }
}
export default function Invitation({ generatedAt }) {
  const [lang, setLang] = useState(0)
  const main = useRef(null)
  const { t, date, describe } = language(lang)
  useEffect(() => {
    document.documentElement.lang = locales[lang].split('-')[0]
    return observeSections(main.current)
  }, [lang])
  const directions = () => t('Directions|માર્ગ|दिशा')
  const story = t('Our Story|અમારી કહાની|हमारी कहानी'),
    party = t('Celebrations|ઉજવણીઓ|समारोह'),
    gallery = t('Gallery|ગૅલેરી|गैलरी'),
    stay = t('Travel & Stay|મુસાફરી અને રોકાણ|यात्रा और ठहराव')
  const hero = approved.has('hero-couple')
  const names = (
      <>
        Aarav <i>&amp;</i> Kiara
      </>
    )
  const portrait = (id, alt) =>
    approved.has(id) ? (
      <img
        width="800"
        height="1000"
        loading="lazy"
        src={photo(id)}
        alt={describe(id, alt)}
        onError={(e) => (e.currentTarget.hidden = true)}
      />
    ) : null
  return (
    <main ref={main}>
      <SaveTheDate>
      <section id="hero">
        <h2 tabIndex={-1}>
          {t(
            'Join us for the wedding of|અમારા લગ્નમાં આપનું હાર્દિક આમંત્રણ|हमारे विवाह में आप सादर आमंत्रित हैं',
          )}
          <span lang="en">
            Aarav &amp; <em>Kiara</em>
          </span>
        </h2>
        <p>
          {t(
            'With the blessings of our families and the grace of the Almighty, we invite you to celebrate the beginning of our beautiful journey together.|અમારા પરિવારના આશીર્વાદ અને ઈશ્વરની કૃપાથી અમારી સુંદર સહયાત્રાની શરૂઆતની ઉજવણી કરવા આપને આમંત્રિત કરીએ છીએ.|हमारे परिवारों के आशीर्वाद और ईश्वर की कृपा से हम आपको अपने सुंदर सफ़र की शुरुआत का उत्सव मनाने के लिए आमंत्रित करते हैं।',
          )}
        </p>
        <HeroCarousel t={t} />
        <div className="dateline">
          <span>A &amp; K</span>
          <span>{date(ceremony[0])}</span>
          <span>Ahmedabad</span>
        </div>
        <Music t={t} />
      </section>
      </SaveTheDate>
      <section id="families">
        {lotus}
        <div lang="gu">॥ શ્રી ગણેશાય નમઃ ॥</div>
        <h2 className="sr">{t('Our families|અમારા પરિવાર|हमारे परिवार')}</h2>
        <div className="pair">
          <div>
            {portrait('groom-aarav', 'Aarav Mehta')}
            <h3>Aarav Mehta</h3>
            <p>
              {t(
                'son of Rajesh Mehta and Neha Mehta|રાજેશ મહેતા અને નેહા મહેતાના પુત્ર|राजेश मेहता और नेहा मेहता के पुत्र',
              )}
            </p>
          </div>
          <div>
            {portrait('bride-kiara', 'Kiara Shah')}
            <h3>Kiara Shah</h3>
            <p>
              {t(
                'daughter of Sanjay Shah and Pooja Shah|સંજય શાહ અને પૂજા શાહની પુત્રી|संजय शाह और पूजा शाह की पुत्री',
              )}
            </p>
          </div>
        </div>
        <p>
          {t(
            'As we exchange promises, share laughter, and create memories that will last a lifetime, your presence will make our celebration truly complete.|વચનો, હાસ્ય અને જીવનભરની યાદો વચ્ચે આપની હાજરી અમારી ઉજવણીને પૂર્ણ કરશે.|वचनों, हँसी और उम्र भर की यादों के बीच आपकी उपस्थिति हमारे उत्सव को पूरा करेगी।',
          )}
        </p>
        <p style={{ whiteSpace: 'pre-line' }}>
          {t(
            'With love,\nThe Mehta & Shah Families|સ્નેહ સાથે,\nમહેતા અને શાહ પરિવાર|सप्रेम,\nमेहता और शाह परिवार',
          )}
        </p>
        <div>
          <a className="action" href="#events">
            {t('View celebrations|ઉજવણીઓ જુઓ|समारोह देखें')} ↓
          </a>
        </div>
      </section>
      <Countdown t={t} date={date} />
      <OurStory t={t} date={date} describe={describe} story={story} directions={directions} />
      <Schedule t={t} date={date} party={party} directions={directions} generatedAt={generatedAt} />
      <Gallery t={t} gallery={gallery} />
      <TravelStay heading={stay} t={t} lang={lang} />
      <footer>
        <img
          onError={fallback}
          width="1024"
          height="1536"
          loading="lazy"
          className="back"
          src={photo('footer-couple', hero ? 'hero-couple' : 'vows')}
          alt=""
        />
        <div id="blessings">
          {lotus}
          <p lang="gu">॥ શ્રી ગણેશાય નમઃ ॥</p>
          <h2>
            {t('Two Souls, One Beautiful Forever.|બે આત્મા, એક સુંદર સહજીવન.|दो रूहें, एक खूबसूरत जीवन।')}
          </h2>
          <p>
            {t(
              'With love and blessings, the Mehta & Shah families.|સ્નેહ અને આશીર્વાદ સાથે, મહેતા અને શાહ પરિવાર.|प्यार और आशीर्वाद सहित, मेहता और शाह परिवार।',
            )}
          </p>
          #KiaraFoundHerAarav
        </div>
        <Sharing t={t} />
        <select
          aria-label="Language · ભાષા · भाषा"
          id="language"
          style={{ minHeight: 44, paddingInline: 12, borderRadius: 24, background: "var(--cream)", color: "var(--wine)" }}
          onChange={(e) => setLang(e.target.selectedIndex)}
        >
          <option lang="en">English</option>
          <option lang="gu">ગુજરાતી</option>
          <option lang="hi">हिन्दी</option>
        </select>
      </footer>
    </main>
  )
}
