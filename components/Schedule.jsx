import { calendar, time, maps } from '../lib/calendar.mjs'
import { events, pad } from '../lib/wedding.mjs'

function Icon({ pin = false }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {pin ? (
        <>
          <path d="M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13Z" />
          <circle cx="12" cy="9" r="3" />
        </>
      ) : (
        <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />
      )}
    </svg>
  )
}
export default function Schedule({ t, date, directions, party, generatedAt }) {
  const { ics, google } = calendar(t, generatedAt)
  function card(e, i) {
    const [day, start, end, title, place, address, dress, color, hex] = e
    return (
      <li key={title} style={{ '--tone': '#' + hex }}>
        <div className="stopDate">
          <span className="sr">{date(day)}</span>
          <b aria-hidden="true">{day}</b>
          <span aria-hidden="true">{t('Feb|ફેબ્રુ|फर')}</span>
        </div>
        <article>
          <h3>{t(title)}</h3>
          <div>
            {time(start)} – {time(end)} IST
          </div>
          <div className="roadMeta">
            <Icon pin />
            {place}
          </div>
          <div className="roadMeta">
            <i aria-hidden="true" />
            {t(dress)} · {color}
          </div>
          <div className="roadActions">
            <a
              className="google"
              href={google(e)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('Add to calendar|કૅલેન્ડરમાં ઉમેરો|कैलेंडर में जोड़ें') + ' · ' + t(title)}
            >
              {t('Add to calendar|કૅલેન્ડરમાં ઉમેરો|कैलेंडर में जोड़ें')}
            </a>
            <a
              href={maps(e)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={directions() + ' · ' + place}
            >
              {directions()}
            </a>
          </div>
          <details>
            <summary>{t('Address & calendar|સરનામું અને કૅલેન્ડર|पता और कैलेंडर')}</summary>
            <div>{address}</div>
            <a download={'Aarav-Kiara-' + pad(i + 1) + '.ics'} href={ics([e])}>
              {t('Download|ડાઉનલોડ|डाउनलोड')} .ics
            </a>
          </details>
        </article>
        <span className="stopNumber" aria-hidden="true">
          {pad(i + 1)}
        </span>
      </li>
    )
  }
  return (
    <section id="events" aria-labelledby="partyHeading">
      {['left', 'right'].map((side) => (
        <div key={side} className={'roadFlowers ' + side}>
          {Array.from({ length: Math.ceil(events.length / 2) + 1 }, (_, i) => (
            <img key={i} src={'/assets/road-garland-' + side + '.webp'} alt="" loading="lazy" />
          ))}
        </div>
      ))}
      <div className="label">Ahmedabad · IST</div>
      <h2 id="partyHeading">{party}</h2>
      <p>
        {t(
          'Follow the road from one celebration to the next. All times are local to Ahmedabad.|એક ઉજવણીથી બીજી ઉજવણી સુધીનો માર્ગ અનુસરો. બધા સમય અમદાવાદના છે.|एक समारोह से दूसरे तक इस राह पर चलें। सभी समय अहमदाबाद के हैं।',
        )}
      </p>
      <a id="itinerary" download="Aarav-Kiara-Itinerary.ics" href={ics(events)}>
        <Icon />
        {t('Download itinerary|સમયપત્રક ડાઉનલોડ કરો|कार्यक्रम डाउनलोड करें')} (.ics)
      </a>
      <div className="journey">
        <div className="roadInk" aria-hidden="true" />
        <img
          className="roadCar"
          src="/assets/road-car.webp"
          width="260"
          height="597"
          alt={t('Decorated wedding car|લગ્નની શણગારેલી ગાડી|सजी हुई शादी की गाड़ी')}
        />
        <ol id="schedule">{events.map(card)}</ol>
      </div>
    </section>
  )
}
