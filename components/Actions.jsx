import { useRef, useState } from 'react'
import { licensedAudio, publicURL } from '../lib/wedding.mjs'

export function Music({ t }) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [failed, setFailed] = useState(false)
  if (failed || !/^[a-z0-9_-]+\.(mp3|m4a|ogg|wav)$/i.test(licensedAudio)) return null
  return (
    <div id="music">
      <audio
        ref={ref}
        preload="metadata"
        src={'/assets/' + licensedAudio}
        muted={muted}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <button
        onClick={() =>
          playing ? ref.current.pause() : ref.current.play().catch(() => setFailed(true))
        }
      >
        {playing ? t('Pause music|સંગીત રોકો|संगीत रोकें') : t('Play music|સંગીત વગાડો|संगीत चलाएँ')}
      </button>
      <button onClick={() => setMuted(!muted)}>
        {muted ? t('Unmute|અવાજ ચાલુ કરો|आवाज़ चालू करें') : t('Mute|અવાજ બંધ કરો|म्यूट करें')}
      </button>
    </div>
  )
}

export function Sharing({ t }) {
  const [status, setStatus] = useState('')
  const input = useRef(null)
  const link = publicURL()
  if (!link) return null
  async function copy() {
    try {
      await navigator.clipboard.writeText(link)
      setStatus(t('Invitation link copied.|લિંક કૉપિ થઈ.|लिंक कॉपी हुआ।'))
    } catch {
      input.current.hidden = false
      input.current.select()
      setStatus(t('Use Copy on the selected link.|પસંદ કરેલી લિંક કૉપિ કરો.|चुना हुआ लिंक कॉपी करें।'))
    }
  }
  async function share() {
    if (!navigator.share) return copy()
    try {
      await navigator.share({ title: document.title, url: link })
    } catch (error) {
      if (error.name !== 'AbortError') await copy()
    }
  }
  return (
    <div id="sharing">
      <button id="copyLink" onClick={copy}>
        {t('Copy Invitation Link|આમંત્રણની લિંક કૉપિ કરો|निमंत्रण लिंक कॉपी करें')}
      </button>
      <button id="share" onClick={share}>
        {t('Share|શેર કરો|साझा करें')}
      </button>
      <input ref={input} value={link} hidden readOnly id="publicLink" aria-label="URL" />
      <p role="status" id="shareStatus">
        {status}
      </p>
    </div>
  )
}
