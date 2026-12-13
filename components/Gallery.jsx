'use client'
import StickyCards from './gallery/sticky-cards'

export const album = [
  {
    id: 'img1',
    image: '/gallery/img1.webp',
    caption: 'By the Lake',
    alt: 'The couple laughing on a stone balcony overlooking a lakeside palace at sunset',
    focus: 19,
  },
  {
    id: 'img2',
    image: '/gallery/img2.webp',
    caption: 'Sunset on the Dunes',
    alt: 'The couple walking hand in hand across golden dunes, a red dress trailing in the sand',
    focus: 44,
  },
  {
    id: 'img3',
    image: '/gallery/img3.webp',
    caption: 'Along the Shore',
    alt: 'The couple running through shallow waves beneath a pink sky',
    focus: 7,
  },
  {
    id: 'img4',
    image: '/gallery/img4.webp',
    caption: 'In the Mountains',
    alt: 'The couple touching foreheads beside a river framed by pines and snowy peaks',
    focus: 23,
  },
  {
    id: 'img5',
    image: '/gallery/img5.webp',
    caption: 'A Courtyard Dance',
    alt: 'The couple dancing beneath pink arches, her emerald skirt swirling around them',
    focus: 21,
  },
]
export default function Gallery({ gallery, t }) {
  return <StickyCards cards={album} heading={gallery} closeLabel={t('Close|બંધ કરો|बंद करें')} />
}
