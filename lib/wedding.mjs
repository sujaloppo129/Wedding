// EDITABLE SETTINGS · media, guest contacts and approved public URL
export const licensedAudio = '' // Optional approved local audio basename, including extension
export const photoDescriptions = {} // Keys match approved basenames. Values are plain text (English|Gujarati|Hindi).
// Add approved WebP basenames (without extensions) to this list after copying files to assets/.
export const approved = new Set([])
// Use verified international numbers, digits only. Leave unapproved fields blank.
export const hospitality = ''
export const validPhone = (n) => /^[1-9]\d{7,14}$/.test(n)
export const invitationURL = '' // Approved public HTTPS link only. Never share the private preview URL.
export function publicURL() {
  try {
    const url = new URL(invitationURL)
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : ''
  } catch {
    return ''
  }
}
export const pad = (n) => String(n).padStart(2, '0')
export const photo = (id, fallback) => '/assets/' + (approved.has(id) ? id : fallback) + '.webp'
export const artDescriptions = {
  palace:
    'Pink flowers framing lakeside palaces and their reflections|ગુલાબી ફૂલો અને તળાવમાં મહેલોનાં પ્રતિબિંબ|गुलाबी फूल और झील में महलों की परछाइयाँ',
  vows: 'A bride in red and a groom in ivory holding hands beneath a floral arch|ફૂલની કમાન નીચે હાથમાં હાથ લઈને ઊભેલાં વર અને કન્યા|फूलों की मेहराब के नीचे हाथ थामे दूल्हा और दुल्हन',
  envelope:
    'Burgundy envelope with gold floral details and an A and K seal|સોનેરી ફૂલો અને એ તથા કેની મહોરવાળું કવર|सुनहरे फूलों और ए व के की मुहर वाला लिफ़ाफ़ा',
}
// OUR STORY · day, month, year, photo basename, heading, supplied memory
export const memories = [
  [
    12,
    8,
    2021,
    'first-meeting',
    'The First Hello|પહેલી મુલાકાત|पहली मुलाकात',
    "We met at a mutual friend's birthday celebration. A simple conversation turned into the beginning of something neither of us expected.|એક મિત્રના જન્મદિવસે અમે મળ્યાં. એક સામાન્ય વાતચીતથી એવી શરૂઆત થઈ જેની અમને બંનેને અપેક્ષા નહોતી.|हम एक दोस्त के जन्मदिन पर मिले। एक छोटी सी बातचीत से कुछ ऐसा शुरू हुआ जिसकी हम दोनों ने कल्पना भी नहीं की थी।",
  ],
  [
    14,
    2,
    2022,
    'first-date',
    'Our First Date|અમારી પહેલી ડેટ|हमारी पहली डेट',
    'Coffee, endless conversations, nervous smiles, and a sunset we never wanted to end.|કોફી, અઢળક વાતો, શરમાળ સ્મિત અને એક એવો સૂર્યાસ્ત જે ક્યારેય પૂરો ન થાય એવું અમે ઇચ્છતાં હતાં.|कॉफ़ी, अनगिनत बातें, झिझक भरी मुस्कान और एक सूर्यास्त जिसे हम कभी खत्म नहीं होने देना चाहते थे।',
  ],
  [
    23,
    12,
    2023,
    'udaipur-trip',
    'Our First Adventure|અમારો પહેલો પ્રવાસ|हमारा पहला सफ़र',
    'A spontaneous trip to Udaipur gave us memories, countless photographs, and a thousand reasons to travel together forever.|અચાનક નક્કી થયેલી ઉદયપુરની સફરે અમને યાદો, અસંખ્ય તસવીરો અને જીવનભર સાથે ફરવાનાં હજાર કારણો આપ્યાં.|अचानक बनी उदयपुर की यात्रा ने हमें यादें, अनगिनत तस्वीरें और ज़िंदगी भर साथ घूमने के हज़ार बहाने दिए।',
  ],
  [
    18,
    10,
    2025,
    'proposal',
    'The Proposal|લગ્નનો પ્રસ્તાવ|शादी का प्रस्ताव',
    'Under a sky full of stars, Aarav got down on one knee. With happy tears and the biggest smile, Kiara said yes.|તારાઓથી ભરેલા આકાશ નીચે આરવે એક ઘૂંટણ પર બેસીને પ્રસ્તાવ મૂક્યો. આંખોમાં હર્ષનાં આંસુ અને ચહેરા પર સ્મિત સાથે કિયારાએ હા પાડી.|तारों भरे आसमान के नीचे आरव ने एक घुटने पर बैठकर शादी का प्रस्ताव रखा। आँखों में खुशी के आँसू और चेहरे पर बड़ी सी मुस्कान लिए कियारा ने हाँ कहा।',
  ],
  [
    10,
    5,
    2026,
    'engagement',
    'The Engagement|સગાઈ|सगाई',
    'Surrounded by our favourite people, we exchanged rings and promised each other a lifetime of love.|અમારાં પ્રિયજનોની વચ્ચે અમે વીંટી પહેરાવી અને જીવનભર પ્રેમનું વચન આપ્યું.|अपनों के बीच हमने अंगूठियाँ पहनाईं और उम्र भर प्यार निभाने का वादा किया।',
  ],
  [
    14,
    2,
    2027,
    'hero-couple',
    'Our Forever Begins|જીવનભરનો સાથ|जीवन भर का साथ',
    'Six years of friendship, laughter, adventures, and love bring us to the beginning of our forever.|છ વર્ષની મિત્રતા, હાસ્ય, સાહસ અને પ્રેમ પછી અમારા સહજીવનની શરૂઆત થાય છે.|छह साल की दोस्ती, हँसी, रोमांच और प्यार के बाद हमारे नए जीवन की शुरुआत होती है।',
  ],
]
// WEDDING SCHEDULE · February 2027 · day, start/end HHMM, function, venue,
// address, attire, theme, hex, optional approved Maps URL
export const events = [
  [
    11,
    '0900',
    '1200',
    'Ganesh Sthapana|ગણેશ સ્થાપના|गणेश स्थापना',
    'Mehta Residence',
    '24, Shantivan Bungalows, Satellite, Ahmedabad 380015',
    'Traditional Indian|પરંપરાગત ભારતીય|पारंपरिक भारतीय',
    'Saffron',
    'E89B3C',
  ],
  [
    11,
    '1600',
    '2000',
    'Mehendi|મહેંદી|मेहंदी',
    'The Mango Courtyard',
    'Sindhu Bhavan Road, Bodakdev, Ahmedabad 380054',
    'Boho Ethnic|બોહો એથનિક|बोहो एथनिक',
    'Olive Green',
    '87966B',
  ],
  [
    12,
    '1000',
    '1300',
    'Haldi|હલ્દી|हल्दी',
    'The Royal Aangan Gardens',
    'Thol Lake Road, Shilaj, Ahmedabad 380059',
    'Yellow & White|પીળો અને સફેદ|पीला और सफ़ेद',
    'Marigold',
    'F4C430',
  ],
  [
    12,
    '1900',
    '2330',
    'Sangeet|સંગીત|संगीत',
    'The Crystal Ballroom',
    'SG Highway, Thaltej, Ahmedabad 380054',
    'Indo-Western|ઇન્ડો-વેસ્ટર્ન|इंडो-वेस्टर्न',
    'Midnight Blue',
    '192A56',
  ],
  [
    13,
    '1900',
    '2330',
    'Cocktail Night|કોકટેલ નાઇટ|कॉकटेल नाइट',
    'The Moonlight Terrace',
    'Science City Road, Sola, Ahmedabad 380060',
    'Western Formal|વેસ્ટર્ન ફોર્મલ|वेस्टर्न फॉर्मल',
    'Champagne',
    'D4AF7A',
  ],
  [
    14,
    '1600',
    '1730',
    'Baraat|વરઘોડો|बारात',
    'Royal Palace Entrance',
    'Thol Lake Road, Shilaj, Ahmedabad 380059',
    'Royal Ethnic|રોયલ એથનિક|रॉयल एथनिक',
    'Burgundy',
    '800020',
  ],
  [
    14,
    '1800',
    '2230',
    'Wedding Ceremony|લગ્નવિધિ|विवाह समारोह',
    'The Royal Aangan Palace',
    'Near Thol Lake Road, Shilaj, Ahmedabad, Gujarat 380059, India',
    'Royal Traditional|શાહી પરંપરાગત|शाही पारंपरिक',
    'Ivory & Red',
    '9B2335',
  ],
  [
    15,
    '1900',
    '2300',
    'Reception|સ્વાગત સમારંભ|स्वागत समारोह',
    'The Grand Imperial',
    'Corporate Road, Prahlad Nagar, Ahmedabad 380015',
    'Elegant Formal|એલિગન્ટ ફોર્મલ|एलिगेंट फॉर्मल',
    'Rose Gold',
    'B76E79',
  ],
]
// All functions take place in Ahmedabad in February 2027 (Asia/Kolkata, UTC+05:30).
events.sort((a, b) => a[0] - b[0] || Number(a[1]) - Number(b[1]))
export const ceremony = events.find((e) => e[3].startsWith('Wedding Ceremony|'))

export const socialImage = ''
export const locales = ['en-IN', 'gu-IN', 'hi-IN']
export function language(index = 0) {
  const t = (value) => value.split('|')[index] || value.split('|')[0]
  const date = (day, month = 2, year = 2027) =>
    new Intl.DateTimeFormat(locales[index], {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(Date.UTC(year, month - 1, day)))
  const describe = (id, alt) => t(photoDescriptions[id] || artDescriptions[id] || alt)
  return { t, date, describe }
}
