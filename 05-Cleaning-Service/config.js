// BUS-05 • Change the sample business details and rates before publishing.
// Use a string or an [English, Bahasa Melayu] pair for each text field.
const site = {
  name: "Neatday",
  language: "en", // "en" or "ms"
  description: ["Home cleaning in Klang Valley", "Cucian rumah di Lembah Klang"],
  address: "Petaling Jaya, Selangor",
  hours: ["Daily, 8 am – 6 pm", "Setiap hari, 8 pagi – 6 petang"],
  whatsapp: "", // Public business number with country code, digits only
  email: "", // Both blank enables preview mode
  title: ["Clean home.", "Rumah bersih."],
  subtitle: ["Clear mind.", "Hati tenang."],
  intro: ["Leave the scrubbing to us. Choose a regular tidy-up, a deep clean or a fresh start in your new home.",
    "Biar kami uruskan kerja mencuci. Pilih cucian biasa, cucian menyeluruh atau cucian untuk rumah baharu."],
  hero: "hero", before: "before", after: "after",
  areas: ["Petaling Jaya", "Kuala Lumpur", "Subang Jaya", "Shah Alam", "Puchong"],
  slots: ["8:00 am", "10:00 am", "2:00 pm"],
  // Each price list follows this same home-size order. Amounts are in RM per visit.
  sizes: [
    ["Up to 800 sq ft", "Sehingga 800 kaki persegi"],
    ["801–1,200 sq ft", "801–1,200 kaki persegi"],
    ["1,201–1,800 sq ft", "1,201–1,800 kaki persegi"]
  ],
  packages: [
    {name:["Regular cleaning","Cucian biasa"], rates:[90,130,165], icon:"house",
      details:["Dusting, vacuuming and mopping, plus a wipe-down of kitchen surfaces and bathrooms.",
        "Buang habuk, vakum dan mop lantai serta lap permukaan dapur dan bersihkan bilik air."]},
    {name:["Deep cleaning","Cucian menyeluruh"], rates:[180,250,330], icon:"shine",
      details:["Everything in a regular clean, plus tile grout, skirting boards, ceiling fans and kitchen grease.",
        "Termasuk cucian biasa serta sentalan celah jubin, papan skirting, kipas siling dan kesan minyak di dapur."]},
    {name:["Move-in & move-out","Masuk & keluar rumah"], rates:[220,300,390], icon:"box",
      details:["A deep clean for an empty home, including the insides of cupboards, wardrobes and drawers.",
        "Cucian menyeluruh untuk rumah kosong, termasuk bahagian dalam kabinet, almari dan laci."]}
  ],
  extras:[
    {name:["Inside fridge","Bahagian dalam peti sejuk"],price:35},
    {name:["Inside oven","Bahagian dalam ketuhar"],price:45},
    {name:["Balcony","Balkoni"],price:25}
  ],
  benefits:[
    {icon:"spray",title:["Supplies included","Peralatan disediakan"],body:["We bring our own kit.","Kami bawa peralatan sendiri."]},
    {icon:"calendar",title:["Flexible scheduling","Jadual fleksibel"],body:["Choose a weekday or weekend.","Pilih hari biasa atau hujung minggu."]},
    {icon:"tag",title:["Upfront pricing","Harga telus"],body:["Review every item before booking.","Semak setiap caj sebelum menempah."]}
  ],
  questions:[
    {q:["Do I need to provide anything?","Apa yang perlu saya sediakan?"],a:["Please make sure we can access water and electricity. We bring our cleaning supplies and equipment.","Sila pastikan bekalan air dan elektrik tersedia. Kami membawa bahan dan peralatan mencuci."]},
    {q:["What if my home is larger than 1,800 sq ft?","Bagaimana jika rumah saya melebihi 1,800 kaki persegi?"],a:["Contact us with your floor area and the number of bathrooms. We’ll prepare a custom estimate.","Hubungi kami dengan keluasan lantai dan bilangan bilik air. Kami akan sediakan anggaran khas."]},
    {q:["When is my visit confirmed?","Bilakah tempahan saya disahkan?"],a:["Choose a preferred time and send your request. Our team will confirm the time and final price with you directly.","Pilih masa dan hantar permintaan anda. Pasukan kami akan mengesahkan masa dan harga akhir dengan anda."]}
  ]
};
