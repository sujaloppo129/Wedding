import { useState, useEffect } from 'react'
import { ceremony, pad } from '../lib/wedding.mjs'
import { localInstant, time } from '../lib/calendar.mjs'

const start = localInstant(ceremony[0], ceremony[1]).getTime()
const units = ['Days|દિવસ|दिन', 'Hours|કલાક|घंटे', 'Minutes|મિનિટ|मिनट', 'Seconds|સેકન્ડ|सेकंड']

export default function Countdown({ t, date }) {
  const [left, setLeft] = useState(null)
  useEffect(() => {
    function tick() {
      const remaining = Math.max(0, Math.ceil((start - Date.now()) / 1000))
      setLeft(remaining)
      if (!remaining) clearInterval(timer)
    }
    const timer = setInterval(tick, 1000)
    tick()
    return () => clearInterval(timer)
  }, [])
  return (
    <section id="time">
      <h2 aria-live="polite">
        {left === 0
          ? t('Our forever has begun!|અમારા સહજીવનની શરૂઆત થઈ!|हमारा नया जीवन शुरू हो गया!')
          : t('Until we say our vows|લગ્નવિધિ સુધી|विवाह तक')}
      </h2>
      <div id="clock" role="timer" aria-live="off" hidden={!left}>
        {units.map((unit, i) => {
          const value = pad(Math.floor(left / [86400, 3600, 60, 1][i]) % [Infinity, 24, 60, 60][i])
          return (
            <div key={unit}>
              <b key={value}>{value}</b>
              <small>{t(unit)}</small>
            </div>
          )
        })}
      </div>
      <p>
        {date(ceremony[0])} · {time(ceremony[1])} IST
        <br />
        {ceremony[4]}
      </p>
    </section>
  )
}
