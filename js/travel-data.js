/* ============================================================
   travel-data.js — every pin on the travel map lives here.

   To add a place, copy the template at the bottom into the list.
   The map, the sidebar list, the filter chips and the counters all
   rebuild themselves from this array. Nothing else to touch.

   FIELDS
     name    – city or place name
     country – drives the "countries" counter, so keep it consistent
     coords  – [latitude, longitude]  (right-click a spot in Google Maps
               and the first line of the menu is exactly this pair)
     year    – a label, so "2024" or "2024 —" both work
     kind    – "home" | "study" | "compete" | "explore"
     blurb   – a sentence or two, shown in the popup and the list
     photo   – path to an image, or "" for none
     focus   – optional: which part of the photo the card shows, as a CSS
               object-position ('50% 0%' = top, '50% 100%' = bottom)
     vlog    – { label: "...", url: "https://..." } or null
   ============================================================ */

var TRAVEL_PLACES = [

  {
    name: 'Hsinchu', country: 'Taiwan',
    coords: [24.8138, 120.9675],
    year: 'home', kind: 'home',
    blurb: 'Home sweet home. Born and raised here, until I left at 18.',
    photo: 'assets/img/travel/hsinchu.jpg', focus: '50% 25%', vlog: null
  },
  {
    name: 'Singapore', country: 'Singapore',
    coords: [1.3521, 103.8198],
    year: '2024 —', kind: 'study',
    blurb: 'NTU. Four years of Electrical & Electronic Engineering',
    photo: 'assets/img/travel/singapore.jpg', vlog: null
  },
  {
    name: 'Milan', country: 'Italy',
    coords: [45.4642, 9.1900],
    year: 'Mar 2023', kind: 'explore',
    blurb: 'Representing Taiwan in the internation Science Fair, FAST 2023.',
    photo: 'assets/img/travel/milan.jpg', vlog: null
  },
  {
    name: 'London', country: 'United Kingdom',
    coords: [51.5074, -0.1278],
    year: 'May 2024', kind: 'explore',
    blurb: 'First solo trip abroad when I was 17.',
    photo: 'assets/img/travel/london.jpg', vlog: null
  },
  {
    name: 'Shanghai', country: 'China',
    coords: [31.2304, 121.4737],
    year: 'Jun 2024', kind: 'explore',
    blurb: 'A sweet family trip to celebrate my sister\'s graduation',
    photo: 'assets/img/travel/shanghai.jpg', focus: '50% 30%', vlog: null
  },
  {
    name: 'Tokyo', country: 'Japan',
    coords: [35.6762, 139.6503],
    year: 'Dec 2024', kind: 'explore',
    blurb: 'Been to Tokyo so many times, but it never gets old.',
    photo: 'assets/img/travel/tokyo.jpg', vlog: null
  },
  {
    name: 'Niigata', country: 'Japan',
    coords: [37.9026, 139.0235],
    year: 'Dec 2024', kind: 'explore',
    blurb: 'Mentoring high school students in self-development and English communication',
    photo: 'assets/img/travel/niigata.jpg', vlog: null
  },
  {
    name: 'Los Angeles', country: 'United States',
    coords: [34.0522, -118.2437],
    year: 'Jul 2025', kind: 'explore',
    blurb: 'Traveled halfway to live with my sister for a month',
    photo: 'assets/img/travel/losangeles.jpg', vlog: null
  },
  {
    name: 'Penang', country: 'Malaysia',
    coords: [5.4141, 100.3288],
    year: 'Oct 2025', kind: 'explore',
    blurb: 'Stayed less than 48 hours, but it was enough to try the famous Penang street food.',
    photo: 'assets/img/travel/penang.jpg', focus: '50% 85%', vlog: null
  },
  {
    name: 'Incheon', country: 'South Korea',
    coords: [37.4563, 126.7052],
    year: 'Nov 2025', kind: 'compete',
    blurb: 'ICCAS 2025 and our first international competition',
    photo: 'assets/img/travel/seoul.jpg', vlog: null
  },
  {
    name: 'Bangkok', country: 'Thailand',
    coords: [13.7563, 100.5018],
    year: 'Dec 2025', kind: 'explore',
    blurb: 'Spending Christmas with my friend and sweating through the heat of Bangkok.',
    photo: 'assets/img/travel/bangkok.jpg', vlog: null
  },
  {
    // TODO: confirm the city — filed from an elephant-sanctuary photograph.
    name: 'Chiang Mai', country: 'Thailand',
    coords: [18.7883, 98.9853],
    year: 'Mar 2026', kind: 'explore',
    blurb: 'A trip with my mom, a short break in the recess week',
    photo: 'assets/img/travel/chiangmai.jpg', vlog: null
  },
  {
    name: 'Istanbul', country: 'Turkey',
    coords: [41.0082, 28.9784],
    year: 'May 2026', kind: 'explore',
    blurb: 'A free daytrip thanks to the Turkish Airlines.',
    photo: 'assets/img/travel/istanbul.jpg', focus: '50% 100%', vlog: null
  },
  {
    name: 'Page, Arizona', country: 'United States',
    coords: [36.8791, -111.5104],
    year: 'Jun 2026', kind: 'explore',
    blurb: 'One of the amazing stops in our road trip.',
    photo: 'assets/img/travel/page.jpg', vlog: null
  },
  {
    name: 'Fukuoka', country: 'Japan',
    coords: [33.6489, 130.1897],
    year: 'Jul 2026', kind: 'explore',
    blurb: 'First time to travel abroad with my high school friends after graduation.',
    photo: 'assets/img/travel/itoshima.jpg', vlog: null
  },
  {
    name: 'Vienna', country: 'Austria',
    coords: [48.2085, 16.3721],
    year: 'Jul 2026', kind: 'explore',
    blurb: 'Competing at ICRA 2026 and made many international friends with the same interests.',
    photo: 'assets/img/travel/vienna.jpg', focus: '50% 0%', vlog: null
  },
  {
    name: 'Busan', country: 'South Korea',
    coords: [35.1690, 129.1360],
    year: 'Aug 2026', kind: 'compete',
    blurb: 'IFAC 2026 Roboracer Autonomous Racing Competition at BEXCO.',
    photo: 'assets/img/travel/busan.jpg', vlog: null
  }

  /* ---------- TEMPLATE — copy me ----------
  ,{
    name: 'Kyoto', country: 'Japan',
    coords: [35.0116, 135.7681],
    year: '2027', kind: 'explore',
    blurb: 'One sentence about what this place was.',
    photo: 'assets/img/travel/kyoto.jpg',
    vlog: { label: 'Watch the vlog', url: 'https://...' }
  }
  ----------------------------------------- */
];

/* Category labels and colours used by the map, the chips and the legend. */
var TRAVEL_KINDS = {
  home:    { label: 'Home',      color: '#B4512A' },
  study:   { label: 'Studying',  color: '#C98A3C' },
  compete: { label: 'Competing', color: '#5C6268' },
  explore: { label: 'Exploring', color: '#8A7C6E' }
};
