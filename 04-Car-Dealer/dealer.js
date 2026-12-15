"use strict";
// Local simulation. The public inventory and dealer desk share the same stock and request records.
const dealer=site.dealerDemo && (()=>{
  const t=tr, desk=$("#workspace"), bar=$("#switch");
  const today=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Kuala_Lumpur"}).format(new Date());
  const add=(iso,n)=>new Date(Date.parse(iso)+86400000*n).toISOString().slice(0,10);
  const sunday=d=>new Date(d).getUTCDay()===0;
  const format=d=>new Date(d).toLocaleDateString(t("en-GB","ms-MY"),{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"});
  const nextDay=()=>add(today(),sunday(add(today(),1))?2:1);
  const key="dealer-v1-"+location.pathname+JSON.stringify(site.cars);
  const times=["10:00","11:00","12:00","14:00","15:00","16:00","17:00"];
  const labels=()=>({
    available:t("Available","Tersedia"),reserved:t("Reserved","Ditempah"),sold:t("Sold","Dijual"),
    drive:t("Test drive","Pandu uji"),hold:t("Reservation","Tempahan"),ask:t("Enquiry","Pertanyaan"),trade:t("Trade-in","Tukar beli"),
    new:t("Pending","Menunggu"),confirmed:t("Confirmed","Disahkan"),done:t("Completed","Selesai"),
    answered:t("Replied","Dibalas"),offered:t("Offer ready","Tawaran sedia"),cancelled:t("Cancelled","Dibatalkan"),
    closed:t("Closed","Ditutup"),converted:t("Converted","Ditukar")
  });
  const text=k=>labels()[k], active=r=>["new","confirmed","answered","offered"].includes(r.stage);
  const vehicleBy=id=>cars.find(c=>c.id===id);
  const records=()=>t("Requests","Permohonan"), mine=()=>t("My requests","Permohonan saya");
  const demoNote=()=>t("Sample details only. This demo makes no real bookings or payments.","Maklumat contoh sahaja. Tiada tempahan atau bayaran sebenar.");
  function seed(){
    const requests=[];
    function sample(i,type,stage,client,extra={}){
      const c=site.cars[i];if(!c)return;
      requests.push({id:501+requests.length,car:c.id,title:name(c),price:c.price,client,type,stage,created:today(),...extra});
    }
    sample(3,"hold","sold","Raymond Lee",{sale:site.cars[3]?.price,soldOn:add(today(),-2),created:add(today(),-6)});
    sample(2,"hold","confirmed","Irfan Aziz",{mine:true});
    sample(1,"drive","confirmed","Sarah Tan",{date:nextDay(),slot:"11:00",mine:true});
    sample(0,"ask","new","Adam Lim",{note:t("Is the service history available?","Adakah rekod servis tersedia?")});
    sample(1,"trade","new","Nadia Amir",{trade:"2019 Honda Civic",km:63400});
    return {stock:structuredClone(site.cars),requests,next:510,unit:100,day:today()};
  }
  function load(){
    try{const memory=JSON.parse(sessionStorage.getItem(key));if(memory?.day===today())return memory;}catch{}
    return seed();
  }
  let data=load(), filter="", query="";
  const linked=c=>data.requests.filter(r=>r.car===c.id);
  function state(c){
    if(linked(c).some(r=>r.stage==="sold"))return "sold";
    return linked(c).some(r=>r.type==="hold"&&active(r))?"reserved":"available";
  }
  const chip=k=>make("span",text(k),"badge "+k);
  function sync(){
    cars.splice(0,cars.length,...data.stock);
    maxPrice=Math.max(1000,...cars.map(c=>Math.ceil(c.price/1000)*1000));
    $("#max").max=maxPrice;$("#max").value=maxPrice;
    try{sessionStorage.setItem(key,JSON.stringify(data))}catch{}
    render();reset();
  }
  function box(cls,...items){const node=make("div","",cls);node.append(...items);return node}
  const sub=s=>make("span",s,"sub");
  const line=(a,b)=>box("line",sub(a),make("b",b));
  const buttons=(...children)=>box("buttons",...children);
  const primary=(s,f)=>button(s,f,"btn");
  const secondary=(s,f)=>button(s,f,"secondary");
  function link(s,hash,cls=""){const a=make("a",s,cls);a.href="#"+hash;return a}
  function go(hash){if(location.hash==="#"+hash)route();else location.hash=hash}
  function field(title,element){
    const label=make("label",title);label.append(element);return label;
  }
  function input(value="",type="text",min=0,max=99999999){
    const el=make("input");Object.assign(el,{type,required:true,value,autocomplete:"off"});
    if(type==="number")Object.assign(el,{min,max,step:1});
    if(type==="text"){el.maxLength=55;el.pattern=".*\\S.*";}
    return el;
  }
  function select(entries,value){
    const el=make("select");setOptions(el,entries);if(value!==undefined)el.value=value;return el;
  }
  function ask(title,info,action,fn){
    openPanel(title,make("p",info),buttons(primary(action,()=>{modal.close();fn()}),secondary(t("Go back","Kembali"),()=>modal.close())));
  }
  function form(title,items,save,fn,back){
    const f=make("form","","entry"), error=make("div","","error");
    error.role="alert";
    const submit=make("button",save,"btn");submit.type="submit";
    f.append(...items,error,buttons(submit,secondary(t("Back","Kembali"),back||(()=>modal.close()))));
    f.onsubmit=e=>{e.preventDefault();const message=fn();if(message)error.textContent=message};
    openPanel(title,f);
  }
  function resetDemo(){
    ask(t("Reset the demo?","Set semula demo?"),t("Restore example vehicles, appointments and sales in this tab. Your saved cars will be cleared.","Pulihkan kereta, janji temu dan jualan contoh dalam tab ini. Senarai simpanan akan dikosongkan."),t("Reset demo","Set semula"),()=>{
      data=seed();filter=query="";saved.clear();shortlist=false;
      try{localStorage.removeItem(storageKey)}catch{}
      sync();go("dealer");
    });
  }

  // Buyer tools
  function compare(){
    if(cars.length<2)return openPanel(t("Compare cars","Banding kereta"),make("p",t("Two listings are needed.","Dua kereta diperlukan.")));
    const order=[...cars].sort((a,b)=>Number(saved.has(b.id))-Number(saved.has(a.id)));
    const entries=order.map(c=>[c.id,name(c)]);
    const columns=box("comparison");
    const selects=[select(entries,order[0].id),select(entries,order[1].id)];
    function draw(){
      columns.replaceChildren();
      selects.forEach((picker,i)=>{
        picker.ariaLabel=t("Vehicle ","Kereta ")+(i+1);
        for(const o of picker.options)o.disabled=o.value===selects[1-i].value;
        picker.onchange=draw;
        const c=vehicleBy(picker.value);
        columns.append(box("compare-col",picker,picture(c.image,name(c)),chip(state(c)),make("h3",rm(c.price)),
          line(t("Year","Tahun"),c.year),line(t("Mileage","Jarak"),c.km.toLocaleString("en-MY")+" km"),
          line(t("Engine","Enjin"),c.engine),line(t("Gearbox","Transmisi"),c.gear),
          line(t("Body","Badan"),c.body),secondary(t("View car ↗","Lihat ↗"),()=>vehicle(c))));
      });
    }
    draw();openPanel(t("Compare cars","Banding kereta"),columns);
  }
  function vehicle(c){
    const actions=buttons();
    if(state(c)==="available"){
      actions.append(primary(t("Book test drive","Tempah pandu uji"),()=>request(c,"drive")),
        secondary(t("Reserve car","Tempah kereta"),()=>request(c,"hold")),
        secondary(t("Value my trade-in","Nilai tukar beli"),()=>request(c,"trade")));
    }
    if(state(c)!=="sold")actions.append(secondary(t("Ask sales","Tanya penjual"),()=>request(c,"ask")));
    else actions.append(secondary(t("View available cars","Lihat kereta tersedia"),()=>{
      modal.close();shortlist=false;reset();$("#status").value="available";update();
    }));
    openPanel(name(c),picture(c.image,name(c)),box("between",make("h3",rm(c.price)),chip(state(c))),
      make("p",info(c)+"\n"+local(c.colour)+" · "+c.body+" · "+c.id),actions,calculator(c.price),sub(demoNote()));
  }
  function request(c,type,source=null){
    const customer=input(source?.client||"Alya Lim");
    const fields=[box("mini",picture(c.image,""),box("",make("b",name(c)),sub(rm(c.price)))),sub(demoNote()),field(t("Buyer name","Nama pembeli"),customer)];
    const date=input(nextDay(),"date"),slot=select([]),note=make("textarea"),trade=input("2020 Honda Civic"),km=input(48000,"number");
    const busy=(d,s)=>data.requests.some(r=>r.type==="drive"&&r.car===c.id&&r.date===d&&r.slot===s&&active(r));
    if(type==="drive"){
      date.min=add(today(),1);
      const msg=sub("");
      function slots(){
        const choices=(!date.value||sunday(date.value))?[]:times.filter(time=>!busy(date.value,time));
        setOptions(slot,choices.map(s=>[s,s]));slot.disabled=!choices.length;
        msg.textContent=!date.value?"":sunday(date.value)?t("Closed on Sundays. Pick another date.","Tutup pada hari Ahad. Pilih tarikh lain."):
          choices.length?choices.length+t(" slots available · Kuala Lumpur time"," waktu tersedia · waktu Kuala Lumpur"):t("Fully booked. Try another day.","Penuh. Pilih hari lain.");
      }
      date.onchange=slots;slots();
      fields.push(box("pair",field(t("Date","Tarikh"),date),field(t("Time","Masa"),slot)),msg,sub(site.address));
    }
    if(type==="trade")fields.push(field(t("Your car · year, make & model","Kereta anda · tahun, jenama dan model"),trade),field(t("Odometer (km)","Odometer (km)"),km));
    if(type==="ask"){note.required=true;note.maxLength=400;note.value=t("Can I see the service history?","Boleh saya lihat rekod servis?");fields.push(field(t("Question","Soalan"),note))}
    if(type==="hold")fields.push(make("p",t("This holds the car until the dealer completes or cancels the reservation.","Kereta ini ditempah sehingga pengedar menyelesaikan atau membatalkan tempahan.")));
    form(text(type),fields,t("Submit request →","Hantar permohonan →"),()=>{
      if(type!=="ask" && state(c)!=="available")return t("Car unavailable.","Kereta tidak tersedia.");
      if(type==="drive" && (!slot.value||sunday(date.value)||busy(date.value,slot.value)))return t("Choose an available time.","Pilih masa yang tersedia.");
      if(type==="ask"&&!note.value.trim())return t("Enter your question.","Masukkan soalan anda.");
      const r={id:data.next++,type,car:c.id,title:name(c),price:c.price,created:today(),client:customer.value.trim(),stage:"new",mine:true};
      if(type==="drive")Object.assign(r,{date:date.value,slot:slot.value});
      if(type==="trade")Object.assign(r,{trade:trade.value.trim(),km:+km.value});
      if(type==="ask")r.note=note.value.trim();
      if(source){source.stage="converted";source.follow=r.id;}
      data.requests.push(r);modal.close();sync();go("requests/"+r.id);
    },source?()=>modal.close():()=>vehicle(c));
  }

  // Inventory editor. Stock with a history is archived on removal.
  function edit(c){
    const v=c||{make:"",model:"",year:2023,km:15000,price:180000,body:"Sedan",engine:"2.0L",gear:"Auto",colour:"",image:site.cars[0].image};
    const makeIn=input(v.make),model=input(v.model),year=input(v.year,"number",1900,new Date().getFullYear()+1),
      mileage=input(v.km,"number"),price=input(v.price,"number",1),colour=input(local(v.colour)),body=input(v.body),gear=input(v.gear),engine=input(v.engine);
    const choice=select(site.cars.map(item=>[item.image,name(item)]),v.image);
    const preview=picture(v.image,"");choice.onchange=()=>preview.src="assets/"+choice.value+".webp";
    form(c?t("Edit listing","Sunting iklan"):t("Add vehicle","Tambah kereta"),[
      box("mini",preview,field(t("Sample image","Gambar contoh"),choice)),
      box("pair",field(t("Make","Jenama"),makeIn),field(t("Model","Model"),model),
        field(t("Year","Tahun"),year),field(t("Mileage (km)","Jarak (km)"),mileage),
        field(t("Price (RM)","Harga (RM)"),price),field(t("Colour","Warna"),colour),field(t("Body","Badan"),body),
        field(t("Engine","Enjin"),engine),field(t("Gearbox","Transmisi"),gear))
    ],t("Save vehicle","Simpan kereta"),()=>{
      const values={make:makeIn.value.trim(),model:model.value.trim(),year:+year.value,km:+mileage.value,price:+price.value,
        colour:colour.value===local(v.colour)?v.colour:colour.value.trim(),body:body.value.trim(),engine:engine.value.trim(),gear:gear.value.trim(),image:choice.value};
      if(c)Object.assign(c,values);else{
        while(vehicleBy("V"+data.unit))data.unit++;
        data.stock.push({...values,id:"V"+data.unit++});
      }
      modal.close();sync();route();
    });
  }
  function stock(){
    const grid=box("stock-list");
    for(const c of cars){
      const blocked=linked(c).some(active);
      const actions=buttons();
      if(state(c)==="available"){
        actions.append(secondary(t("Edit","Sunting"),()=>edit(c)),secondary(t("Record sale","Rekod jualan"),()=>sale(c)));
      }
      if(blocked)actions.append(link(records()+" →","dealer/bookings/"+c.id,"secondary"));
      else actions.append(button(t("Remove","Padam"),()=>ask(t("Remove listing?","Padam iklan?"),name(c)+" · "+c.id,t("Remove","Padam"),()=>{
        data.stock=data.stock.filter(item=>item.id!==c.id);saved.delete(c.id);
        try{localStorage.setItem(storageKey,JSON.stringify([...saved]))}catch{}
        sync();route();
      }),"danger"));
      grid.append(box("stock-row",picture(c.image,""),box("",make("b",name(c)),sub(c.id+" · "+c.year+" · "+rm(c.price))),chip(state(c)),actions));
    }
    if(!cars.length)grid.append(box("empty",t("Add a vehicle to start.","Tambah kereta untuk bermula.")));
    return grid;
  }
  function sale(c,r){
    const amount=input(r?.price||c.price,"number",1), client=input(r?.client||"Jia Lim");
    if(r)client.readOnly=true;
    form(t("Record sale","Rekod jualan"),[make("p",name(c)),field(t("Buyer","Pembeli"),client),
      field(t("Final price (RM)","Harga akhir (RM)"),amount),
      sub(t("Marks this car sold and closes all other open requests for it.","Menandakan kereta ini dijual dan menutup permohonan lain untuknya."))],
      t("Confirm sale","Sahkan jualan"),()=>{
        if(!r){
          r={id:data.next++,type:"hold",client:client.value.trim(),price:c.price,title:name(c),car:c.id,created:today()};
          data.requests.push(r);
        }
        for(const item of linked(c))if(item!==r&&active(item))item.stage="closed";
        Object.assign(r,{stage:"sold",sale:+amount.value,soldOn:today()});
        modal.close();sync();go("dealer/"+r.id);
      });
  }
  function record(r,staff){
    const c=vehicleBy(r.car);
    const card=box("sheet record",box("between",make("h2",text(r.type)),chip(r.stage)),
      line(t("Buyer","Pembeli"),r.client),line(t("Submitted","Dihantar"),format(r.created)));
    if(r.date)card.append(line(text("drive"),format(r.date)+" · "+r.slot),line(t("Showroom","Bilik pameran"),site.address));
    if(r.note)card.append(line(t("Question","Soalan"),r.note));
    if(r.trade)card.append(line(text("trade"),r.trade+" · "+r.km.toLocaleString("en-MY")+" km"));
    if(r.reply)card.append(line(t("Dealer reply","Jawapan pengedar"),r.reply));
    if(r.offer)card.append(line(t("Estimated trade-in value","Anggaran tukar beli"),rm(r.offer)));
    if(r.sale)card.append(line(t("Sale recorded","Jualan direkodkan"),format(r.soldOn)+" · "+rm(r.sale)));
    const controls=buttons();
    function change(stage){r.stage=stage;sync();route()}
    function respond(){
      const trade=r.type==="trade";
      const value=trade?input(55000,"number",1):make("textarea");
      if(!trade){value.value=t("Yes, we can review the service records at the showroom.","Ya, kita boleh menyemak rekod servis di bilik pameran.");value.required=true;value.maxLength=450;}
      form(text(r.type),[field(trade?t("Trade-in offer (RM)","Tawaran tukar beli (RM)"):t("Dealer reply","Jawapan pengedar"),value)],
        t("Share in demo","Kongsi dalam demo"),()=>{
          if(!value.value.trim())return t("Enter a response.","Masukkan jawapan.");
          if(trade)r.offer=+value.value;else r.reply=value.value.trim();
          modal.close();change(trade?"offered":"answered");
        });
    }
    const canReserve=c && state(c)==="available" && ["done","answered","offered"].includes(r.stage);
    if(staff){
      if(r.stage==="new"){
        if(r.type==="ask"||r.type==="trade")controls.append(primary(r.type==="trade"?t("Make offer","Beri tawaran"):t("Reply","Balas"),respond));
        else controls.append(primary(r.type==="hold"?t("Confirm reservation","Sahkan tempahan"):t("Confirm test drive","Sahkan pandu uji"),()=>change("confirmed")));
      }
      if(r.stage==="confirmed"){
        if(r.type==="drive")controls.append(primary(t("Complete test drive","Selesai pandu uji"),()=>change("done")));
        else controls.append(primary(t("Record sale","Rekod jualan"),()=>sale(c,r)));
      }
      controls.append(link(t("View as buyer","Paparan pembeli"),"requests/"+r.id,"secondary"));
    }else{
      if(canReserve)controls.append(primary(t("Reserve this car","Tempah kereta ini"),()=>request(c,"hold",r)));
      controls.append(link(t("View as dealer","Paparan pengedar"),"dealer/"+r.id,active(r)&&!canReserve?"btn":"secondary"));
    }
    if(r.follow)controls.append(link(text("hold")+" →",(staff?"dealer/":"requests/")+r.follow,"secondary"));
    const message=r.stage==="new"&&!staff?t("Switch to the dealer to process this request.","Beralih kepada pengedar untuk memproses permohonan ini."):
      canReserve?t("The buyer can now reserve this vehicle.","Pembeli kini boleh menempah kereta ini."):
      r.stage==="confirmed"&&r.type==="drive"?t("The dealer can simulate completing the appointment.","Pengedar boleh mensimulasikan janji temu selesai."):
      r.stage==="confirmed"?t("The vehicle is held. The dealer can now record a sale.","Kereta telah ditempah. Pengedar boleh merekodkan jualan."):
      r.stage==="sold"?t("This sale is included in the dealer’s sales report.","Jualan ini termasuk dalam laporan jualan pengedar."):demoNote();
    card.append(box("next",make("p",message),controls));
    if(active(r))card.append(button(t("Cancel request","Batalkan permohonan"),()=>ask(t("Cancel request?","Batalkan permohonan?"),r.title,t("Confirm cancellation","Sahkan pembatalan"),()=>change("cancelled")),"danger"));
    const receipt=box("sheet receipt");
    if(c)receipt.append(picture(c.image,r.title));
    receipt.append(box("pad",make("h2",r.title),sub(r.car),line(t("Listed price","Harga iklan"),rm(r.price)),c?chip(state(c)):sub(t("Archived","Diarkibkan"))));
    return box("two",card,receipt);
  }

  function row(r,staff){
    const a=link("",(staff?"dealer/":"requests/")+r.id,"request-row");
    a.append(box("",make("b",staff?r.client:r.title),sub("#"+r.id+" · "+(staff?r.title:r.client))),
      box("",make("b",text(r.type)),sub(r.date?format(r.date)+" · "+r.slot:r.trade||format(r.created))),chip(r.stage),make("span","↗"));
    return a;
  }
  function list(staff,id){
    const rows=box("sheet rows");
    function fill(){
      const items=data.requests.filter(r=>staff?
        (!id||r.car===id)&&(!filter||r.type===filter)&&[r.client,r.title,r.id,r.car,r.stage].join(" ").toLowerCase().includes(query.trim().toLowerCase()):r.mine);
      items.sort((a,b)=>b.id-a.id);
      if(staff && filter==="drive")items.sort((a,b)=>Number(active(b))-Number(active(a))||(a.date+a.slot).localeCompare(b.date+b.slot));
      rows.replaceChildren(...items.map(r=>row(r,staff)));
      if(!items.length)rows.append(box("empty",t("No matching requests.","Tiada permohonan sepadan.")));
    }
    if(!staff){fill();return rows}
    const search=input(query,"search"),kind=select([["",t("All requests","Semua permohonan")],...["drive","hold","trade","ask"].map(k=>[k,text(k)])],filter);
    search.placeholder=t("Search buyer, car or reference","Cari pembeli, kereta atau rujukan");search.ariaLabel=search.placeholder;
    search.oninput=()=>{query=search.value;fill()};kind.ariaLabel=records();
    kind.onchange=()=>{filter=kind.value;fill()};fill();
    const tools=box("search-row",search,kind);
    if(id)tools.append(link(id+" ×","dealer/bookings","secondary"));
    return box("",tools,rows);
  }
  function sales(){
    const sold=data.requests.filter(r=>r.stage==="sold").sort((a,b)=>b.soldOn.localeCompare(a.soldOn));
    const sum=sold.reduce((n,r)=>n+r.sale,0);
    return {sold,sum};
  }
  function metric(title,value){return box("metric",sub(title),make("strong",value))}
  function report(){
    const {sold,sum}=sales();
    const tiles=box("metrics",metric(t("Sales revenue","Hasil jualan"),rm(sum)),metric(text("sold"),sold.length),
      metric(t("Average sale","Purata jualan"),rm(sold.length?Math.round(sum/sold.length):0)));
    const rows=box("sheet rows");
    for(const r of sold){
      const a=link("","dealer/"+r.id,"sale-row");
      a.append(box("",make("b",r.title),sub(r.client)),sub(format(r.soldOn)),make("b",rm(r.sale)),make("span","↗"));rows.append(a);
    }
    if(!sold.length)rows.append(box("empty",t("No sales yet","Tiada jualan")));
    return box("",tiles,rows);
  }
  function overview(){
    const requests=data.requests.filter(active).sort((a,b)=>b.id-a.id);
    const stats=box("metrics",metric(t("Available cars","Kereta tersedia"),cars.filter(c=>state(c)==="available").length+" / "+cars.length),
      metric(t("Open requests","Permohonan aktif"),requests.length),metric(t("Sales revenue","Hasil jualan"),rm(sales().sum)));
    const left=box("sheet rows",box("between pad",make("h2",t("Sales pipeline","Prospek jualan")),link(t("View all →","Lihat semua →"),"dealer/bookings","more")));
    for(const r of requests.slice(0,6))left.append(row(r,true));
    if(!requests.length)left.append(box("empty",t("No open requests","Tiada permohonan aktif")));
    const right=box("sheet rows",box("between pad",make("h2",t("Stock","Stok")),link(t("Manage →","Urus →"),"dealer/stock","more")));
    for(const c of cars){
      const item=link("","dealer/stock","compact-car");
      item.append(picture(c.image,""),box("",make("b",name(c)),sub(rm(c.price))),chip(state(c)));
      right.append(item);
    }
    return box("",stats,box("two",left,right));
  }
  function locale(){ms=!ms;translate();render();route()}
  function route(){
    const [section,page="",id]=location.hash.slice(1).split("/");
    const staff=section==="dealer",shop=!staff&&section!=="requests";
    if(modal.open)modal.close();
    $("#shopfront").hidden=!shop;desk.hidden=shop;bar.hidden=false;
    const tabs=box("switch-tabs");
    for(const [hash,title] of [["shop",t("Browse cars","Cari kereta")],["requests",mine()],["dealer",t("Dealer desk","Panel pengedar")]]){
      const a=link(title,hash);if(hash===(shop?"shop":section))a.setAttribute("aria-current","page");tabs.append(a);
    }
    bar.replaceChildren(box("wrap between",make("span",t("Interactive demo","Demo interaktif"),"demo-label"),tabs));
    desk.replaceChildren();
    setOptions($("#status"),[["",t("All vehicles","Semua kereta")],...["available","reserved","sold"].map(k=>[k,text(k)])]);
    document.title=site.name+" | "+local(site.description);
    if(!shop){
      const nav=box("office-nav"),logo=$(".wordmark").cloneNode(true);logo.href="#shop";
      if(staff){
        for(const [slug,title] of [["",t("Overview","Ringkasan")],["stock",t("Inventory","Inventori")],["bookings",records()],["sales",t("Sales","Jualan")]]){
          const a=link(title,slug?"dealer/"+slug:"dealer");
          if(page===slug || (Number(page)&&slug==="bookings"))a.setAttribute("aria-current","page");
          nav.append(a);
        }
      }else nav.append(link(t("← Back to cars","← Kembali ke kereta"),"shop"));
      const tools=buttons(button(t("BM","EN"),locale),secondary(t("Reset demo","Set semula"),resetDemo));
      const main=box("wrap work");
      desk.append(box("office-top",box("wrap between",logo,nav,tools)),main);
      function screen(title,extra,body){
        const heading=make("h1",title);heading.tabIndex=-1;
        document.title=site.name+" | "+title;
        main.append(box("between page-title",heading,extra),body,box("footnote",t("Interactive demo · Sample records in this tab only","Demo interaktif · Rekod contoh dalam tab ini sahaja")));
        heading.focus({preventScroll:true});
      }
      const r=data.requests.find(r=>r.id===Number(page));
      if(r){
        if(!staff&&!r.mine){r.mine=true;sync()}
        screen(t("Request #","Permohonan #")+r.id,link("← "+(staff?records():mine()),staff?"dealer/bookings":"requests","more"),record(r,staff));
      }else if(!staff)screen(mine(),link(t("Browse cars →","Cari kereta →"),"shop","btn"),list(false));
      else if(page==="stock")screen(t("Inventory","Inventori"),primary(t("+ Add vehicle","+ Tambah kereta"),()=>edit()),stock());
      else if(page==="bookings"){
        if(id){filter=query=""}
        screen(records(),secondary(t("Test drives","Pandu uji"),()=>{filter="drive";query="";go("dealer/bookings")}),list(true,id));
      }
      else if(page==="sales")screen(t("Sales report","Laporan jualan"),sub(t("All demo sales","Semua jualan demo")),report());
      else screen(t("Dealer overview","Ringkasan pengedar"),sub(format(today())),overview());
    }
    window.scrollTo({top:0,behavior:"instant"});
  }
  function init(){
    $("#availability").hidden=$("#compare").hidden=false;
    $("#language").onclick=locale;$("#compare").onclick=compare;
    $(".wordmark").href="#shop";
    $(".tools [data-contact]").onclick=()=>{
      const options=cars.filter(c=>state(c)!=="sold");
      if(!options.length){contact();return}
      const picker=select(options.map(c=>[c.id,name(c)]));
      openPanel(t("Contact sales","Hubungi penjual"),make("p",site.address+"\n"+local(site.hours)),
        field(t("Choose a vehicle","Pilih kereta"),picker),
        buttons(primary(t("Ask a question","Tanya soalan"),()=>request(vehicleBy(picker.value),"ask"))),make("p",demoNote()));
    };
    window.addEventListener("hashchange",route);
    try{
      const ids=JSON.parse(localStorage.getItem(storageKey)||"[]");
      saved=new Set(data.stock.filter(c=>ids.includes(c.id)).map(c=>c.id));
    }catch{}
    sync();route();
  }
  return {init,vehicle,badge:c=>chip(state(c)),state};
})();
if(dealer)dealer.init();
