import test from 'node:test'
import assert from 'node:assert/strict'
import { language, events, ceremony, memories } from '../lib/wedding.mjs'
import { calendar, maps, escapeICS } from '../lib/calendar.mjs'

const expected = [
  '11 0330 0630',
  '11 1030 1430',
  '12 0430 0730',
  '12 1330 1800',
  '13 1330 1800',
  '14 1030 1200',
  '14 1230 1700',
  '15 1330 1730',
]
test('Supplied story and ceremony', () => {
  assert.equal(memories.length, 6)
  assert.equal(events.length, 8)
  assert.equal(ceremony[4], 'The Royal Aangan Palace')
  assert.equal(escapeICS('A,B;C\nD'), 'A\\,B\\;C\\nD')
})
for (let lang = 0; lang < 3; lang++)
  test('Calendar downloads and links in language ' + lang, () => {
    const { t } = language(lang)
    const { ics, google } = calendar(t, '2026-12-13T00:00:00Z')
    const decode = (list) => decodeURIComponent(ics(list).split(',')[1])
    const itinerary = decode(events)
    assert.equal((itinerary.match(/BEGIN:VEVENT/g) || []).length, 8)
    assert.equal(new Set(itinerary.match(/UID:.+/g)).size, 8)
    assert(itinerary.endsWith('END:VCALENDAR\r\n'))
    assert(itinerary.split('\r\n').every((line) => Buffer.byteLength(line) <= 75))
    events.forEach((event, i) => {
      const [day, start, end] = expected[i].split(' ')
      const dates = [start, end].map((h) => '202702' + day + 'T' + h + '00Z')
      const params = new URL(google(event)).searchParams
      assert.equal(params.get('dates'), dates.join('/'))
      assert.equal(new URL(maps(event)).searchParams.get('query'), event[5])
      const item = decode([event]).replaceAll('\r\n ', '')
      assert(item.includes('DTSTART:' + dates[0]))
      assert(item.includes('DTEND:' + dates[1]))
      assert(item.includes(t(event[3])))
    })
  })
