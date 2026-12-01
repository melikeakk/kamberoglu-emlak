// Emlak ofisi ayarları — başka bir emlakçı için sadece bu dosyayı değiştirmen yeterli.
const CLINIC = {
  name: "Kamberoğlu Emlak",
  fullName: "Kamberoğlu Emlak",
  phoneDisplay: "0532 735 08 41",
  phoneIntl: "905327350841",
  address: "Ümit Mah. 2513. Sk. Çamlıca Evleri Sitesi A1 Blok No:9/B, 06810 Çankaya / Ankara",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=39.8914414,32.7014285",
  reviewUrl: process.env.GOOGLE_REVIEW_URL || "",
  regions: ["Ümitköy", "Çayyolu", "Konutkent", "Yaşamkent", "Koru", "Alacaatlı"],
  // İlan platformlarındaki mağaza linkleri — ofisten alınıp buraya yazılmalı (index.html'deki LISTINGS ile aynı)
  listings: {
    sahibinden: process.env.SAHIBINDEN_URL || "",
    hepsiemlak: process.env.HEPSIEMLAK_URL || "",
    emlakjet: process.env.EMLAKJET_URL || "",
  },
  // 0=Pazar ... 6=Cumartesi → [açılış, kapanış] (Google Haritalar'dan; ofisle teyit et). Yarım saatler için 9.5 = 09:30
  hours: { 0: null, 1: [9.5, 18.5], 2: [9.5, 18.5], 3: [9.5, 18.5], 4: [9.5, 18.5], 5: [9.5, 18.5], 6: [10.5, 18.5] },
  breaks: [],
  slotStep: 30,
  minLeadMinutes: 90,
  maxDaysAhead: 30,
};

// Danışmanlar — her birinin kendi Google Takvim'i olur (isimler Google yorumlarından; ofisle teyit et)
const STAFF = [
  { id: "ergun", name: "Ergün Kamberoğlu", calendarEnv: "GOOGLE_CALENDAR_ID_ERGUN", services: "*" },
  { id: "suzan", name: "Suzan Hanım", calendarEnv: "GOOGLE_CALENDAR_ID_SUZAN", services: "*" },
];

// Randevu türleri
const TREATMENTS = {
  gosterim:  { name: "Yer gösterme (ev gezisi)", dur: 60 },
  degerleme: { name: "Ücretsiz değerleme ziyareti", dur: 60 },
  ofis:      { name: "Ofiste görüşme", dur: 30 },
  telefon:   { name: "Telefonla görüşme", dur: 30 },
};

const staffFor = (serviceId) => STAFF.filter((s) => s.services === "*" || s.services.includes(serviceId));
const calendarOf = (staff) => process.env[staff.calendarEnv] || process.env.GOOGLE_CALENDAR_ID;

module.exports = { CLINIC, STAFF, TREATMENTS, staffFor, calendarOf };
