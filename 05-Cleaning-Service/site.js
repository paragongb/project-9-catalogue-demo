"use strict";
const paths={
  pin:"M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  arrow:"M3 12h18m-7-7 7 7-7 7",down:"M12 3v18m-7-7 7 7 7-7",
  spray:"M7 3h10l4 2-1 2-6-1v4H9V6H7zM9 10l-4 7v5h11v-5l-2-7M16 6l3 5M4 4H2m2 3-2 1m5 8h7",
  calendar:"M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18m-12 5 2 2 4-4",
  tag:"M3 3h9l10 10-9 9L3 12zM9 8a1.2 1.2 0 1 1-2.4 0A1.2 1.2 0 1 1 9 8",
  house:"M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9",
  shine:"M10 4Q9 12 2 13q7 1 8 9 1-8 8-9-7-1-8-9ZM18 1q0 5 5 5-5 0-5 5 0-5-5-5 5 0 5-5Z",
  box:"M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M8 5l9 5v4"
};
function icon(key){
  const root="http://www.w3.org/2000/svg";
  const svg=document.createElementNS(root,"svg");
  const path=document.createElementNS(root,"path");
  path.setAttribute("d",paths[key]||paths.shine);
  svg.setAttribute("viewBox","0 0 24 24");
  svg.setAttribute("aria-hidden","true");
  svg.append(path);
  return svg;
}
all("[data-icon]").forEach(el=>el.append(icon(el.dataset.icon)));
function menu(open){
  $("#nav").classList.toggle("open",open);
  $("#menu").setAttribute("aria-expanded",String(open));
  $("#menu").textContent=open?"×":"☰";
}
$("#menu").onclick=()=>menu(!$("#nav").classList.contains("open"));
document.addEventListener("click",e=>{if(e.target!==$("#menu")&&$("#nav").classList.contains("open"))menu(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape")menu(false)});

function setReveal(){
  const percent=$("#reveal").value;
  $(".slider").style.setProperty("--reveal",percent+"%");
  $("#reveal").setAttribute("aria-valuetext",percent+tr("% before","% sebelum"));
}
$("#reveal").oninput=setReveal;
function render(){
  for(const [key,el,en,bm] of [
    ["hero",".portrait img","Cleaner wiping a sunny kitchen counter","Pekerja membersihkan kaunter dapur"],
    ["before",".before","Living room before tidying","Ruang tamu sebelum dikemas"],
    ["after",".after","Living room after tidying","Ruang tamu selepas dikemas"]]){
    $(el).src="assets/"+site[key]+".webp";
    $(el).alt=tr(en,bm);
  }
  $("#reveal").ariaLabel=tr("Compare before and after","Bandingkan sebelum dan selepas");
  setReveal();
  $(".seal b").textContent=rm(Math.min(...site.packages.flatMap(p=>p.rates)));
  $(".benefits").replaceChildren(...site.benefits.map(item=>{
    const row=make("div"),symbol=make("i"),copy=make("div");
    symbol.append(icon(item.icon));
    copy.append(make("b",local(item.title)),make("p",local(item.body)));
    row.append(symbol,copy);
    return row;
  }));
  $(".packages").replaceChildren(...site.packages.map((item,i)=>{
    const card=make("article");
    card.append(icon(item.icon),make("h3",local(item.name)),make("p",local(item.details)),
      button(tr("From ","Dari ")+rm(Math.min(...item.rates))+" →",()=>quote(i),"link"));
    return card;
  }));
  $("#areas ul").replaceChildren(...site.areas.map(place=>make("li",place)));
  $("#faq div").replaceChildren(...site.questions.map(item=>{
    const d=make("details");
    d.append(make("summary",local(item.q)),make("p",local(item.a)));
    return d;
  }));
}

// Keep selections in this tab while the visitor compares packages.
const tomorrow=()=>{
  const date=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Kuala_Lumpur"}).format(new Date());
  return new Date(Date.parse(date)+86400000).toISOString().slice(0,10);
};
const selected={service:0,size:0,area:0,slot:0,date:"",addons:new Set()};
function quote(id=selected.service){
  selected.service=id;
  const form=make("form");
  function field(key,title,items){
    const label=make("label",title),select=make("select");
    select.id=key;
    setOptions(select,items.map((v,i)=>[i,local(v)]));
    select.value=selected[key];
    select.onchange=()=>{selected[key]=Number(select.value);update()};
    label.append(select);
    form.append(label);
  }
  field("service",tr("Cleaning package","Pakej cucian"),site.packages.map(x=>x.name));
  field("size",tr("Home size","Keluasan rumah"),site.sizes);
  const extras=make("fieldset");
  if(site.extras.length)extras.append(make("legend",tr("Optional extras","Tambahan pilihan")));
  site.extras.forEach((item,i)=>{
    const label=make("label",local(item.name)),box=make("input");
    box.type="checkbox";
    box.checked=selected.addons.has(i);
    box.onchange=()=>{if(box.checked)selected.addons.add(i);else selected.addons.delete(i);update()};
    label.prepend(box);
    label.append(make("span","+ "+rm(item.price)));
    extras.append(label);
  });
  const bill=make("output");
  bill.id="total";
  const proceed=make("button",tr("Choose a time →","Pilih masa →"),"btn");
  form.append(extras,bill,proceed);
  function update(){
    const base=site.packages[selected.service].rates[selected.size];
    const extra=[...selected.addons].reduce((sum,i)=>sum+site.extras[i].price,0);
    bill.replaceChildren(make("span",tr("Estimated total","Anggaran jumlah")),make("b",rm(base+extra)));
  }
  update();
  form.onsubmit=e=>{e.preventDefault();schedule()};
  openPanel(tr("Your instant quote","Anggaran harga"),form);
}
function schedule(){
  const form=make("form");
  const pack=site.packages[selected.service];
  let amount=pack.rates[selected.size];
  const lines=[local(pack.name)+" · "+local(site.sizes[selected.size])+" · "+rm(amount)];
  for(const index of selected.addons){
    const extra=site.extras[index];
    lines.push(local(extra.name)+" · "+rm(extra.price));
    amount+=extra.price;
  }
  lines.push(tr("Estimate","Anggaran")+" · "+rm(amount));
  const back=button(tr("← Edit quote","← Ubah anggaran"),()=>quote(),"link");
  form.append(make("p",lines.join("\n"),"summary"),back);
  function choice(title,key,items){
    const label=make("label",title),input=make(items?"select":"input");
    input.id=key;
    if(items){
      setOptions(input,items.map((v,i)=>[i,v]));
      input.value=selected[key];
    }else{
      input.type="date";input.required=true;input.min=tomorrow();
      input.value=selected.date>=input.min?selected.date:"";
    }
    input.onchange=()=>selected[key]=items?Number(input.value):input.value;
    label.append(input);
    form.append(label);
    return input;
  }
  const area=choice(tr("Service area","Kawasan servis"),"area",site.areas);
  const date=choice(tr("Preferred date","Tarikh pilihan"),"date");
  const slot=choice(tr("Preferred start","Waktu pilihan"),"slot",site.slots);
  form.append(make("button",tr("Review request →","Semak permintaan →"),"btn"));
  form.onsubmit=e=>{
    e.preventDefault();
    date.min=tomorrow();
    if(!form.reportValidity())return;
    const text=[tr("Cleaning request for ","Permintaan cucian untuk ")+site.name,
      site.areas[area.value]+" · "+date.value+" · "+site.slots[slot.value],...lines].join("\n");
    openPanel(tr("Review your request","Semak permintaan"),make("p",text,"summary"),
      make("p",tr("The team will confirm the time and final price. Your visit is not booked yet.",
        "Pasukan kami akan mengesahkan masa dan harga akhir. Tempahan belum disahkan.")),channels(text),
      button(tr("← Change details","← Ubah butiran"),schedule,"link"));
  };
  openPanel(tr("Plan your visit","Pilih masa cucian"),form);
}
all("[data-book]").forEach(btn=>btn.onclick=()=>quote());
render();
