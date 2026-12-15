// BUS-06 • Use [English, Malay] pairs or a single value for either language.
const site={
  name:"Little Leap",
  classroomDemo:true,
  description:["Primary tuition in Subang Jaya","Tuisyen sekolah rendah di Subang Jaya"],
  language:"en",whatsapp:"",email:"",
  address:"SS15, Subang Jaya, Selangor",
  hours:["Mon–Sat, 10 am – 7 pm","Isnin–Sabtu, 10 pagi – 7 malam"],
  headline:["Little steps.","Langkah kecil."],
  second:["Big ideas.","Idea besar."],
  welcome:["Small-group tuition for Years 1 to 6. We help children find their voice, ask questions and tackle tricky topics together.",
           "Tuisyen kumpulan kecil untuk Tahun 1 hingga 6. Kami menggalakkan kanak-kanak berkongsi idea, bertanya dan menyelesaikan soalan bersama."],
  illustration:"learn",
  size:8,
  subjects:[
    {name:["Mathematics","Matematik"],icon:"sum",tutor:"Ms Lim",fee:135,
     about:["Build number sense with games, visual puzzles and everyday problems.","Kuasai asas nombor melalui permainan, teka-teki visual dan masalah harian."]},
    {name:["English","Bahasa Inggeris"],icon:"letters",tutor:"Mr Ravi",fee:125,
     about:["Read short stories aloud, practise conversation and write a new ending.","Baca cerita pendek, berlatih berbual dan tulis pengakhiran baharu."]},
    {name:["Science","Sains"],icon:"atom",tutor:"Cikgu Aina",fee:145,
     about:["Test a prediction, make observations and explain what happened.","Uji ramalan, buat pemerhatian dan terangkan hasilnya."]},
    {name:"Bahasa Melayu",icon:"book",tutor:"Cikgu Hana",fee:125,
     about:["Develop vocabulary and write with confidence through shared reading.","Perkaya kosa kata dan bina keyakinan menulis melalui bacaan bersama."]}
  ],
  // Each row has school years, subject index (0 = first subject), weekday (1 = Monday), time.
  timetable:[
    [[1,2],0,1,"3:00 – 4:15 pm"],[[1,2],1,2,"3:00 – 4:15 pm"],[[1,2],2,4,"3:00 – 4:15 pm"],[[1,2],3,6,"10:00 – 11:15 am"],
    [[3,4],3,1,"4:30 – 5:45 pm"],[[3,4],0,2,"4:30 – 5:45 pm"],[[3,4],2,3,"4:30 – 5:45 pm"],[[3,4],1,5,"4:30 – 5:45 pm"],
    [[5,6],1,1,"5:30 – 6:45 pm"],[[5,6],2,2,"5:30 – 6:45 pm"],[[5,6],3,4,"5:30 – 6:45 pm"],[[5,6],0,6,"11:30 am – 12:45 pm"]
  ],
  questions:[
    {q:["How does a trial work?","Bagaimanakah kelas percubaan dijalankan?"],a:["Choose a class and ask us for a free trial. We’ll confirm a date and send a short list of what to bring.","Pilih kelas dan mohon percubaan percuma. Kami akan mengesahkan tarikh dan menghantar senarai barang yang perlu dibawa."]},
    {q:["What do the fees include?","Apakah yang termasuk dalam yuran?"],a:["The monthly fee covers one weekly class per subject, practice sheets and a monthly progress note.","Yuran bulanan merangkumi satu kelas mingguan bagi setiap subjek, helaian latihan dan laporan kemajuan bulanan."]},
    {q:["Where are lessons held?","Di manakah kelas dijalankan?"],a:["All lessons take place at our centre in SS15, Subang Jaya. Ask us for directions before your first visit.","Semua kelas diadakan di pusat kami di SS15, Subang Jaya. Hubungi kami untuk panduan arah sebelum lawatan pertama anda."]}
  ]
};
