// BUS-04 • Fictional showroom. Enter real vehicle data and original photographs before launch.
const site = {
  name:"VANTAGE",
  language:"en",
  dealerDemo:true, // false restores the enquiry-only showroom
  description:["Pre-owned performance cars in Kuala Lumpur","Kereta prestasi terpakai di Kuala Lumpur"],
  address:"Jalan Ampang, Kuala Lumpur",
  hours:["Mon–Sat, 10 am – 6 pm","Isnin–Sabtu, 10 pagi – 6 petang"],
  whatsapp:"", email:"",
  // Calculator assumptions are for illustration only. No lender or payment service is connected.
  downPercent:20, annualPercent:3.5, years:5,
  cars:[
    {id:"V010",make:"Porsche",model:"911 Carrera",image:"car0",year:2023,km:12500,price:829000,body:"Coupe",engine:"3.0L",colour:["Silver","Perak"],gear:"PDK"},
    {id:"V011",make:"BMW",model:"M3 Competition",image:"car1",year:2022,km:28400,price:465000,body:"Sedan",engine:"3.0L",colour:["Graphite","Grafit"],gear:"Auto"},
    {id:"V012",make:"Range Rover",model:"Sport",image:"car2",year:2024,km:9800,price:748000,body:"SUV",engine:"3.0L",colour:["Midnight blue","Biru gelap"],gear:"Auto"},
    {id:"V013",make:"Audi",model:"R8 V10",image:"car3",year:2020,km:32200,price:719000,body:"Coupe",engine:"5.2L",colour:["Red","Merah"],gear:"S tronic"}
  ]
};
