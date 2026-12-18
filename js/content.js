/* =====================================================================
   HARSH ❤ JHANVI — all wedding content (Gujarati + English)
   Source of truth: the printed invitation card (assets/harsh-weds-jhanvi-card.pdf)
   Edit text here; the whole site re-renders from this file.
   ===================================================================== */

window.WEDDING = {
  /* ---------- Core facts ---------- */
  weddingISO: "2027-03-04T09:00:00+05:30",   // Hast Melap, used by the countdown
  timezone: "Asia/Kolkata",
  hosts: {
    phones: ["9898008525", "9998957516"],     // shown on the site (approved)
    rsvpWhatsApp: "919898008525"              // RSVP replies go to this WhatsApp number
  },

  /* ---------- Venues ---------- */
  venues: {
    hall: {
      gu: { label: "શુભ સ્થળ · ભોજન સમારંભ સ્થળ", name: "શ્રી સોરઠીયા પ્રજાપતિ વિકાસ મંડળ", address: "ને.હા. નં.૮, બજરંગ આશ્રમની પાસે, ઠક્કરબાપાનગર, અમદાવાદ." },
      en: { label: "Ceremony & Feast Venue", name: "Shri Sorathiya Prajapati Vikas Mandal", address: "N.H. No. 8, near Bajrang Ashram, Thakkarbapanagar, Ahmedabad." },
      mapQuery: "Shri Sorathiya Prajapati Vikas Mandal, Bajrang Ashram, Thakkarbapanagar, Ahmedabad",
      mapUrl: ""   // optional: paste an exact Google Maps share link to override the search
    },
    wadi: {
      gu: { label: "શુભ લગ્ન સ્થળ", name: "શ્રી સોરઠીયા પ્રજાપતિ વાડી", address: "જમનાવડ રોડ, ધોરાજી." },
      en: { label: "Wedding Venue", name: "Shri Sorathiya Prajapati Vadi", address: "Jamnavad Road, Dhoraji." },
      mapQuery: "Sorathiya Prajapati Vadi, Jamnavad Road, Dhoraji, Gujarat",
      mapUrl: ""
    },
    home: {
      gu: { label: "શુભ નિવાસ સ્થાન", name: "શ્રી બિપીનભાઈ મોહનભાઈ પાણખાણિયા", address: "એ-૭૦૪, સત્વશિવ ગોલ્ડ, વેદાન્ત સ્કુલ સામે, ખોડલપાર્ટી પ્લોટની પાછળ, ડી-માર્ટ રોડ, નિકોલ, અમદાવાદ-૩૮૨૩૫૦" },
      en: { label: "Family Residence", name: "Shri Bipinbhai Mohanbhai Pankhaniya", address: "A-704, Satvashiv Gold, Opp. Vedant School, Behind Khodal Party Plot, D-Mart Road, Nikol, Ahmedabad-382350" },
      mapQuery: "Satvashiv Gold, D-Mart Road, Nikol, Ahmedabad 382350",
      mapUrl: ""
    }
  },

  /* ---------- Functions (every function on the card) ---------- */
  days: [
    {
      date: "2027-03-02",
      gu: { weekday: "મંગળવાર", day: "૨", month: "માર્ચ", year: "૨૦૨૭" },
      en: { weekday: "Tuesday", day: "2", month: "March", year: "2027" },
      events: [
        { id: "sanji", time: "17:30", venue: "hall", icon: "songs",
          gu: { name: "સાંજીના ગીત", time: "સાંજે ૫-૩૦ કલાકે", desc: "લગ્નગીતો અને મંગળ ગીતોની સુરીલી સાંજ." },
          en: { name: "Sanji na Geet", sub: "Evening of Wedding Songs", time: "5:30 PM", desc: "An evening of traditional Gujarati wedding songs." } },
        { id: "dandiya", time: "20:00", venue: "hall", icon: "dandiya",
          gu: { name: "દાંડીયા રાસ", time: "સાંજે ૮ કલાકે", desc: "ઢોલના તાલે રંગબેરંગી રાસ-ગરબા." },
          en: { name: "Dandiya Raas", sub: "Folk Dance Night", time: "8:00 PM", desc: "Raas-garba to the beat of the dhol." } }
      ]
    },
    {
      date: "2027-03-03",
      gu: { weekday: "બુધવાર", day: "૩", month: "માર્ચ", year: "૨૦૨૭" },
      en: { weekday: "Wednesday", day: "3", month: "March", year: "2027" },
      events: [
        { id: "mandap", time: "09:00", venue: "hall", icon: "mandap",
          gu: { name: "મંડપમુહુર્ત", time: "સવારે ૯-૦૦ કલાકે", desc: "શુભ મુહૂર્તે મંડપ રોપણ." },
          en: { name: "Mandap Muhurat", sub: "Auspicious Mandap Ceremony", time: "9:00 AM", desc: "Raising the wedding mandap at the auspicious hour." } },
        { id: "mameru", time: "10:00", venue: "hall", icon: "mameru",
          gu: { name: "મામેરુ", time: "સવારે ૧૦-૦૦ કલાકે", desc: "મોસાળ પક્ષ તરફથી રૂડું મામેરુ." },
          en: { name: "Mameru", sub: "Blessings from the Maternal Family", time: "10:00 AM", desc: "The maternal family's traditional gifts and blessings." } },
        { id: "bhojan", time: "11:30", venue: "hall", icon: "bhojan",
          gu: { name: "ભોજન સમારંભ", time: "બપોરે ૧૧-૩૦ કલાકે", desc: "સ્નેહીજનો સાથે પ્રીતિભોજન." },
          en: { name: "Bhojan Samarambh", sub: "Wedding Feast", time: "11:30 AM", desc: "A festive meal with family and friends." } },
        { id: "jaan", time: "21:30", venue: "hall", icon: "jaan",
          gu: { name: "જાન પ્રસ્થાન", time: "રાત્રે ૯-૩૦ કલાકે", desc: "વરરાજાની જાનનું ધોરાજી તરફ પ્રસ્થાન." },
          en: { name: "Jaan Prasthan", sub: "Departure of the Baraat", time: "9:30 PM", desc: "The groom's wedding procession departs for Dhoraji." } }
      ]
    },
    {
      date: "2027-03-04",
      gu: { weekday: "ગુરુવાર", day: "૪", month: "માર્ચ", year: "૨૦૨૭" },
      en: { weekday: "Thursday", day: "4", month: "March", year: "2027" },
      events: [
        { id: "hastmelap", time: "09:00", venue: "wadi", icon: "hastmelap", feature: true,
          gu: { name: "હસ્ત મેળાપ", time: "સવારે ૯-૦૦ કલાકે", desc: "સંવત ૨૦૮૩ મહાવદ-૧૧ ના શુભ દિને શુભ લગ્ન." },
          en: { name: "Hast Melap", sub: "The Wedding Ceremony", time: "9:00 AM", desc: "The sacred union, on Samvat 2083 Maha Vad 11." } }
      ]
    }
  ],

  /* ---------- Family (from the card) ---------- */
  family: {
    nimantrak: {
      gu: ["શ્રી બિપીનભાઈ મોહનભાઈ પાણખાણિયા", "અ.સૌ. પદ્માબેન બિપીનભાઈ પાણખાણિયા"],
      en: ["Shri Bipinbhai Mohanbhai Pankhaniya", "A.Sau. Padmaben Bipinbhai Pankhaniya"]
    },
    snehadhin: {
      gu: [
        ["સ્વ. કાનજીભાઈ રણછોડભાઈ પાણખાણિયા", "સ્વ. કડવીબેન કાનજીભાઈ પાણખાણિયા"],
        ["સ્વ. કરશનભાઈ રણછોડભાઈ પાણખાણિયા", "સ્વ. મોંઘીબેન કરશનભાઈ પાણખાણિયા"],
        ["સ્વ. મોહનભાઈ કાનજીભાઈ પાણખાણિયા", "સ્વ. રંભાબેન મોહનભાઈ પાણખાણિયા"],
        ["શ્રી ભીખુભાઈ કરશનભાઈ પાણખાણિયા", "અ.સૌ. હંસાબેન ભીખુભાઈ પાણખાણિયા"],
        ["શ્રી લાધાભાઈ કાનજીભાઈ પાણખાણિયા", "અ.સૌ. હિરાબેન લાધાભાઈ પાણખાણિયા"],
        ["શ્રી વલ્લભભાઈ કાનજીભાઈ પાણખાણિયા", "અ.સૌ. વિજયાબેન વલ્લભભાઈ પાણખાણિયા"],
        ["શ્રી બાબુભાઈ કાનજીભાઈ પાણખાણિયા", "સ્વ. મંજુબેન બાબુભાઈ પાણખાણિયા"],
        ["શ્રી ધનજીભાઈ કાનજીભાઈ પાણખાણિયા", "અ.સૌ. દક્ષાબેન ધનજીભાઈ પાણખાણિયા"],
        ["શ્રી બિપીનભાઈ મોહનભાઈ પાણખાણિયા", "અ.સૌ. પદ્માબેન બિપીનભાઈ પાણખાણિયા"],
        ["શ્રી દિનેશભાઈ મોહનભાઈ પાણખાણિયા", "અ.સૌ. રેખાબેન દિનેશભાઈ પાણખાણિયા"],
        ["શ્રી કમલેશભાઈ મોહનભાઈ પાણખાણિયા", "અ.સૌ. જયશ્રીબેન કમલેશભાઈ પાણખાણિયા"],
        ["શ્રી મુકેશભાઈ મોહનભાઈ પાણખાણિયા", "અ.સૌ. હિરલબેન મુકેશભાઈ પાણખાણિયા"],
        ["શ્રી ઉમેશભાઈ વલ્લભભાઈ પાણખાણિયા", "અ.સૌ. પાયલબેન ઉમેશભાઈ પાણખાણિયા"],
        ["શ્રી જીગ્નેશભાઈ ધનજીભાઈ પાણખાણિયા", "અ.સૌ. જયશ્રીબેન જીગ્નેશભાઈ પાણખાણિયા"],
        ["શ્રી અશ્વિનભાઈ વલ્લભભાઈ પાણખાણિયા", "અ.સૌ. રીન્કલબેન અશ્વિનભાઈ પાણખાણિયા"]
      ],
      en: [
        ["Late Kanjibhai Ranchhodbhai Pankhaniya", "Late Kadviben Kanjibhai Pankhaniya"],
        ["Late Karshanbhai Ranchhodbhai Pankhaniya", "Late Monghiben Karshanbhai Pankhaniya"],
        ["Late Mohanbhai Kanjibhai Pankhaniya", "Late Rambhaben Mohanbhai Pankhaniya"],
        ["Shri Bhikhubhai Karshanbhai Pankhaniya", "A.Sau. Hansaben Bhikhubhai Pankhaniya"],
        ["Shri Ladhabhai Kanjibhai Pankhaniya", "A.Sau. Hiraben Ladhabhai Pankhaniya"],
        ["Shri Vallabhbhai Kanjibhai Pankhaniya", "A.Sau. Vijayaben Vallabhbhai Pankhaniya"],
        ["Shri Babubhai Kanjibhai Pankhaniya", "Late Manjuben Babubhai Pankhaniya"],
        ["Shri Dhanjibhai Kanjibhai Pankhaniya", "A.Sau. Dakshaben Dhanjibhai Pankhaniya"],
        ["Shri Bipinbhai Mohanbhai Pankhaniya", "A.Sau. Padmaben Bipinbhai Pankhaniya"],
        ["Shri Dineshbhai Mohanbhai Pankhaniya", "A.Sau. Rekhaben Dineshbhai Pankhaniya"],
        ["Shri Kamleshbhai Mohanbhai Pankhaniya", "A.Sau. Jayshreeben Kamleshbhai Pankhaniya"],
        ["Shri Mukeshbhai Mohanbhai Pankhaniya", "A.Sau. Hiralben Mukeshbhai Pankhaniya"],
        ["Shri Umeshbhai Vallabhbhai Pankhaniya", "A.Sau. Payalben Umeshbhai Pankhaniya"],
        ["Shri Jigneshbhai Dhanjibhai Pankhaniya", "A.Sau. Jayshreeben Jigneshbhai Pankhaniya"],
        ["Shri Ashwinbhai Vallabhbhai Pankhaniya", "A.Sau. Rinkalben Ashwinbhai Pankhaniya"]
      ]
    },
    mameru: {
      gu: [["શ્રી જેન્તિભાઈ કરશનભાઈ કુકડીયા", "અ.સૌ. જયાબેન જેન્તિભાઈ કુકડીયા"], ["શ્રી ભીખુભાઈ કરશનભાઈ કુકડીયા", "અ.સૌ. નીતાબેન ભીખુભાઈ કુકડીયા"]],
      en: [["Shri Jentibhai Karshanbhai Kukadiya", "A.Sau. Jayaben Jentibhai Kukadiya"], ["Shri Bhikhubhai Karshanbhai Kukadiya", "A.Sau. Nitaben Bhikhubhai Kukadiya"]]
    },
    faiFuva: {
      gu: [["શ્રી હસમુખભાઈ અરજનભાઈ ચાવડા", "અ.સૌ. હંસાબેન હસમુખભાઈ ચાવડા"], ["શ્રી દિલીપભાઈ દામજીભાઈ ગઢીયા", "અ.સૌ. કીરણબેન દિલીપભાઈ ગઢીયા"]],
      en: [["Shri Hasmukhbhai Arjanbhai Chavda", "A.Sau. Hansaben Hasmukhbhai Chavda"], ["Shri Dilipbhai Damjibhai Gadhiya", "A.Sau. Kiranben Dilipbhai Gadhiya"]]
    },
    darshan: {
      gu: ["શ્રી ભગવાનભાઈ લાધાભાઈ પાણખાણિયા", "શ્રી હિતેશભાઈ લાધાભાઈ પાણખાણિયા", "શ્રી ધવલભાઈ વલ્લભભાઈ પાણખાણિયા", "શ્રી મનોજભાઈ બાબુભાઈ પાણખાણિયા",
           "શ્રી વિવેક દિનેશભાઈ પાણખાણિયા", "શ્રી કૃણાલ કમલેશભાઈ પાણખાણિયા", "શ્રી દેવ મુકેશભાઈ પાણખાણિયા", "કુ. નિશા, કુ. નિહારીકા, કુ. આયુષી"],
      en: ["Shri Bhagvanbhai Ladhabhai Pankhaniya", "Shri Hiteshbhai Ladhabhai Pankhaniya", "Shri Dhavalbhai Vallabhbhai Pankhaniya", "Shri Manojbhai Babubhai Pankhaniya",
           "Shri Vivek Dineshbhai Pankhaniya", "Shri Krunal Kamleshbhai Pankhaniya", "Shri Dev Mukeshbhai Pankhaniya", "Ku. Nisha, Ku. Niharika, Ku. Ayushi"]
    },
    jamai: {
      gu: [["શ્રી લકીરાજસિંહ જયેન્દ્રસિંહ રહેવર", "અ.સૌ. માનસીબેન લકીરાજસિંહ રહેવર"]],
      en: [["Shri Lakirajsinh Jayendrasinh Rahevar", "A.Sau. Mansiben Lakirajsinh Rahevar"]]
    },
    kalrav: {
      gu: { text: "કૃષ્ણ વિના વૃંદાવન સુનું, ખળખળતા નિર વિના નદીઓ સુની, કોયલના કલરવ વિના વનરાઈ સુની, મોરના ટહુકા વિના મેઘગર્જના સુની, તેવી જ રીતે આપના આગમન વિના અમારા અવસર સુના — મારા મામા / ભાઈના લગ્નમાં જલુલથી આવજો.",
            names: "શૌર્ય, આરાધ્યા, દેવ, દેવ, રૂદ્ર" },
      en: { text: "As Vrindavan is empty without Krishna, rivers without their murmuring waters, the forest without the cuckoo's song, and the monsoon thunder without the peacock's call — so too our celebration is empty without you. Please do come to my Mama's / brother's wedding!",
            names: "Shaurya, Aradhya, Dev, Dev, Rudra" }
    }
  },

  /* ---------- Couple story (not in the card — add your own text to show this section) ---------- */
  story: [
    // { year: "2024", gu: { title: "", text: "" }, en: { title: "", text: "" }, photo: "media/photos/story-1.jpg" }
  ],

  /* =====================================================================
     DRESS CODE per function — ⚠ SUGGESTIONS, please replace with your final choices.
     palette: colour swatches (hex + name). Outfit photos are set in js/media.js → events.
     ===================================================================== */
  dress: {
    sanji: {
      palette: [["#f28c28", "ગલગોટા કેસરી", "Marigold"], ["#d6336c", "રાણી ગુલાબી", "Rani Pink"], ["#e8b923", "રાઈ પીળો", "Mustard"], ["#7a1f5c", "જાંબલી", "Plum"]],
      gu: { theme: "રંગીલું ગુજરાતી", men: "રંગીન કુર્તો અને નેહરુ જેકેટ, અથવા પરંપરાગત કેડિયું", women: "બાંધણી કે પટોળા સાડી, અથવા રંગબેરંગી ચણિયાચોળી", kids: "કુર્તો-પાયજામો / નાનકડી ઘાઘરી-ચોળી" },
      en: { theme: "Colourful Gujarati traditional", men: "A bright kurta with a Nehru jacket, or a traditional kediyu", women: "A bandhani or patola saree, or a colourful chaniya choli", kids: "Kurta-pyjama / a little ghagra-choli" }
    },
    dandiya: {
      palette: [["#c2185b", "કિરમજી", "Magenta"], ["#00897b", "મોરપીંછ", "Peacock Teal"], ["#1e3a8a", "રોયલ બ્લુ", "Royal Blue"], ["#f57c00", "કેસરી", "Saffron"]],
      gu: { theme: "નવરાત્રિના રંગ · આભલા ભરત", men: "આભલા ભરતનું કેડિયું અને ધોતી કે ચૂડીદાર", women: "આભલા ભરતવાળી ચણિયાચોળી અને ઓક્સિડાઇઝ્ડ ઘરેણાં", kids: "નાની ચણિયાચોળી / કેડિયું · રાસ માટે આરામદાયક પગરખાં" },
      en: { theme: "Navratri colours · mirror-work", men: "A mirror-work kediyu with dhoti or churidar", women: "A mirror-work chaniya choli with oxidised jewellery", kids: "Mini chaniya choli / kediyu · comfortable footwear for dancing" }
    },
    mandap: {
      palette: [["#f4c430", "હળદર પીળો", "Turmeric"], ["#6b8e23", "આંબાપાન લીલો", "Mango Leaf"], ["#fff5dc", "ક્રીમ", "Cream"], ["#e07a1f", "કેસર", "Kesar"]],
      gu: { theme: "હળદર અને આંબાપાન", men: "પીળો કે ક્રીમ કુર્તો-પાયજામો", women: "પીળી કે લીલી સાડી અથવા અનારકલી સૂટ", kids: "પીળો કુર્તો / ફ્રોક" },
      en: { theme: "Turmeric & mango leaf", men: "A yellow or cream kurta-pyjama", women: "A yellow or green saree, or an anarkali suit", kids: "A yellow kurta / frock" }
    },
    mameru: {
      palette: [["#e75480", "ગુલાબી", "Rose Pink"], ["#ffb38a", "પીચ", "Peach"], ["#c9a35c", "સોનેરી", "Gold"], ["#8e244d", "વાઇન", "Wine"]],
      gu: { theme: "શાહી ગુલાબી અને સોનું", men: "સિલ્ક કુર્તો અને ભરતકામવાળું જેકેટ", women: "રેશમી સાડી કે લહેંગો, પરંપરાગત ઘરેણાં", kids: "સિલ્ક કુર્તો / લહેંગા-ચોળી" },
      en: { theme: "Royal pink & gold", men: "A silk kurta with an embroidered jacket", women: "A silk saree or lehenga with traditional jewellery", kids: "Silk kurta / lehenga-choli" }
    },
    bhojan: {
      palette: [["#ff9933", "કેસરી", "Saffron"], ["#fdf1dc", "હાથીદાંત", "Ivory"], ["#98c9a3", "ફુદીનો", "Mint"], ["#b5651d", "તજ", "Cinnamon"]],
      gu: { theme: "ઉત્સવી પરંપરાગત", men: "આરામદાયક કુર્તો કે ઇન્ડો-વેસ્ટર્ન", women: "હળવી સાડી, કુર્તી કે સૂટ", kids: "આરામદાયક પરંપરાગત પોશાક" },
      en: { theme: "Festive & comfortable ethnic", men: "A comfortable kurta or indo-western", women: "A light saree, kurti or suit", kids: "Comfortable traditional wear" }
    },
    jaan: {
      palette: [["#0b1d3a", "મધરાત વાદળી", "Midnight Blue"], ["#7b1e2b", "મરૂન", "Maroon"], ["#d4af37", "સોનેરી", "Gold"], ["#f8f1e4", "આઇવરી", "Ivory"]],
      gu: { theme: "શાહી બારાત", men: "શેરવાની કે જોધપુરી બંધગળા સાથે સાફો", women: "ભારે લહેંગો કે સાડી, સોનાના ઘરેણાં", kids: "નાની શેરવાની / લહેંગો" },
      en: { theme: "The royal baraat", men: "A sherwani or Jodhpuri bandhgala with a safa", women: "A rich lehenga or saree with gold jewellery", kids: "Mini sherwani / lehenga" }
    },
    hastmelap: {
      palette: [["#b3001b", "સિંદૂરી લાલ", "Sindoor Red"], ["#d4af37", "સોનેરી", "Gold"], ["#f8f1e4", "આઇવરી", "Ivory"], ["#5a1420", "મરૂન", "Maroon"]],
      gu: { theme: "પરંપરાગત લગ્ન પોશાક", men: "શેરવાની, કુર્તો-ધોતી અથવા બંધગળા, સાફા સાથે", women: "બનારસી / રેશમી સાડી અથવા લહેંગો", kids: "પરંપરાગત શેરવાની / ચણિયાચોળી" },
      en: { theme: "Traditional wedding attire", men: "A sherwani, kurta-dhoti or bandhgala with a safa", women: "A Banarasi / silk saree or lehenga", kids: "Traditional sherwani / chaniya choli" }
    }
  },

  /* Short mood line shown on each function's chapter */
  moods: {
    sanji:     { gu: "ઢોલકના તાલે, લગ્નગીતોની સુરીલી સાંજ", en: "Where the dholak meets the dusk" },
    dandiya:   { gu: "આભલાના ઝગમગાટ વચ્ચે રાસની રમઝટ", en: "Mirrors, music and a night of raas" },
    mandap:    { gu: "આંબાપાનના તોરણ અને શુભ મુહૂર્ત", en: "Mango leaves, turmeric and an auspicious hour" },
    mameru:    { gu: "મોસાળના પ્રેમનો શાહી ઉપહાર", en: "The maternal family's royal blessing" },
    bhojan:    { gu: "સ્વાદ, સ્નેહ અને સંગાથ", en: "Flavour, family and togetherness" },
    jaan:      { gu: "તારાઓ નીચે વરરાજાની સવારી", en: "The groom rides out beneath the stars" },
    hastmelap: { gu: "બે હાથ, એક જીવન, સાત જન્મનો સાથ", en: "Two hands, one life, seven lifetimes" }
  }
};

/* =====================================================================
   UI text (headings, buttons, personalised greetings)
   {name} is replaced with the guest name exactly as written in the Excel.
   ===================================================================== */
window.I18N = {
  gu: {
    langName: "ગુજરાતી",
    invocations: ["॥ શ્રી હરસિદ્ધિમાતાય નમઃ ॥", "॥ શ્રી ગણેશાય નમઃ ॥", "॥ શ્રી સુરાપુરાદાદા ॥"],
    shloka: "વક્રતુંડ મહાકાય સૂર્યકોટિ સમપ્રભ । નિર્વિઘ્નં કુરુ મે દેવ સર્વકાર્યેષુ સર્વદા ॥",
    groom: "હર્ષ", bride: "જાન્હવી", groomFull: "ચિ. હર્ષ", brideFull: "ચિ. જાન્હવી",
    tagline: "સદાય સાથે — પ્રેમનો ઉત્સવ",
    shubhVivah: "શુભ વિવાહ",
    dateLong: "ગુરુવાર, ૪ માર્ચ ૨૦૨૭",
    tithi: "સંવત ૨૦૮૩ · મહાવદ-૧૧",
    enter: "આમંત્રણ ખોલો",
    tapToOpen: "આમંત્રણ ખોલવા માટે સ્પર્શ કરો",
    genericGreeting: "સ્નેહી સ્વજન શ્રી,",
    greet: {
      individual: "સ્નેહી સ્વજન {name},",
      couple: "સ્નેહી સ્વજન {name},",
      family: "સ્નેહી સ્વજન {name} તથા પરિવાર,"
    },
    personal: {
      individual: "આપશ્રીને હર્ષ અને જાન્હવીના શુભ લગ્ન પ્રસંગે અંગત રીતે ભાવભર્યું આમંત્રણ છે.",
      couple: "આપ બંનેને હર્ષ અને જાન્હવીના શુભ લગ્ન પ્રસંગે પધારવા ભાવભર્યું આમંત્રણ છે.",
      family: "આપને સહકુટુંબ હર્ષ અને જાન્હવીના શુભ લગ્ન પ્રસંગે પધારવા ભાવભર્યું આમંત્રણ છે.",
      closing: "આપની હાજરીથી અમારો આનંદ અનેકગણો વધી જશે."
    },
    inviteBadge: { individual: "આપશ્રી", couple: "આપ બંને", family: "સહકુટુંબ" },
    nav: { invite: "આમંત્રણ", events: "પ્રસંગો", venues: "સ્થળ", gallery: "તસવીરો", family: "પરિવાર", rsvp: "હાજરી" },
    countdownTitle: "શુભ ઘડીને બાકી",
    units: { d: "દિવસ", h: "કલાક", m: "મિનિટ", s: "સેકન્ડ" },
    married: "શુભ લગ્ન સંપન્ન — આપના આશીર્વાદ બદલ આભાર!",
    letterTitle: "॥ શ્રી ૧ ॥",
    letter: [
      "સહર્ષ ખુશાલી સાથે જણાવવાનું કે અમારા કુળદેવી શ્રી હરસિદ્ધિ માતાજી તથા સુરાપુરા દાદાની અસીમ કૃપાથી અમારે આંગણે આનંદનો અવસર છે, ટોડલીએ આસોપાલવના રૂડા તોરણીયા બંધાય છે, મંગળ ગીતો ગવાય છે,",
      "મુળ મેખડી હાલ (અમદાવાદ) નિવાસી અ.સૌ. પદ્માબેન અને શ્રી બિપીનભાઈ મોહનભાઈ પાણખાણિયાના સુપુત્ર",
      "હાલ જમનાવડ, ધોરાજી નિવાસી અ.સૌ. વિજયાબેન તથા શ્રી ભુપતભાઈ વિરજીભાઈ કોરીયાની સુપુત્રી",
      "સાથે સંવત ૨૦૮૩ મહાવદ-૧૧, તા. ૪-૦૩-૨૦૨૭, ગુરુવારનાં શુભ દિને નિરધાર્યા છે.",
      "તો આ શુભ પ્રસંગે નવદંપતિને આશીર્વાદ આપવા પધારી શોભામાં અભિવૃદ્ધિ કરશોજી."
    ],
    naShubhLagna: "ના શુભ લગ્ન",
    heroHosts: "અ.સૌ. પદ્માબેન અને શ્રી બિપીનભાઈ મોહનભાઈ પાણખાણિયા",
    eventsTitle: "માંગલિક અવસરો",
    eventsSub: "ત્રણ દિવસનો આનંદ-ઉત્સવ",
    venueLbl: "સ્થળ",
    addCal: "કેલેન્ડરમાં ઉમેરો",
    directions: "રસ્તો જુઓ",
    allCal: "બધા પ્રસંગો કેલેન્ડરમાં (.ics)",
    venuesTitle: "શુભ સ્થળ",
    venuesSub: "નકશા પર રસ્તો જુઓ",
    venueUsedFor: { hall: "૨ અને ૩ માર્ચના પ્રસંગો તથા ભોજન સમારંભ", wadi: "હસ્ત મેળાપ · ૪ માર્ચ", home: "નિવાસ સ્થાન" },
    getDirections: "Google Maps માં ખોલો",
    galleryTitle: "અમારી યાદગાર ક્ષણો",
    gallerySub: "પ્રી-વેડિંગ ફોટોગ્રાફી",
    galleryEmpty: "પ્રી-વેડિંગ તસવીરો ટૂંક સમયમાં…",
    videoTitle: "અમારી ફિલ્મ",
    storyTitle: "અમારી કહાની",
    familyTitle: "પરિવાર",
    familySub: "આપના સ્વાગત માટે આતુર",
    nimantrak: "નિમંત્રક",
    snehadhin: "સ્નેહાધિન",
    mameru: "રૂડા મામેરા શોભાવશે",
    faiFuva: "ફઈ ફુવા",
    darshan: "દર્શનાભિલાષી",
    jamai: "જમાઈ પક્ષ",
    kalrav: "સ્નેહભર્યો કલરવ",
    rsvpTitle: "આપની હાજરી જણાવો",
    rsvpSub: "આપનો જવાબ સીધો પરિવારને WhatsApp પર પહોંચશે",
    rsvpYes: "હા, હું આવીશ",
    rsvpNo: "માફ કરશો, આવી શકીશ નહીં",
    rsvpFamily: "સહકુટુંબ આવીશું",
    rsvpName: "આપનું નામ",
    rsvpCount: "કુલ વ્યક્તિઓ",
    rsvpWish: "નવદંપતિ માટે શુભેચ્છા (વૈકલ્પિક)",
    rsvpSend: "WhatsApp પર મોકલો",
    rsvpPick: "કૃપા કરી એક વિકલ્પ પસંદ કરો",
    rsvpNeedName: "કૃપા કરી આપનું નામ લખો",
    rsvpMsgHead: "હર્ષ ❤ જાન્હવી — હાજરીનો જવાબ",
    rsvpMsgName: "નામ", rsvpMsgAns: "જવાબ", rsvpMsgCount: "વ્યક્તિઓ", rsvpMsgWish: "શુભેચ્છા",
    shareTitle: "આમંત્રણ સાચવો અને મોકલો",
    shareWA: "WhatsApp પર મોકલો",
    copyLink: "લિંક કોપી કરો",
    copied: "લિંક કોપી થઈ ગઈ!",
    downloadCard: "મૂળ કંકોત્રી (PDF)",
    printInvite: "આમંત્રણ પ્રિન્ટ / PDF સાચવો",
    shareMsg: "હર્ષ ❤ જાન્હવીના શુભ લગ્નનું આમંત્રણ — ગુરુવાર, ૪ માર્ચ ૨૦૨૭",
    contact: "સંપર્ક",
    footerBless: "આપના આશીર્વાદ એ જ અમારી સૌથી મોટી ભેટ",
    music: "સંગીત", muteOn: "સંગીત ચાલુ કરો", muteOff: "સંગીત બંધ કરો",
    close: "બંધ કરો", prev: "પાછળ", next: "આગળ",
    /* cinematic redesign */
    openLead: "કુળદેવી શ્રી હરસિદ્ધિ માતાજીના આશીર્વાદ સાથે",
    openWeds: "ના શુભ લગ્ન",
    sealHint: "ઉપરના બટન પર ક્લિક કરીને આપનું આમંત્રણ જુઓ",
    heroKicker: "શુભ વિવાહ",
    storyKicker: "પ્રી-વેડિંગ",
    storyTitle2: "અમારી પ્રેમ કહાની",
    storyCaps: ["પહેલી મુલાકાત", "હાસ્ય અને વાતો", "સાથે સપનાં", "એક વચન", "સદાય સાથે", "નવી શરૂઆત"],
    saveDate: "તારીખ યાદ રાખજો",
    celebKicker: "સાત પ્રકરણ · ત્રણ દિવસ",
    chapter: "પ્રકરણ",
    dayWord: "દિવસ",
    dressTitle: "સૂચિત પોશાક",
    paletteTitle: "રંગ પેલેટ",
    men: "પુરુષો", women: "સ્ત્રીઓ", kids: "બાળકો",
    glanceTitle: "એક નજરે પોશાક",
    glanceSub: "દરેક પ્રસંગના રંગ",
    journeyKicker: "જાનની સફર",
    journeyTitle: "અમદાવાદથી ધોરાજી",
    cityA: "અમદાવાદ", cityB: "ધોરાજી",
    journeyNote: "૩ માર્ચ રાત્રે ૯:૩૦ જાન પ્રસ્થાન · ૪ માર્ચ સવારે ૯:૦૦ હસ્ત મેળાપ",
    momentsTitle: "યાદગાર ક્ષણો",
    blessingsTitle: "આશીર્વાદ સાથે",
    envelopeHint: "આપનો જવાબ",
    closingTitle: "આપની રાહ જોઈશું",
    closingSub: "આપના આગમનથી જ અમારો અવસર પૂર્ણ થશે",
    placeholderNote: ""
  },

  en: {
    langName: "English",
    invocations: ["॥ Shri Harsiddhi Mataya Namah ॥", "॥ Shri Ganeshaya Namah ॥", "॥ Shri Surapura Dada ॥"],
    shloka: "Vakratunda Mahakaya Suryakoti Samaprabha · Nirvighnam Kuru Me Deva Sarvakaryeshu Sarvada",
    groom: "Harsh", bride: "Jhanvi", groomFull: "Chi. Harsh", brideFull: "Chi. Jhanvi",
    tagline: "Together Forever — A Celebration of Love",
    shubhVivah: "Shubh Vivah",
    dateLong: "Thursday, 4 March 2027",
    tithi: "Samvat 2083 · Maha Vad 11",
    enter: "Open Invitation",
    tapToOpen: "Tap to open your invitation",
    genericGreeting: "Dear beloved family and friends,",
    greet: {
      individual: "Dear {name},",
      couple: "Dear {name},",
      family: "Dear {name} and Family,"
    },
    personal: {
      individual: "You are personally invited to celebrate the wedding of Harsh & Jhanvi with us.",
      couple: "With immense joy, we invite you both to celebrate the wedding of Harsh & Jhanvi.",
      family: "We cordially invite you and your family to join us in celebrating the wedding of Harsh & Jhanvi.",
      closing: "Your presence will make our celebration even more special."
    },
    inviteBadge: { individual: "Personally invited", couple: "You both", family: "With family" },
    nav: { invite: "Invitation", events: "Events", venues: "Venues", gallery: "Gallery", family: "Family", rsvp: "RSVP" },
    countdownTitle: "Counting down to the auspicious hour",
    units: { d: "Days", h: "Hours", m: "Minutes", s: "Seconds" },
    married: "Happily married — thank you for your blessings!",
    letterTitle: "॥ Shri 1 ॥",
    letter: [
      "With great joy we share that, by the boundless grace of our Kuldevi Shri Harsiddhi Mataji and Surapura Dada, an occasion of happiness has arrived at our home. Auspicious torans of ashopalav leaves adorn our doorway and songs of blessing fill the air.",
      "The wedding of the son of A.Sau. Padmaben and Shri Bipinbhai Mohanbhai Pankhaniya, originally of Mekhadi and presently residing in Ahmedabad,",
      "with the daughter of A.Sau. Vijayaben and Shri Bhupatbhai Virjibhai Koriya, presently residing in Jamnavad, Dhoraji,",
      "has been fixed for the auspicious day of Thursday, 4 March 2027 (Samvat 2083, Maha Vad 11).",
      "We humbly request you to grace the occasion with your presence and bless the newly-wed couple."
    ],
    naShubhLagna: "weds",
    heroHosts: "A.Sau. Padmaben & Shri Bipinbhai Mohanbhai Pankhaniya",
    eventsTitle: "Mangalik Avsaro",
    eventsSub: "Three days of celebration",
    venueLbl: "Venue",
    addCal: "Add to Google Calendar",
    directions: "Directions",
    allCal: "All events to calendar (.ics)",
    venuesTitle: "Venues",
    venuesSub: "Find your way to us",
    venueUsedFor: { hall: "All functions on 2 & 3 March and the wedding feast", wadi: "Hast Melap · 4 March", home: "Family residence" },
    getDirections: "Open in Google Maps",
    galleryTitle: "Moments Together",
    gallerySub: "Pre-wedding photography",
    galleryEmpty: "Pre-wedding photographs coming soon…",
    videoTitle: "Our Film",
    storyTitle: "Our Story",
    familyTitle: "With Love, The Family",
    familySub: "Eagerly awaiting your presence",
    nimantrak: "Nimantrak · Hosts",
    snehadhin: "Snehadhin · With Affection",
    mameru: "Mameru · Maternal Family",
    faiFuva: "Fai Fuva · Paternal Aunts & Uncles",
    darshan: "Darshanabhilashi · Eager to Welcome You",
    jamai: "Jamai Paksh",
    kalrav: "Snehbharyo Kalrav · A Little Note from the Children",
    rsvpTitle: "Will you join us?",
    rsvpSub: "Your reply goes straight to the family on WhatsApp",
    rsvpYes: "Yes, I will attend",
    rsvpNo: "Sorry, I cannot attend",
    rsvpFamily: "I will attend with family",
    rsvpName: "Your name",
    rsvpCount: "Number of attendees",
    rsvpWish: "Wishes for the couple (optional)",
    rsvpSend: "Send on WhatsApp",
    rsvpPick: "Please choose an option",
    rsvpNeedName: "Please enter your name",
    rsvpMsgHead: "Harsh ❤ Jhanvi — RSVP",
    rsvpMsgName: "Name", rsvpMsgAns: "Reply", rsvpMsgCount: "Attendees", rsvpMsgWish: "Wishes",
    shareTitle: "Save & Share",
    shareWA: "Share on WhatsApp",
    copyLink: "Copy link",
    copied: "Link copied!",
    downloadCard: "Original card (PDF)",
    printInvite: "Print / Save as PDF",
    shareMsg: "Invitation to the wedding of Harsh ❤ Jhanvi — Thursday, 4 March 2027",
    contact: "Contact",
    footerBless: "Your blessings are our greatest gift",
    music: "Music", muteOn: "Play music", muteOff: "Mute music",
    close: "Close", prev: "Previous", next: "Next",
    /* cinematic redesign */
    openLead: "With the blessings of Kuldevi Shri Harsiddhi Mataji",
    openWeds: "weds",
    sealHint: "Click the button above to see your invitation",
    heroKicker: "Shubh Vivah",
    storyKicker: "Pre-wedding",
    storyTitle2: "Our Love Story",
    storyCaps: ["The first hello", "Laughter & long talks", "Dreams together", "A promise", "Forever, together", "A new beginning"],
    saveDate: "Save the Date",
    celebKicker: "Seven chapters · Three days",
    chapter: "Chapter",
    dayWord: "Day",
    dressTitle: "Suggested attire",
    paletteTitle: "Colour palette",
    men: "Men", women: "Women", kids: "Children",
    glanceTitle: "Dress Code at a Glance",
    glanceSub: "The colours of every celebration",
    journeyKicker: "The baraat journey",
    journeyTitle: "Ahmedabad to Dhoraji",
    cityA: "Ahmedabad", cityB: "Dhoraji",
    journeyNote: "Jaan departs 3 March, 9:30 PM · Hast Melap 4 March, 9:00 AM",
    momentsTitle: "Moments",
    blessingsTitle: "With the Blessings of",
    envelopeHint: "Your reply",
    closingTitle: "We can't wait to celebrate with you",
    closingSub: "Our celebration is complete only with you",
    placeholderNote: ""
  }
};
