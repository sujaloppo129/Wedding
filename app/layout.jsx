import { Pinyon_Script, Cormorant_Garamond, Jost, Great_Vibes } from 'next/font/google'
import './globals.css'
import './carousel.css'
import './save-the-date.css'
import SmoothScroll from '../components/SmoothScroll'
import { publicURL, socialImage } from '../lib/wedding.mjs'

const pinyonScript = Pinyon_Script({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-script',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jost',
  display: 'swap',
})

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-great-vibes',
  display: 'swap',
})

const title = 'Aarav & Kiara · 14 February 2027 · Ahmedabad'
const description =
  'Join Aarav Mehta and Kiara Shah in Ahmedabad on 14 February 2027. Explore the wedding schedule and travel details.'
const images = socialImage ? [socialImage] : undefined
export const metadata = {
  title,
  description,
  icons: { icon: '/lotus.svg' },
  robots: { index: false, follow: false },
  openGraph: { title, description, type: 'website', url: publicURL() || undefined, images },
  twitter: { card: 'summary_large_image', title, description, images },
}
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#faf6ee',
}
export default function Layout({ children }) {
  return (
    <html
      lang="en"
      className={`${pinyonScript.variable} ${cormorant.variable} ${jost.variable} ${greatVibes.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if('scrollRestoration' in history)history.scrollRestoration='manual';window.scrollTo(0,0);",
          }}
        />
        <link rel="preload" as="image" type="image/webp" href="/assets/garland-top.webp" />
        <link rel="preload" as="image" type="image/webp" href="/assets/garland-bottom.webp" />
        <link rel="preload" as="image" type="image/webp" href="/assets/car.webp" />
      </head>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  )
}
