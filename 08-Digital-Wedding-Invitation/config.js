// INV-01 • Sample wedding. Replace all names and event details.
// Text pairs use Malay first, then English. A single string works for both.
const wedding = {
  language: "ms",
  first: "Alya",
  second: "Iman",
  couple: ["Nur Alya binti Iskandar", "Muhammad Iman bin Hakim"],
  hosts: ["Iskandar & Mariam", "Hakim & Aisyah"],
  invitation: ["Dengan penuh kesyukuran, kami menjemput anda sekeluarga meraikan perkahwinan anakanda kami.",
    "With grateful hearts, we invite you and your family to celebrate the marriage of our children."],
  // ISO timestamps include the Malaysian time offset. Display uses Asia/Kuala_Lumpur.
  start: "2027-08-21T11:00:00+08:00",
  end: "2027-08-21T16:00:00+08:00",
  venue: "Laman Seri",
  city: "Janda Baik, Pahang",
  mapQuery: "Janda Baik, Bentong, Pahang, Malaysia",
  programme: [
    ["11:00", "Ketibaan tetamu", "Guests arrive"],
    ["12:30", "Ketibaan pengantin", "The couple arrives"],
    ["13:00", "Makan beradab", "Wedding lunch"],
    ["16:00", "Majlis berakhir", "Farewell"]
  ],
  maxGuests: 4,
  whatsapp: "", // Country code + digits, blank for demo
  email: "",
  music: true // Optional original instrumental, starts only on request
};
