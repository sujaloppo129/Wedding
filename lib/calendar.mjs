import { pad } from './wedding.mjs'
export const stamp = (d) =>
  d
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z')
export const time = (s) =>
  (+s.slice(0, 2) % 12 || 12) + ':' + s.slice(2) + (Number(s) >= 1200 ? ' PM' : ' AM')
export const maps = (e) =>
  e[9] || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(e[5])
export const localInstant = (day, hm) =>
  new Date('2027-02-' + pad(day) + 'T' + hm.slice(0, 2) + ':' + hm.slice(2) + ':00+05:30')
export const escapeICS = (value) =>
  value
    .replace(/\\/g, '\\\\')
    .replace(/\r\n?|\n/g, '\\n')
    .replace(/[,;]/g, '\\$&')
function fold(line) {
  const encoder = new TextEncoder()
  let length = 0,
    out = ''
  for (const char of line) {
    const size = encoder.encode(char).length
    if (length + size > 75) {
      out += '\r\n '
      length = 1
    }
    out += char
    length += size
  }
  return out
}
export function calendar(t, generatedAt) {
  function eventData(e) {
    const [day, start, end, title, place, address, dress, color] = e
    const utc = (hm) => stamp(localInstant(day, hm))
    return {
      uid:
        'ak-202702' +
        pad(day) +
        '-' +
        start +
        '-' +
        title
          .split('|')[0]
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-') +
        '@aarav-kiara.invalid',
      start: utc(start),
      end: utc(end),
      title: 'Aarav & Kiara · ' + t(title),
      location: place + ', ' + address,
      details:
        t('Dress code|પહેરવેશ|पहनावा') +
        ' · ' +
        t(dress) +
        '\n' +
        t('Theme|થીમ|थीम') +
        ' · ' +
        color +
        '\n' +
        time(start) +
        ' – ' +
        time(end) +
        ' IST\n' +
        maps(e),
    }
  }
  function google(e) {
    const data = eventData(e)
    return (
      'https://calendar.google.com/calendar/render?' +
      new URLSearchParams({
        action: 'TEMPLATE',
        text: data.title,
        dates: data.start + '/' + data.end,
        ctz: 'Asia/Kolkata',
        details: data.details,
        location: data.location,
      })
    )
  }
  function ics(list) {
    const now = stamp(new Date(generatedAt)),
      lines = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Aarav and Kiara//Wedding//EN',
        'CALSCALE:GREGORIAN',
      ]
    for (const e of list) {
      const d = eventData(e)
      lines.push(
        'BEGIN:VEVENT',
        'UID:' + d.uid,
        'DTSTAMP:' + now,
        'DTSTART:' + d.start,
        'DTEND:' + d.end,
        'SUMMARY:' + escapeICS(d.title),
        'LOCATION:' + escapeICS(d.location),
        'DESCRIPTION:' + escapeICS(d.details),
        'END:VEVENT',
      )
    }
    lines.push('END:VCALENDAR', '')
    return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(lines.map(fold).join('\r\n'))
  }
  return { google, ics, eventData }
}
