"use strict";
// A reservation holds one physical vehicle across every branch from pickup to return.
if (site.rentalDemo) (() => {
  const cars=site.cars, office=$("#office"), bar=$("#demo-bar"), form=$(".booking form");
  const key="roam-demo-1:"+location.pathname+JSON.stringify([cars,site.locations,site.extras,site.handover]);
  const diff=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/day);
  const date=(iso,opts={day:"numeric",month:"short"})=>new Date(iso).toLocaleDateString(tr("en-GB","ms-MY"),{...opts,timeZone:"UTC"});
  const full=d=>date(d,{day:"numeric",month:"short",year:"numeric"});
  const period=r=>(r.from.slice(0,4)===r.to.slice(0,4)?date(r.from):full(r.from))+" – "+full(r.to);
  const duration=r=>diff(r.from,r.to)+tr(diff(r.from,r.to)===1?" day":" days"," hari");
  const code=r=>"RO-"+r.id;
  const states=()=>[tr("Requested","Dimohon"),tr("Approved","Diluluskan"),tr("Paid","Dibayar"),tr("On hire","Disewa"),tr("Returned","Dipulangkan"),tr("Cancelled","Dibatalkan")];
  const service=()=>tr("Maintenance","Servis");
  const available=()=>tr("Available","Tersedia");
  const trips=()=>tr("My rentals","Sewaan saya");
  const records=()=>tr("Reservations","Tempahan");
  const plan=()=>tr("Fleet schedule","Jadual kenderaan");
  const resetText=()=>tr("Reset demo","Set semula");
  const noCharge=()=>tr("Demo only. No payment or real reservation will be made.","Demo sahaja. Tiada bayaran atau tempahan sebenar dibuat.");
  const deposit=r=>cars[r.car].deposit ?? 0;
  const rent=r=>diff(r.from,r.to)*r.extras.reduce((sum,i)=>sum+site.extras[i].rate,cars[r.car].rate);
  const total=r=>rent(r)+deposit(r);
  const paid=r=>r.state>=2 && r.state<=4;
  const request=car=>({car,from:start.value,to:end.value,branch:$("#branch").value,extras:[]});
  let week=today(), query="", status="all";
  function initial(){
    const rentals=[], blocks=[];
    function example(id,car,name,offset,length,state,branch,mine=false){
      if(!cars[car])return;
      const from=plus(today(),offset);
      rentals.push({id,car,name,from,to:plus(from,length),state,mine,branch:site.locations[branch]||site.locations[0],
        extras:car===1 && site.extras.length?[0]:[],out:state>=3?18350:0,back:state===4?18630:0});
    }
    example(2401,0,"Joanne Lim",-6,4,4,0);
    example(2402,1,"Amir Hakim",-1,4,3,1);
    example(2403,3,"Nadia Lee",5,3,1,2,true);
    example(2404,0,"Ryan Tan",4,2,2,0);
    example(2405,2,"Siti Aminah",4,3,0,3,true);
    if(cars[2])blocks.push({car:2,from:plus(today(),1),to:plus(today(),3)});
    return {date:today(),rentals,blocks,next:2406};
  }
  function load(){
    try{
      const stored=JSON.parse(sessionStorage.getItem(key));
      if(stored?.date===today())return stored;
    }catch{}
    return initial();
  }
  let data=load();
  function save(){
    try{sessionStorage.setItem(key,JSON.stringify(data));}catch{} // File previews can disable storage.
    fleet();
  }
  function conflict({car,from,to}){
    return [...data.rentals,...data.blocks].find(r=>r.car===car && r.state!==5 && from<r.to && r.from<to);
  }
  function nextSlot(r){
    const length=diff(r.from,r.to);
    let slot={...r}, busy;
    while((busy=conflict(slot)))slot={...slot,from:busy.to,to:plus(busy.to,length)};
    return slot;
  }

  // All guest-entered values are inserted as text.
  function box(cls,...items){
    const node=make("div","",cls);
    node.append(...items);
    return node;
  }
  function link(label,hash,cls=""){
    const a=make("a",label,cls);
    a.href="#"+hash;
    return a;
  }
  function label(title,field){
    const l=make("label",title);
    l.append(field);
    return l;
  }
  const sub=text=>make("span",text,"muted");
  const chip=(text,cls)=>make("span",text,"chip "+cls);
  const badge=r=>chip(states()[r.state],"s"+r.state);
  const primary=(text,fn)=>button(text,fn,"btn");
  const outline=(text,fn)=>button(text,fn,"outline");
  const actions=(...items)=>box("actions",...items);
  const info=(heading,value)=>box("info",sub(heading),make("b",value));
  function promptAction(title,description,submit,callback,extra=null){
    const ok=primary(submit,()=>{if(callback()!==false)modal.close();});
    openPanel(title,make("p",description),extra||"",actions(ok,outline(tr("Go back","Kembali"),()=>modal.close())));
  }
  function reset(){
    promptAction(tr("Restore sample rentals?","Pulihkan contoh sewaan?"),
      tr("This clears demo changes in this tab.","Ini memadam perubahan demo dalam tab ini."),resetText(),()=>{
        data=initial(); week=today(); query=""; status="all"; index=0;
        start.value=plus(today(),1); end.value=plus(start.value,3); end.min=plus(start.value,1);
        $("#filter").value="0"; $("#branch").selectedIndex=0;
        save(); navigate("manage");
      });
  }

  // Vehicle search and quote.
  function editDates(){
    $("#ride").scrollIntoView();
    start.focus({preventScroll:true});
  }
  function statusFor(r){
    const busy=conflict(r);
    return !busy ? chip(available(),"s2") : busy.id ? chip(tr("Booked","Ditempah"),"s0") : chip(service(),"maintenance");
  }
  function validDates(){
    start.min=today();
    end.min=plus(start.value||today(),1);
    return form.checkValidity();
  }
  refreshAvailability=()=>{
    const valid=validDates(), search=request(index);
    const result=$("#criteria"), spot=$("#car-status");
    result.hidden=spot.hidden=false;
    const cards=all(".list button");
    const free=cards.filter(b=>!conflict(request(Number(b.dataset.id)))).length;
    const edit=outline(tr("Change dates","Tukar tarikh"),editDates);
    result.replaceChildren(box("selection",make("b",valid?free+tr(" of "," daripada ")+cards.length+tr(" available"," tersedia"):tr("Choose valid dates","Pilih tarikh yang sah")),
      sub(valid?search.branch+" · "+period(search)+" · "+duration(search):"")),edit);
    spot.replaceChildren(valid?statusFor(search):sub(tr("Choose dates","Pilih tarikh")));
    cards.forEach(card=>{
      const i=Number(card.dataset.id), car=cars[i], r=request(i);
      const busy=valid && conflict(r);
      const next=busy && nextSlot(r);
      card.removeAttribute("aria-pressed");
      card.replaceChildren(valid?statusFor(r):sub(local(car.type)),picture(car.image,""),make("b",car.name),
        make("small",spec(car)),box("daily",price(car)),
        box("card-action",valid ? busy ? tr("Next available · ","Tersedia · ")+date(next.from) : tr("Rent for ","Sewa ")+rm(rent(r)) : tr("Choose dates","Pilih tarikh"),make("strong","→")));
      card.onclick=()=>{
        if(!validDates()){editDates();return;}
        choose(i);
        if(!busy){quote(r);return;}
        openPanel(car.name,make("p",tr("Unavailable for ","Tidak tersedia pada ")+period(r)+"."),
          make("p",tr("Next available for the same duration","Tarikh seterusnya untuk tempoh yang sama")+"\n"+period(next)+" · "+rm(rent(next))),
          actions(primary(tr("Use these dates","Guna tarikh ini"),()=>{
            start.value=next.from; end.value=next.to; fleet(); quote(next);
          }),outline(tr("Other cars","Kereta lain"),()=>modal.close())));
      };
    });
  };
  form.onsubmit=e=>{
    e.preventDefault();
    if(!validDates()){form.reportValidity();return;}
    fleet();
    $("#fleet").scrollIntoView();
    $("#fleet h2").focus({preventScroll:true});
  };
  $("#fleet h2").tabIndex=-1;
  start.addEventListener("change",fleet);
  end.onchange=$("#branch").onchange=fleet;
  function bill(r){
    const car=cars[r.car], sheet=box("bill");
    const line=(text,n)=>sheet.append(box("line",make("span",text),make("b",rm(n))));
    line(duration(r)+" × "+rm(car.rate),car.rate*diff(r.from,r.to));
    r.extras.forEach(i=>line(local(site.extras[i].name),site.extras[i].rate*diff(r.from,r.to)));
    line(tr("Rental total","Jumlah sewa"),rent(r));
    line(r.state===4?tr("Deposit refunded","Deposit dipulangkan"):tr("Refundable deposit","Deposit boleh dipulangkan"),deposit(r));
    if(r.state===4)line(tr("Final cost","Kos akhir"),rent(r));
    else if(r.state!==5)line(paid(r)?tr("Amount paid","Jumlah dibayar"):tr("Total with deposit","Jumlah termasuk deposit"),total(r));
    return sheet;
  }
  function tripInfo(r){
    return box("trip-info",picture(cars[r.car].image,""),box("",make("b",cars[r.car].name),sub(r.branch+" · "+site.handover),sub(period(r))));
  }
  function quote(r){
    const options=box("options"), amount=box("");
    function update(){amount.replaceChildren(bill(r));}
    site.extras.forEach((extra,i)=>{
      const check=make("input");check.type="checkbox";check.checked=r.extras.includes(i);
      check.onchange=()=>{r.extras=check.checked?[...r.extras,i]:r.extras.filter(n=>n!==i);update();};
      const row=make("label","","extra");
      row.append(check,local(extra.name),sub(price(extra)));
      options.append(row);
    });
    update();
    openPanel(tr("Review your rental","Semak sewaan"),tripInfo(r),options,amount,sub(noCharge()),
      actions(primary(tr("Driver details →","Butiran pemandu →"),()=>driver(r)),
        outline(tr("Change car","Tukar kereta"),()=>{modal.close();$("#fleet").scrollIntoView();})));
  }
  function driver(r){
    const name=make("input"), driverForm=make("form","","driver");
    name.value=r.name||"Alya Chen"; name.maxLength=48; name.required=true; name.pattern=".*\\S.*"; name.autocomplete="off";
    const submit=make("button",tr("Request rental →","Mohon sewaan →"),"btn");
    driverForm.append(label(tr("Driver name","Nama pemandu"),name),
      sub(tr("Use a sample name. No licence or card details needed.","Gunakan nama contoh. Maklumat lesen dan kad tidak diperlukan.")),
      actions(submit,outline(tr("Edit quote","Ubah harga"),()=>{r.name=name.value;quote(r);})));
    driverForm.onsubmit=e=>{
      e.preventDefault();
      if(conflict(r)||r.from<today()||r.to<=r.from){
        openPanel(tr("Choose another date","Pilih tarikh lain"),primary(tr("Change dates","Tukar tarikh"),()=>{modal.close();editDates();}));
        return;
      }
      const booking={...r,id:data.next++,mine:true,state:0,name:name.value.trim()};
      data.rentals.push(booking);week=r.from;save();modal.close();navigate("rentals/"+booking.id);
    };
    openPanel(tr("Driver details","Butiran pemandu"),tripInfo(r),
      make("p",tr("Pick up and return at ","Ambil dan pulangkan di ")+r.branch+" · "+site.handover),
      box("amount",tr("Total with deposit","Jumlah termasuk deposit"),make("b",rm(total(r)))),driverForm);
    name.focus();name.select();
  }

  // A seven-day dispatch board. The return day is free for the next pickup.
  function maintenance(car=0,from=week){
    const select=make("select"), first=make("input"), last=make("input");
    setOptions(select,cars.map((c,i)=>[i,c.name]));select.value=car;
    first.type=last.type="date";first.required=last.required=true;first.min=today();
    first.value=from<today()?today():from;
    first.onchange=()=>{last.min=plus(first.value||today(),1);if(last.value<last.min)last.value=last.min;};
    first.onchange();
    const error=make("p","","error");error.role="alert";
    promptAction(tr("Schedule maintenance","Jadualkan servis"),
      tr("Block this vehicle at every branch until it returns to service.","Sekat kenderaan ini di semua cawangan sehingga servis selesai."),
      tr("Block dates","Sekat tarikh"),()=>{
        first.onchange();
        if(!first.reportValidity()||!last.reportValidity())return false;
        const block={car:Number(select.value),from:first.value,to:last.value}, busy=conflict(block);
        if(busy){
          error.textContent=tr("Already occupied · ","Sudah ditempah · ")+period(busy);
          return false;
        }
        data.blocks.push(block);week=block.from;save();route();
      },box("service-fields",label(tr("Vehicle","Kenderaan"),select),
        label(tr("First day","Tarikh mula"),first),label(tr("Back in service","Sedia digunakan"),last),error));
  }
  function reopen(block){
    promptAction(tr("Remove maintenance?","Batalkan servis?"),cars[block.car].name+" · "+period(block),
      tr("Reopen dates","Buka semula"),()=>{data.blocks=data.blocks.filter(b=>b!==block);save();route();});
  }
  function board(standalone=false){
    const grid=box("roster"), track=box("scroll-board",grid);
    const todayBtn=outline(tr("Today","Hari ini"),()=>{week=today();paint();});
    function arrow(n){
      const a=outline(n===1?"→":"←",()=>{week=plus(week,n*7);paint();});
      a.ariaLabel=n===1?tr("Next week","Minggu seterusnya"):tr("Previous week","Minggu sebelumnya");
      return a;
    }
    const title=make("b");
    const ruler=box("board-top",box("",make("h2",plan()),title),actions(arrow(-1),todayBtn,arrow(1)));
    const hint=make("small",tr("Swipe the schedule to see more days →","Leret jadual untuk hari seterusnya →"),"swipe-hint");
    track.tabIndex=0;
    track.role="region";
    track.ariaLabel=plan();
    function paint(){
      const limit=plus(week,7);
      title.textContent=period({from:week,to:plus(week,6)});
      grid.replaceChildren(box("col-head vehicle",tr("Vehicle","Kenderaan")));
      for(let i=0;i<7;i++){
        const d=plus(week,i);
        grid.append(box("col-head"+(d===today()?" today":""),date(d,{weekday:"short"}),make("b",date(d,{day:"numeric"}))));
      }
      cars.forEach((car,i)=>{
        grid.append(box("vehicle",picture(car.image,""),box("",make("b",car.name),sub(local(car.type)))));
        let d=week;
        while(d<limit){
          const busy=conflict({car:i,from:d,to:plus(d,1)}), first=d;
          const last=busy && busy.to<limit?busy.to:busy?limit:plus(first,1);
          let cell;
          if(busy){
            const text=busy.id?busy.name:service();
            const status=busy.id?states()[busy.state]:service();
            cell=button("",()=>busy.id?navigate("manage/"+busy.id):reopen(busy),"slot "+(busy.id?"s"+busy.state:"maintenance"));
            cell.append(make("b",text),make("small",busy.id?status:tr("Reopen","Buka semula")));
            cell.title=car.name+" · "+text+" · "+status+" · "+period(busy);
          }else{
            cell=button(first<today()?"":"+",()=>maintenance(i,first),"slot free");
            cell.disabled=first<today();
            cell.title=car.name+" · "+full(first)+" · "+tr("Schedule maintenance","Jadualkan servis");
          }
          cell.ariaLabel=cell.title;
          cell.style.gridColumn="span "+diff(first,last);
          grid.append(cell);
          d=last;
        }
      });
      track.scrollLeft=0;
    }
    paint();
    return box("sheet board",ruler,hint,track,
      box("board-hint",sub(tr("Select a rental for details, + to block a day, or a maintenance block to reopen dates.","Pilih sewaan untuk butiran, + untuk menyekat hari, atau blok servis untuk membuka semula tarikh.")),
        standalone?"":outline(tr("+ Maintenance","+ Servis"),()=>maintenance())));
  }
  function metrics(){
    const count=n=>data.rentals.filter(r=>r.state===n).length;
    const free=cars.filter((_,car)=>!conflict({car,from:today(),to:plus(today(),1)})).length;
    return box("metrics",info(tr("Available today","Tersedia hari ini"),free+" / "+cars.length),
      info(tr("Awaiting approval","Menunggu kelulusan"),count(0)),
      info(states()[3],count(3)),info(tr("Paid rentals excl. deposits","Sewaan berbayar tanpa deposit"),
        rm(data.rentals.filter(paid).reduce((s,r)=>s+rent(r),0))));
  }
  function list(manager,preview=false){
    const rows=box("rental-rows");
    function fill(){
      const items=data.rentals.filter(r=>{
        if(!manager)return r.mine;
        if(preview)return r.state<4;
        return (status==="all" || r.state===Number(status)) &&
          [r.name,code(r),cars[r.car].name,r.branch].join(" ").toLowerCase().includes(query.trim().toLowerCase());
      }).sort((a,b)=>b.id-a.id);
      if(preview)items.sort((a,b)=>Number(b.state===0)-Number(a.state===0));
      rows.replaceChildren();
      for(const r of items.slice(0,preview?3:items.length)){
        const a=link("",(manager?"manage/":"rentals/")+r.id,"rental-row");
        a.append(picture(cars[r.car].image,""),box("who",make("b",manager?r.name:cars[r.car].name),
          sub(code(r)+" · "+(manager?cars[r.car].name:r.name))),
          box("when",make("b",period(r)),sub(r.branch)),make("strong",rm(rent(r))),badge(r),make("span","→"));
        rows.append(a);
      }
      if(!rows.children.length)rows.append(box("empty",tr("No matching rentals.","Tiada sewaan sepadan.")));
    }
    fill();
    const panel=box("sheet rentals-panel");
    if(preview)panel.append(box("board-top",make("h2",records()),link(tr("View all →","Lihat semua →"),"manage/bookings","more")));
    else if(manager){
      const input=make("input"), filter=make("select");
      input.type="search";input.value=query;
      input.placeholder=tr("Driver, vehicle, branch or reference","Pemandu, kenderaan, cawangan atau rujukan");
      input.ariaLabel=input.placeholder;
      input.oninput=()=>{query=input.value;fill();};
      setOptions(filter,[["all",tr("All statuses","Semua status")],...states().map((s,i)=>[i,s])]);
      filter.value=status;filter.ariaLabel=tr("Status","Status");
      filter.onchange=()=>{status=filter.value;fill();};
      panel.append(box("search",input,filter));
    }
    panel.append(rows);
    return panel;
  }

  function details(r,manager){
    const car=cars[r.car];
    function change(state){r.state=state;save();route();}
    const receipt=box("sheet ticket",box("vehicle-photo",picture(car.image,car.name)),
      box("ticket-body",box("title-line",make("h2",car.name),badge(r)),sub(spec(car)),bill(r)));
    const stages=make("ol","","stages");
    if(r.state!==5)states().slice(0,5).forEach((s,i)=>{
      const li=make("li",s,i<=r.state?"done":"");
      li.prepend(make("span",i<=r.state?"✓":String(i+1)));
      if(i===r.state)li.setAttribute("aria-current","step");
      stages.append(li);
    });
    const instructions=[
      manager?tr("Review the dates and approve the rental to enable payment.","Semak tarikh dan luluskan sewaan untuk membolehkan bayaran."):
        tr("This vehicle is on hold. Switch to the operator to approve your request.","Kereta ditempah sementara. Beralih kepada pengendali untuk meluluskan permohonan."),
      manager?tr("The driver can now pay for the rental and deposit.","Pemandu kini boleh membayar sewa dan deposit."):
        tr("Your car is approved. Try the payment below.","Tempahan diluluskan. Cuba bayaran di bawah."),
      manager?tr("Record the odometer to simulate handing over the keys.","Rekod odometer untuk simulasi penyerahan kunci."):
        tr("Payment received. Switch to the operator to simulate pickup.","Bayaran diterima. Beralih kepada pengendali untuk simulasi pengambilan."),
      manager?tr("Record the return mileage and release the deposit.","Rekod bacaan akhir dan pulangkan deposit."):
        tr("Your rental is active. Switch to the operator to try the return.","Sewaan aktif. Beralih kepada pengendali untuk mencuba pemulangan."),
      tr("Car returned. Deposit refunded · ","Kereta dipulangkan. Deposit dikembalikan · ")+rm(deposit(r)),
      tr("The vehicle is available again for these dates.","Kenderaan tersedia semula pada tarikh ini.")
    ];
    function pay(){
      promptAction(tr("Simulate payment?","Simulasikan bayaran?"),rm(total(r))+" · "+noCharge(),
        tr("Confirm demo payment","Sahkan bayaran demo"),()=>change(2));
    }
    function handover(){
      const pickup=r.state===2;
      const meter=make("input");meter.type="number";meter.required=true;meter.step=1;meter.max=9999999;
      meter.min=pickup?0:r.out;meter.value=pickup?18500+r.car*1550:r.out+diff(r.from,r.to)*85;
      const heading=pickup?tr("Collect vehicle","Ambil kenderaan"):tr("Return vehicle","Pulangkan kenderaan");
      promptAction(heading,car.name+" · "+r.name+"\n"+(pickup?r.branch+" · "+site.handover:
        tr("Pickup odometer","Odometer awal")+" · "+r.out+" km"),
        pickup?tr("Confirm pickup","Sahkan pengambilan"):tr("Return & refund ","Pulang dan bayar balik ")+rm(deposit(r)),()=>{
          if(!meter.reportValidity())return false;
          if(pickup)r.out=Number(meter.value);else r.back=Number(meter.value);
          change(pickup?3:4);
        },label(tr("Odometer (km)","Odometer (km)"),meter));
    }
    const controls=actions();
    if(manager){
      if(r.state===0)controls.append(primary(tr("Approve rental","Luluskan sewaan"),()=>change(1)));
      if(r.state===1)controls.append(primary(tr("Record payment","Rekod bayaran"),pay));
      if(r.state===2)controls.append(primary(tr("Hand over keys","Serahkan kunci"),handover));
      if(r.state===3)controls.append(primary(tr("Return vehicle","Pulangkan kenderaan"),handover));
      controls.append(link(tr("View as driver","Paparan pemandu"),"rentals/"+r.id,"outline"));
    }else{
      if(r.state===1)controls.append(primary(tr("Pay ","Bayar ")+rm(total(r))+tr(" · Demo"," · Demo"),pay));
      if(r.state<4)controls.append(link(tr("View as operator","Paparan pengendali"),"manage/"+r.id,r.state===1?"outline":"btn"));
      else controls.append(link(tr("Find another car →","Cari kereta lain →"),"ride","btn"));
    }
    const itinerary=box("sheet itinerary",box("title-line",make("h2",r.name),make("b",code(r),"ref")),
      sub(car.name+" · "+duration(r)),box("route",info(tr("Pickup","Ambil"),full(r.from)),make("b","→"),info(tr("Return","Pulang"),full(r.to))),
      sub(r.branch+" · "+site.handover+tr(" both days"," pada kedua-dua hari")),stages);
    if(r.state===3||r.state===4)itinerary.append(box("mileage",tr("Odometer","Odometer")+" · "+r.out+" km"+
      (r.state===4?" → "+r.back+" km · "+(r.back-r.out)+tr(" km driven"," km perjalanan"):"")));
    itinerary.append(box("next-action",make("h3",states()[r.state]),make("p",instructions[r.state]),controls));
    if(r.state<=1)itinerary.append(button(tr("Cancel rental","Batalkan sewaan"),()=>promptAction(
      tr("Cancel rental?","Batalkan sewaan?"),car.name+" · "+period(r),tr("Cancel & release car","Batal dan lepaskan kereta"),()=>change(5)),"cancel"));
    return box("details",itinerary,receipt);
  }

  function navigate(hash){
    if(location.hash==="#"+hash)route();
    else location.hash=hash;
  }
  function locale(){
    ms=!ms;translate();render();route();
  }
  function route(){
    const [part,page=""]=location.hash.slice(1).split("/");
    const manager=part==="manage", browse=!manager && part!=="rentals";
    if(modal.open)modal.close();
    $("#storefront").hidden=!browse;office.hidden=browse;
    const tabs=box("view-tabs");
    for(const [id,title] of [["ride",tr("Rent a car","Sewa kereta")],["rentals",trips()],["manage",tr("Fleet manager","Urus armada")]]){
      const item=link(title,id);
      if(id===(browse?"ride":part))item.setAttribute("aria-current","page");
      tabs.append(item);
    }
    bar.hidden=false;
    bar.replaceChildren(box("wrap",make("span",tr("Interactive demo","Demo interaktif"),"demo-label"),tabs));
    office.replaceChildren();
    document.title=site.name+" | "+local(site.description);
    if(browse){
      $("form .btn span").textContent=tr("Check availability","Semak ketersediaan");
      $("#filter").ariaLabel=tr("Seats","Tempat duduk");
      if(part==="fleet")$("#fleet").scrollIntoView();
      else window.scrollTo({top:0,behavior:"instant"});
      return;
    }
    const logo=link(site.name,"ride","logo");logo.prepend(make("i"));
    const menus=box("menus");
    if(manager){
      for(const [id,title] of [["",tr("Overview","Ringkasan")],["bookings",records()],["schedule",plan()]]){
        const item=link(title,id?"manage/"+id:"manage");
        if(page===id || (Number(page)&&id==="bookings"))item.setAttribute("aria-current","page");
        menus.append(item);
      }
    }else menus.append(link(tr("← Back to cars","← Kembali ke kereta"),"ride"));
    const toolbar=box("wrap toolbar",logo,menus,actions(button(tr("BM","EN"),locale),outline(resetText(),reset)));
    const main=box("wrap work");
    const r=data.rentals.find(item=>item.id===Number(page));
    function heading(title,other){
      const h=make("h1",title);h.tabIndex=-1;
      document.title=site.name+" | "+title;
      main.append(box("work-title",h,other));
    }
    if(r){
      if(!manager && !r.mine){r.mine=true;save();}
      heading(manager?tr("Rental details","Butiran sewaan"):tr("Your rental","Sewaan anda"),
        link("← "+(manager?records():trips()),manager?"manage/bookings":"rentals","more"));
      main.append(details(r,manager));
    }else if(!manager){
      heading(trips(),link(tr("Find a car →","Cari kereta →"),"ride","btn"));
      main.append(list(false));
    }else if(page==="bookings"){
      heading(records(),link(tr("+ New rental","+ Sewaan baharu"),"ride","btn"));
      main.append(list(true));
    }else if(page==="schedule"){
      heading(tr("Vehicle availability","Ketersediaan kereta"),primary(tr("+ Maintenance","+ Servis"),()=>maintenance()));
      main.append(board(true));
    }else{
      heading(tr("Fleet overview","Ringkasan armada"),sub(date(today(),{weekday:"long",day:"numeric",month:"long",year:"numeric"})));
      main.append(metrics(),board(),list(true,true));
    }
    main.append(box("disclaimer",tr("Interactive demo · Changes stay in this tab. Pickup and return can be simulated in advance.",
      "Demo interaktif · Perubahan dalam tab ini sahaja. Pengambilan dan pemulangan boleh disimulasikan lebih awal.")));
    office.append(box("top-line",toolbar),main);
    window.scrollTo({top:0,behavior:"instant"});
    office.querySelector("h1").focus({preventScroll:true});
  }
  $("#language").onclick=locale;
  $("#how").onclick=()=>openPanel(tr("How it works","Cara sewa"),
    make("p",tr("1. Pick a branch and dates, then check available cars. Each car can only be booked once across all branches.",
      "1. Pilih cawangan dan tarikh, kemudian semak kereta. Setiap kereta hanya boleh ditempah sekali di semua cawangan.")),
    make("p",tr("2. Choose extras and request a rental using the sample driver. Switch to the fleet manager to approve it.",
      "2. Pilih tambahan dan mohon sewaan dengan pemandu contoh. Beralih kepada pengurus untuk kelulusan.")),
    make("p",tr("3. Simulate payment, pickup and return. The deposit is refunded on return.",
      "3. Simulasikan bayaran, pengambilan dan pemulangan. Deposit dipulangkan selepas kereta dikembalikan.")),sub(noCharge()));
  window.addEventListener("hashchange",route);
  render();route();
})();
