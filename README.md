# Aarav & Kiara

Private wedding invitation built with Next.js App Router and React. It exports a static website with no backend or API keys. The interactive opening uses WebGL, the Web Animations API and a CSS curtain fallback. The English invitation is rendered at build time for visitors with JavaScript disabled.

## Development

Use Node.js 22.13.1 or a compatible newer release and npm. From the source directory run

```sh
npm ci
npm run dev
```

Open [the development site](http://127.0.0.1:3000). On Windows, PowerShell users can use npm.cmd in place of npm.

## Build and preview

```sh
npm test
npm run build
npm run preview
```

Open [the static preview](http://127.0.0.1:4173). The preview server reads only from out/. Use Ctrl+C to stop the server. PORT overrides the default preview port.

The export includes Next.js scripts and styles. Serve it over HTTP rather than opening index.html directly. For a downloaded prebuilt export, extract it and run `python -m http.server 4173 --bind 127.0.0.1` inside the folder containing index.html.

## What to edit

- **lib/wedding.mjs** contains the three-language story, schedule, optional media, phone number and approved public URLs. Localized strings use English | Gujarati | Hindi. Dates in the event list refer to February 2027 in India.
- **components/Opening.jsx** and **lib/opening.js** control the curtains, seal and envelope. Skip and Escape bypass the intro. Reduced motion disables animated transitions.
- **components/Invitation.jsx** contains the family invitation, language switcher, travel details and closing text.
- **components/Gallery.jsx**, **Countdown.jsx**, **Schedule.jsx** and **Actions.jsx** implement interactive features. The last three files are in the same components folder.
- **lib/calendar.mjs** generates UTC calendar entries and address links. The ceremony starts on 14 February 2027 at 6 PM IST. If dates change, update the local date helpers, opening text, metadata, tests and the optional standalone calendar export.
- **app/globals.css** and **lib/scroll.js** provide styling and section entrances. **app/layout.jsx** contains metadata. See ASSETS.md and CHECKLIST.md before adding media or publishing.

## Circular carousel

The gallery uses the supplied React Bits TypeScript component in components/CircularCarousel.tsx. Its Tailwind utilities are compiled from app/carousel.css without a site-wide CSS reset. Change the cylinder, spacing, speed or caption settings in components/Gallery.jsx. It uses approved local gallery images when present and the three wedding illustrations otherwise. No sample images are fetched.

Drag or swipe horizontally, use Previous and Next, or focus the carousel and use Left, Right, Home and End. Click an image or press Enter for the lightbox. Escape closes it. Automatic rotation can be paused and is off for reduced motion. A linked image strip is available without JavaScript.

## Deployment

After approval, deploy the contents of out/ to the root of an HTTPS static site. Keep _next/, assets/ and the other files together. Rebuild after changes. If using a build service, use npm ci, npm run build and output directory out. No server runtime is required after export.

The demo is unpublished. Use access-controlled hosting for private previews. The noindex directive does not restrict access. Configure invitationURL and socialImage only when the absolute HTTPS links are approved. Share controls remain hidden without an approved link.

## Verification

Run npm test to check the data, time conversion, escaping and calendar links. Test the curtain, envelope, language switcher, navigation, gallery, reduced motion and keyboard focus on target devices. Verify addresses and permissions before sharing.


