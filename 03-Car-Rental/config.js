// BUS-03. Daily prices in RM. Replace the demo fleet with your own.
const site = {
  name: "Roam",
  language: "en",
  rentalDemo: true, // false keeps the original enquiry-only calculator
  handover: "10:00", // same local time on pickup and return days
  description:["Car rental in Kuala Lumpur","Sewa kereta di Kuala Lumpur"],
  address:"KL Sentral, Kuala Lumpur",
  hours:["Daily, 8 am to 8 pm","Setiap hari, 8 pagi hingga 8 malam"],
  whatsapp:"", email:"",
  headline:["Your ride.","Kereta anda."],
  second:["Your way.","Cara anda."],
  locations:["KL Sentral","KLIA Terminal 1","KLIA Terminal 2","Subang Airport"],
  cars:[
    {image:"car0",name:"Honda Jazz",type:["Compact","Kompak"],seats:5,bags:2,gear:"Auto",rate:120,deposit:200},
    {image:"car1",name:"Toyota Camry",type:["Sedan","Sedan"],seats:5,bags:3,gear:"Auto",rate:245,deposit:350},
    {image:"car2",name:"Nissan X-Trail",type:"SUV",seats:5,bags:4,gear:"Auto",rate:260,deposit:400},
    {image:"car3",name:"Toyota Alphard",type:"MPV",seats:7,bags:4,gear:"Auto",rate:490,deposit:600}
  ],
  extras:[
    {name:["Child seat","Kerusi kanak-kanak"],rate:15},
    {name:["Additional driver","Pemandu tambahan"],rate:20}
  ],
  terms:[
    ["Each day runs from pickup until the same time the next day. Return the car to the pickup branch with the same fuel level.","Setiap hari dikira dari waktu pengambilan hingga waktu yang sama keesokan hari. Pulangkan kereta ke cawangan asal dengan paras minyak yang sama."],
    ["The branch confirms availability, pickup time, deposit and insurance terms before you pay.","Cawangan akan mengesahkan kekosongan, waktu pengambilan, deposit dan terma insurans sebelum bayaran dibuat."]
  ]
};
