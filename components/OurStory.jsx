import { ceremony, memories, pad } from '../lib/wedding.mjs'
import { album } from './Gallery'
import { maps } from '../lib/calendar.mjs'

const chapterLabels = [
  'Chapter one|અધ્યાય એક|अध्याय एक',
  'Chapter two|અધ્યાય બે|अध्याय दो',
  'Chapter three|અધ્યાય ત્રણ|अध्याय तीन',
  'Chapter four|અધ્યાય ચાર|अध्याय चार',
  'Chapter five|અધ્યાય પાંચ|अध्याय पाँच',
]

const storyPhotos = {
  'first-meeting': 'img3',
  'first-date': 'img2',
  'udaipur-trip': 'img1',
  proposal: 'img4',
  engagement: 'img5',
}

function StoryConnector({ direction, index }) {
  const isLeftToRight = direction === 'ltr'
  const path = isLeftToRight
    ? 'M 220 8 C 235 92, 685 48, 700 132'
    : 'M 700 8 C 685 92, 235 48, 220 132'
  const desktopMaskId = `story-mask-d-${index}`
  const mobileMaskId = `story-mask-m-${index}`

  return (
    <div className="story-connector" aria-hidden="true">
      <svg
        className="story-path-desktop"
        viewBox="0 0 920 140"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <mask id={desktopMaskId}>
            <path
              className="story-path-reveal"
              d={path}
              pathLength="1"
              stroke="white"
              strokeWidth="8"
              strokeLinecap="round"
            />
          </mask>
        </defs>
        <path
          d={path}
          stroke="#D9B26F"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="4 9"
          mask={`url(#${desktopMaskId})`}
        />
      </svg>
      <svg className="story-path-mobile" viewBox="0 0 24 64" fill="none">
        <defs>
          <mask id={mobileMaskId}>
            <path
              className="story-path-reveal"
              d="M 12 2 L 12 62"
              pathLength="1"
              stroke="white"
              strokeWidth="8"
              strokeLinecap="round"
            />
          </mask>
        </defs>
        <path
          d="M 12 2 L 12 62"
          stroke="#D9B26F"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="4 8"
          mask={`url(#${mobileMaskId})`}
        />
      </svg>
    </div>
  )
}

export default function OurStory({ t, date, story, directions }) {
  const chapters = memories.filter((memory) => storyPhotos[memory[3]])

  return (
    <section id="story" aria-labelledby="story-heading">
      <div className="story-inner">
        <header className="story-header">
          <p className="story-eyebrow">
            {t('A love in five chapters|પાંચ અધ્યાયમાં એક પ્રેમકથા|पाँच अध्यायों में एक प्रेम कहानी')}
          </p>
          <h2 id="story-heading" className="story-title">
            {story}
          </h2>
          <p className="story-subtitle">
            {t(
              'Every chapter brought us closer to this moment.|દરેક અધ્યાય અમને આ ક્ષણની વધુ નજીક લાવ્યો.|हर अध्याय ने हमें इस पल के और करीब ला दिया।',
            )}
          </p>
        </header>

        <div id="timeline" className="story-chapters">
          {chapters.map(([d, m, y, id, title, body], index) => {
            const chapterNum = pad(index + 1)
            const formattedDate = date(d, m, y)
            const headingText = t(title)
            const portrait = album.find((item) => item.id === storyPhotos[id])
            const reverse = index % 2 === 1

            return (
              <div className="story-step" key={id}>
                <article
                  className={`story-chapter-row${reverse ? ' is-reversed' : ''}`}
                  data-tilt={index === 0 ? '-3.5' : index === 1 ? '3.5' : '-3'}
                >
                  <div className="story-polaroid-col">
                    <figure className="polaroid">
                      <span className="polaroid-tape" aria-hidden="true" />
                      <div className="polaroid-frame">
                        <img
                          width="1122"
                          height="1402"
                          loading="lazy"
                          src={portrait.image}
                          alt={portrait.alt}
                        />
                      </div>
                      <figcaption className="polaroid-caption">{formattedDate}</figcaption>
                    </figure>
                  </div>

                  <div className="story-text-col">
                    <span className="story-numeral" aria-hidden="true">
                      {chapterNum}
                    </span>
                    <div className="story-text-content">
                      <p className="story-chapter-label">{t(chapterLabels[index])}</p>
                      <h3 className="story-chapter-title">{headingText}</h3>
                      <div className="story-date-pill">{formattedDate}</div>
                      <p className="story-body">{t(body)}</p>
                    </div>
                  </div>
                </article>

                {index < chapters.length - 1 ? (
                  <StoryConnector direction={index % 2 === 0 ? 'ltr' : 'rtl'} index={index} />
                ) : null}
              </div>
            )
          })}
        </div>

        <footer className="story-footer">
          <p className="story-closing">
            {t('...and now, forever.|...અને હવે, હંમેશ માટે.|...और अब, हमेशा के लिए।')}
          </p>
          <div className="story-actions">
            <a className="story-btn story-btn-solid" href="#events">
              {t('Schedule|સમયપત્રક|कार्यक्रम')}
            </a>
            <a
              className="story-btn story-btn-outline"
              href={maps(ceremony)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={directions() + ' · ' + ceremony[4]}
            >
              {directions()}
            </a>
          </div>
        </footer>
      </div>
    </section>
  )
}
