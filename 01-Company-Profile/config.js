// BUS-01 • Edit this file, save, then refresh index.html.
// Each bilingual field takes [English, Bahasa Melayu] or a single string for both.
const company = {
  name: "Strata",
  legalName: "Strata Construction Sdn. Bhd.",
  logo: "assets/mark.svg", // Symbol next to the name, also used as the tab icon
  accent: "#ff692d", // Use a bright colour that contrasts with dark lettering.
  language: "en", // "en" or "ms"
  showLanguageSwitch: true,

  // Leave both empty for demo mode. Use international digits e.g. 60... for WhatsApp.
  whatsapp: "",
  email: "",
  office: "Mont Kiara, Kuala Lumpur, Malaysia",
  hours: ["Mon – Fri, 9 am – 6 pm", "Isnin – Jumaat, 9 pagi – 6 petang"],

  industry: ["Construction & engineering", "Pembinaan & kejuruteraan"],
  lineOne: ["Built on trust.", "Terasnya amanah."],
  lineTwo: ["Made to last", "Binaannya kukuh"], // Accent period is added automatically.
  intro: [
    "We design and build commercial, residential and industrial spaces across Malaysia.",
    "Kami mereka bentuk dan membina ruang komersial, kediaman dan perindustrian di seluruh Malaysia."
  ],

  // Replace all sample figures, projects and quotes with verified client details.
  stats: [
    { icon: "tower", value: "150+", label: ["Projects completed", "Projek siap"] },
    { icon: "medal", value: "18+", label: ["Years of experience", "Tahun pengalaman"] },
    { icon: "people", value: "80+", label: ["Team members", "Ahli pasukan"] },
    { icon: "pin", value: "12", label: ["States served", "Negeri diliputi"] }
  ],

  about: {
    image: "assets/team.webp",
    alt: ["Two site engineers reviewing a plan in Kuala Lumpur", "Dua jurutera tapak menyemak pelan di Kuala Lumpur"],
    heading: ["One team, from the first drawing to handover.", "Satu pasukan dari pelan awal hingga penyerahan."],
    text: [
      "We started in Kuala Lumpur in 2008 with a small crew fitting out offices. Today our architects, engineers and site teams work together on everything from neighbourhood homes to industrial parks.",
      "Kami bermula di Kuala Lumpur pada tahun 2008 sebagai pasukan kecil yang menjalankan kerja dalaman pejabat. Kini arkitek, jurutera dan pasukan tapak kami bekerjasama dalam pelbagai projek, daripada kediaman hingga ke taman perindustrian."
    ],
    approach: [
      "A single project lead keeps you up to date on costs, decisions and site progress every week.",
      "Seorang ketua projek akan memaklumkan kos, keputusan dan kemajuan tapak kepada anda setiap minggu."
    ]
  },

  services: [
    { name: ["Design & build", "Reka bentuk & bina"],
      text: ["Bring us a site and a brief. We develop the layout, price the work and manage construction through to the final inspection.",
        "Kongsikan lokasi dan keperluan anda. Kami menyediakan pelan, menganggarkan kos dan mengurus pembinaan sehingga pemeriksaan akhir."] },
    { name: ["General contracting", "Kontrak pembinaan"],
      text: ["Already have drawings? We coordinate trades, source materials and supervise daily site work against your plans and schedule.",
        "Sudah ada pelan? Kami menyelaras tenaga kerja, mendapatkan bahan dan menyelia kerja harian mengikut pelan dan jadual anda."] },
    { name: ["Interior fit-out", "Kerja dalaman"],
      text: ["We turn empty units into working offices, shops and studios, including partitions, lighting, joinery and finishes.",
        "Kami menyediakan pejabat, kedai dan studio daripada unit kosong, termasuk sekatan ruang, pencahayaan, perabot terbina dalam dan kemasan."] },
    { name: ["Project management", "Pengurusan projek"],
      text: ["We review budgets, compare supplier bids and monitor milestones. You get a weekly report of decisions, costs and upcoming work.",
        "Kami menyemak bajet, membandingkan tawaran pembekal dan memantau kemajuan. Anda menerima laporan mingguan tentang keputusan, kos dan kerja seterusnya."] }
  ],

  // Projects also supply the homepage slideshow. Use wide photos with the subject on the right.
  projects: [
    { name: "Meridian Square", location: "Kuala Lumpur", year: "2025",
      sector: ["Commercial", "Komersial"], image: "assets/meridian.webp",
      alt: ["Glass office building with projecting concrete floors", "Bangunan pejabat berkaca dengan lantai konkrit terjulur"],
      text: ["A new office headquarters with shaded windows and planted terraces. We coordinated the structure, glass façade and interior works so the tenants could move in one floor at a time.",
        "Ibu pejabat baharu dengan tingkap berpeneduh dan teres berhias tanaman. Kami menyelaras struktur, fasad kaca dan kerja dalaman supaya penyewa boleh berpindah masuk secara berperingkat."] },
    { name: "Canopy Residences", location: "George Town, Penang", year: "2024",
      sector: ["Residential", "Kediaman"], image: "assets/canopy.webp",
      alt: ["Curved residential terraces with hanging gardens", "Teres kediaman melengkung dengan taman gantung"],
      text: ["The brief called for a private garden at every level. We built curved balconies with integrated planters and concealed drainage, leaving space for residents to sit outdoors.",
        "Pemilik mahukan taman peribadi di setiap tingkat. Kami membina balkoni melengkung dengan ruang tanaman dan saliran tersembunyi serta ruang untuk berehat."] },
    { name: "Foundry Works", location: "Shah Alam, Selangor", year: "2023",
      sector: ["Industrial", "Perindustrian"], image: "assets/foundry.webp",
      alt: ["Industrial building with dark metal cladding and an orange canopy", "Bangunan industri dengan pelapisan logam gelap dan kanopi jingga"],
      text: ["A production facility and office under one roof. We separated loading access from the main entrance and organised the construction schedule around equipment deliveries.",
        "Fasiliti pengeluaran dan pejabat di bawah satu bumbung. Kami mengasingkan laluan pemunggahan daripada pintu masuk utama dan menyusun jadual pembinaan mengikut penghantaran peralatan."] }
  ],

  // Set testimonial to null to remove this section.
  testimonial: {
    quote: ["We had to move in by the end of June. Every Friday, we knew exactly which rooms were ready and what decisions we needed to make next.",
      "Kami perlu berpindah masuk sebelum akhir Jun. Setiap hari Jumaat, kami tahu ruang yang sudah siap dan keputusan yang perlu kami buat seterusnya."],
    author: "Aina Lee",
    role: ["Operations Director, Meridian Square", "Pengarah Operasi, Meridian Square"]
  },
  contactHeading: ["Tell us about your project.", "Ceritakan tentang projek anda."]
};
