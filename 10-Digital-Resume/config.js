// PER-02. Fictional example. Each pair is [English, Malay] or use one string for both.
const cv = {
  language:"en",
  name:"Nadia Rahman",
  title:["Senior Data Analyst","Penganalisis Data Kanan"],
  photo:"assets/nadia.webp", // Use "" to hide.
  email:"nadia@example.com",
  phone:"", // Include country code
  city:"Petaling Jaya, MY",
  website:"", // Full https address, optional
  summary:[
    "I help retail teams decide what to stock, where to send it and when to reorder. My work combines sales forecasting, customer research and reporting across 42 stores in Malaysia.",
    "Saya membantu pasukan runcit menentukan produk, lokasi dan masa yang sesuai untuk menambah stok. Saya menggabungkan ramalan jualan, kajian pelanggan dan pelaporan untuk 42 kedai di Malaysia."
  ],
  skills:["SQL","Python","Power BI","Tableau","dbt","Excel"],
  languages:[["Bahasa Melayu","Bahasa Melayu"],["English","Bahasa Inggeris"]],
  degrees:[
    {name:["BSc (Hons) Statistics","Sarjana Muda Statistik (Kepujian)"],school:"Universiti Malaya",year:"2015 – 2018"}
  ],
  jobs:[
    {position:["Senior Data Analyst","Penganalisis Data Kanan"],company:"Sora Retail",city:"Kuala Lumpur",period:["2023 – Present","2023 – Kini"],
      results:[
        ["Built a weekly demand forecast for 42 stores. Buyers used it to reduce stockouts by 18% in six months.","Membangunkan ramalan permintaan mingguan untuk 42 kedai. Pasukan pembelian mengurangkan kehabisan stok sebanyak 18% dalam enam bulan."],
        ["Replaced 12 regional spreadsheets with a sales dashboard used by 60 branch and category managers.","Menggantikan 12 hamparan wilayah dengan papan pemuka jualan untuk 60 pengurus cawangan dan kategori."]
      ]},
    {position:["Data Analyst","Penganalisis Data"],company:"Tunas Commerce",city:"Petaling Jaya",period:"2020 – 2023",
      results:[
        ["Studied purchase histories across 90,000 accounts to identify when first-time customers were most likely to return.","Mengkaji sejarah pembelian 90,000 akaun untuk mengenal pasti masa pelanggan baharu cenderung membeli semula."],
        ["Automated the monthly trading report in SQL and Python, saving the team two days each month.","Mengautomasikan laporan jualan dengan SQL dan Python untuk menjimatkan dua hari kerja sebulan."]
      ]},
    {position:["Reporting Associate","Eksekutif Pelaporan"],company:"North Quay Logistics",city:"Shah Alam",period:"2018 – 2020",
      results:[
        ["Tracked late deliveries by route and introduced a daily exception report for dispatch supervisors.","Memantau kelewatan penghantaran mengikut laluan dan menyediakan laporan harian untuk penyelia."]
      ]}
  ],
  credentials:[
    {name:"Microsoft Certified: Power BI Data Analyst Associate",year:"2025"},
    {name:"Google Advanced Data Analytics Certificate",year:"2024"}
  ]
};
