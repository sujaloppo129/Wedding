# Aarav & Kiara · Asset manifest

Source assets live in public/assets/. The static export also needs the _next/ directory, index.html and public/lotus.svg exported as /lotus.svg. Preserve case and relative paths. All three supplied files in this package are original generated illustrations, not photographs of the couple.

| Local file | Dimensions | Bytes | Purpose |
| --- | --- | ---: | --- |
| assets/envelope.webp | 1600 × 925 | 494,504 | Opening envelope, animated flap and gallery |
| assets/palace.webp | 1586 × 992 | 378,214 | Illustrated backdrop and gallery |
| assets/vows.webp | 1024 × 1536 | 665,220 | Hero, closing image and gallery |

The three WebP files total about 1.47 MiB. The browser reuses them across sections. No third-party fonts, scripts, audio or tracking pixels load. Fonts use local system fallbacks.

Aarav-Kiara-Itinerary.ics is an optional standalone English export. The page generates its own calendar downloads locally. The Markdown files are handover notes and can stay offline.

## Optional approved replacements

Only add files you have approved. Place them in public/assets/ and enter their basenames without extensions in the approved Set in lib/wedding.mjs. For example, const approved = new Set(['hero-couple','gallery-01']); enables those two files. Add descriptions in photoDescriptions, keyed by basename. Use the existing English|Gujarati|Hindi format or a single text value. Check crops on phones and desktops.

| Optional WebP filename | Placement |
| --- | --- |
| hero-couple.webp | Hero and final story milestone |
| groom-aarav.webp | Groom portrait |
| bride-kiara.webp | Bride portrait |
| first-meeting.webp | The First Hello |
| first-date.webp | Our First Date |
| udaipur-trip.webp | Our First Adventure |
| proposal.webp | The Proposal |
| engagement.webp | The Engagement |
| gallery-01.webp through gallery-12.webp | Gallery in numeric order |
| footer-couple.webp | Closing background |

No licensed audio was supplied. If approved for web playback, put the file in public/assets/ and set licensedAudio to the filename including extension. Supported filename characters are letters, digits, hyphens and underscores, with an mp3, m4a, ogg or wav extension. Check browser codec support. Playback requires a guest action.
## Artwork prompts

Created with the built-in image generation tool, then cropped or compressed for web delivery.

### palace.webp

Landscape 16:10 wide full bleed fine art watercolor Indian wedding stationery background on luminous warm ivory cotton paper. Intricately painted soft pastel Rajasthani lakeside palaces with multiple ornate sandstone domed chhatris, fine detailed windows, pale rose walls, steps leading down to shimmering calm lake, sage trees, misty layered mountains. Palaces ONLY along left and right edges of lower third, pale lake reflections across bottom. Gorgeous sprays of loose pink bougainvillea, dusty rose blossoms and olive green leaves cascading in from both upper corners, on slender organic woody branches. A few small birds in sky on left. Keep entire central 50% wide column of image clear very pale creamy blank negative space for invitation from top to bottom. Elegant and airy yet rich detail at edges, romantic hand painted botanical washes with tiny gold flecks. No text, no border, no envelope, no people.

### envelope.webp

Luxury Indian wedding stationery product photograph from directly overhead, one isolated closed landscape rectangular envelope back flap facing camera straight on, horizontal ratio 1.7:1, perfectly level and squared, flat against seamless pure white. Tight crop with small white margins. Rich deep wine burgundy handmade textured paper with extremely delicate intricate metallic gold foil botanical Indian Mughal floral vines and lotus engravings growing from lower left and right corners along edges. Large triangular flap has double thin gold embossed trim and beautiful small gold floral filigree near point. At center sealing the flap is a beautiful round thick irregular shiny antique gold wax seal with clearly embossed intertwined elegant serif initials "A&K" framed in a tiny laurel wreath. Realistic luminous dimensional gold highlights, natural soft shadows between paper folds, premium tactile fine art stationery. No extra objects. No text except A&K.

### vows.webp

A romantic vertical 2:3 full bleed fine art wedding stationery painting. Back view only, faces entirely hidden, of an Indian bride in deep crimson lehenga with flowing translucent red dupatta embroidered with intricate gold flowers down her back and groom in ivory gold sherwani and ivory turban, holding hands standing under a grand scalloped Mughal arch overlooking a serene lake and hazy domed Indian palaces at glowing golden sunset, coral pink bougainvillea spilling down from the arch, stone balustrade. Tall full length couple in lower center. Luminous elegant detailed hand painted watercolour and gouache on warm ivory paper, fashion illustration meets Rajasthani miniature, muted sage and rose, fine gold details. No writing or borders.





## Hero layers
- public/assets/lake-palace.jpeg — supplied palace photo (images (1).jpeg), 480 × 640.
- public/assets/couple-cutout.webp — transparent foreground from vows.webp, isolated using built-in imagegen and optimized with Sharp. Prompt: Background removal only. Extract ONLY the existing illustrated Indian bride and groom seen from behind holding hands as one transparent cutout. Preserve their exact pose, proportions, hand placement, intricate red and gold embroidery, ivory turban, trailing bridal veil all the way to lower left, shoes, and original painted style. Remove every bit of scenery, sky, palace, lake, arch, floor, plants, railing and shadows, including through the gaps between their bodies. Real transparent alpha. Tight portrait crop around complete pair. No new objects.
Hero carousel scene-mandap.webp, scene-lawn.webp, scene-veil.webp and scene-dinner.webp are AI-generated editorial wedding scenes, not records of the actual event. The fifth slide uses the palace and couple layers.
