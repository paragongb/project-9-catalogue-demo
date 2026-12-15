// BUS-02 • Save changes and reopen index.html. Text pairs are [English, Bahasa Melayu].
// Replace all sample property details, images and prices before publishing.
const stay = {
  name: "Rimba House",
  location: "Janda Baik, Pahang",
  mark: "assets/palm.svg",
  colour: "#244d40",
  language: "en", // en or ms
  bilingual: true,
  reservationDemo: true, // false restores the original enquiry-only site
  tagline: ["A pool villa in the heart of the rainforest.", "Vila dengan kolam renang di tengah hutan hujan."],
  guests: 8,
  bedrooms: 3,
  bathrooms: 3,
  arrival: ["After 3 pm", "Selepas 3 petang"],
  departure: ["By 11 am", "Sebelum 11 pagi"],

  // Price for the entire home in Malaysian ringgit. Friday and Saturday are weekend nights.
  standard: 850,
  weekend: 1050,
  cleaning: 80, // once per stay, or 0
  // One physical bedroom per entry. The whole villa uses all three.
  rooms: [
    {id:"garden",name:["Garden King","King Taman"],beds:["1 king bed","1 katil king"],photo:2,guests:2,standard:240,weekend:290,cleaning:25},
    {id:"pool",name:["Poolside King","King Tepi Kolam"],beds:["1 king bed","1 katil king"],photo:3,guests:2,standard:280,weekend:340,cleaning:25},
    {id:"family",name:["Family Suite","Suite Keluarga"],beds:["2 queen beds","2 katil queen"],photo:1,guests:4,standard:390,weekend:470,cleaning:35}
  ],
  minNights: 1,
  blocked: [], // e.g. ["2027-09-01", "2027-09-02"] for occupied nights, not checkout dates
  whatsapp: "", // public host number, digits only including country code, e.g. 60...
  email: "", // optional alternative, leave both contacts blank for a demo
  mapQuery: "Janda Baik, Bentong, Pahang, Malaysia",

  heading: ["A room or the whole villa.", "Satu bilik atau seluruh vila."],
  description: [
    "Open the sliding doors to a morning chorus of birds. Spend the afternoon by the pool, then gather around the long teak table for dinner. Book the entire villa for exclusive use of the house, garden and deck.",
    "Buka pintu gelangsar dan nikmati kicauan burung pada waktu pagi. Berehat di tepi kolam renang sebelum makan malam bersama di meja jati panjang. Tempah seluruh vila untuk penggunaan eksklusif rumah, taman dan teres."
  ],
  sleeping: [
    "Two bedrooms have king beds. The third has two queen beds, ideal for families or friends sharing a room.",
    "Dua bilik tidur masing-masing mempunyai katil king. Bilik ketiga dilengkapi dua katil queen, sesuai untuk keluarga atau rakan yang berkongsi bilik."
  ],
  // The opening photo is best at a wide 2.35:1 aspect ratio. Include at least two photos.
  photos: [
    {file:"assets/villa.webp", title:["The villa at sunset","Vila ketika matahari terbenam"]},
    {file:"assets/living.webp", title:["Open-plan living room","Ruang tamu terbuka"]},
    {file:"assets/bedroom.webp", title:["Main bedroom","Bilik tidur utama"]},
    {file:"assets/pool.webp", title:["Pool & deck","Kolam renang dan teres peribadi"]},
    {file:"assets/dining.webp", title:["Kitchen & dining area","Dapur dan ruang makan"]}
  ],
  amenities: [
    ["pool", "Swimming pool", "Kolam renang"],
    ["wifi", "Wi-Fi", "Wi-Fi"],
    ["snow", "Air conditioning", "Penyaman udara"],
    ["pan", "Full kitchen", "Dapur lengkap"],
    ["car", "Free parking", "Parkir percuma"],
    ["tv", "Smart TV", "TV pintar"],
    ["grill", "BBQ grill", "Pemanggang BBQ"],
    ["leaf", "Garden", "Taman"]
  ],
  directions: [
    "Our villa sits among the forested hills of Janda Baik, near village cafés and riverside picnic spots. The map shows the village. We share the exact driveway pin and arrival instructions once your stay is confirmed.",
    "Vila kami terletak di bukit berhutan di Janda Baik, berhampiran kafe kampung dan kawasan perkelahan tepi sungai. Peta menunjukkan lokasi kampung. Kami akan berkongsi lokasi pintu masuk dan panduan ketibaan selepas tempahan disahkan."
  ],
  faq: [
    {q:["Is the pool shared?", "Adakah kolam renang dikongsi?"], a:["Room guests share the pool, kitchen, deck and garden. Book the entire villa for exclusive use.", "Tetamu bilik berkongsi kolam renang, dapur, teres dan taman. Tempah seluruh vila untuk penggunaan eksklusif."]},
    {q:["Can we bring pets?", "Bolehkah kami membawa haiwan peliharaan?"], a:["We can’t accommodate pets at the villa.", "Kami tidak menerima haiwan peliharaan di vila ini."]},
    {q:["Are parties allowed?", "Adakah parti dibenarkan?"], a:["We welcome quiet gatherings for registered guests. We don’t host parties or outside visitors.", "Kami mengalu-alukan perjumpaan kecil tetamu berdaftar. Parti dan pelawat luar tidak dibenarkan."]},
    {q:["How do I confirm a booking?", "Bagaimanakah cara untuk mengesahkan tempahan?"], a:["Select your dates and request a quote. The host will confirm availability, cancellation terms and payment details before you book.", "Pilih tarikh dan minta sebut harga. Hos akan mengesahkan kekosongan, terma pembatalan dan butiran bayaran sebelum anda menempah."],
      demoAnswer:["Choose your dates and room, review the price and request a stay. Open the host view to approve it, then return to the guest view for a simulated payment. This demo makes no real reservations.",
        "Pilih tarikh dan bilik, semak harga dan mohon tempahan. Buka paparan hos untuk kelulusan dan kembali ke paparan tetamu untuk simulasi bayaran. Tiada tempahan sebenar dibuat."]}
  ]
};
