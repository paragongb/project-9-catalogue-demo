const cars=structuredClone(site.cars);
const storageKey="showroom-"+site.name;
let saved=new Set(), shortlist=false;
try {
  const ids=JSON.parse(localStorage.getItem(storageKey)||"[]");
  saved=new Set(cars.filter(c=>ids.includes(c.id)).map(c=>c.id));
} catch { /* Private windows can still keep a shortlist in memory. */ }
let maxPrice=Math.max(...cars.map(c=>Math.ceil(c.price/1000)*1000));
$("#max").max=maxPrice;
$("#max").value=maxPrice;
const compact=matchMedia("(max-width:880px)");
function resizeFilters(){
  $("#toggle").setAttribute("aria-expanded",String(!compact.matches));
  $("#controls").hidden=compact.matches;
}
compact.addEventListener("change",resizeFilters);
resizeFilters();
$("#toggle").onclick=()=>{
  $("#controls").hidden=!$("#controls").hidden;
  $("#toggle").setAttribute("aria-expanded",String(!$("#controls").hidden));
};
function info(car){
  return [car.year,car.km.toLocaleString("en-MY")+" km",car.engine,car.gear].join("  ·  ");
}
function name(car){return car.make+" "+car.model}
function carCard(c){
  const card=make("article");
  const open=button("",()=>view(c));
  const cover=make("div","","picture");
  cover.append(picture(c.image,local(c.colour)+" "+name(c)));
  const content=make("div","","details");
  const price=make("div",rm(c.price),"price");
  price.append(make("span",tr("View car ↗","Lihat ↗")));
  content.append(make("h2",name(c)),make("small",info(c)),price);
  if(site.dealerDemo)cover.append(dealer.badge(c));
  open.append(cover,content);
  const save=button("",()=>{
    if(saved.has(c.id))saved.delete(c.id);else saved.add(c.id);
    try{localStorage.setItem(storageKey,JSON.stringify([...saved]))}catch{}
    update();
    const focus=all(".heart").find(el=>el.dataset.id===c.id)||$("#saved");
    focus.focus({preventScroll:true});
  },"heart");
  save.dataset.id=c.id;
  save.setAttribute("aria-pressed",String(saved.has(c.id)));
  save.ariaLabel=tr("Save ","Simpan ")+name(c);
  save.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21 3 12C-3 4 7 0 12 6 17 0 27 4 21 12Z"/></svg>';
  card.append(open,save);
  return card;
}
function update(){
  $("#stock").classList.toggle("active",!shortlist);
  $("#saved").classList.toggle("active",shortlist);
  $("h1").textContent=shortlist ? tr("Saved cars","Kereta disimpan") : tr("Our inventory","Inventori kami");
  $("#saved b").textContent=saved.size;
  $("aside output").textContent=rm(+$("#max").value);
  const query=$("#query").value.toLowerCase().trim();
  const list=cars.filter(c=>(!site.dealerDemo || !$("#status").value || $("#status").value===dealer.state(c)) &&(!shortlist||saved.has(c.id)) &&
    (name(c)+" "+c.year).toLowerCase().includes(query) &&
    (!$("#make").value||$("#make").value===c.make) &&
    (!$("#body").value||$("#body").value===c.body) &&
    c.price<=Number($("#max").value) &&
    (!$("#km").value||c.km<=Number($("#km").value)));
  const order=$("#order").value;
  if(order==="low")list.sort((a,b)=>a.price-b.price);
  if(order==="high")list.sort((a,b)=>b.price-a.price);
  if(order==="new")list.sort((a,b)=>b.year-a.year);
  $(".result").textContent=list.length+tr(list.length===1?" vehicle":" vehicles"," kereta");
  $("#inventory").replaceChildren(...list.map(carCard));
  if(!list.length){
    const noSaved=shortlist&&!saved.size;
    const empty=make("div",noSaved?tr("Use the heart to save a car.","Tekan ikon hati untuk menyimpan kereta."):tr("No matches for these filters.","Tiada padanan untuk penapis ini."),"empty");
    empty.append(make("br"),button(noSaved?tr("See inventory","Lihat inventori"):tr("Clear filters","Kosongkan penapis"),()=>{if(noSaved)shortlist=false;reset()},"btn"));
    $("#inventory").append(empty);
  }
}
function reset(){
  $("#max").value=maxPrice;
  for(const key of ["#query","#make","#body","#km","#status"])$(key).value="";
  update();
}
$("#stock").onclick=()=>{shortlist=false;reset()};
$("#saved").onclick=()=>{shortlist=true;reset()};
$("#reset").onclick=reset;
$("#controls").oninput=$("#order").onchange=update;
function render(){
  $("#query").placeholder=tr("Search make or model","Cari jenama atau model");
  const options=key=>[...new Set(cars.map(c=>c[key]))].map(value=>[value,value]);
  setOptions($("#make"),[["",tr("All makes","Semua jenama")],...options("make")]);
  setOptions($("#body"),[["",tr("All body types","Semua jenis")],...options("body")]);
  setOptions($("#km"),[["",tr("Any mileage","Semua jarak")],...[10000,20000,30000,50000].map(v=>[v,"≤ "+v.toLocaleString("en-MY")+" km"])]);
  setOptions($("#order"),[["featured",tr("Featured","Pilihan")],["low",tr("Price ↑","Harga ↑")],["high",tr("Price ↓","Harga ↓")],["new",tr("Newest year","Tahun terbaru")]]);
  update();
}
// Fixed monthly payments on a reducing balance. Inputs are sample assumptions only.
function calculator(price){
  const panel=make("details");
  const form=make("div","","calc"), out=make("output");
  function field(text,value,min,max,step){
    const label=make("label",text);
    const input=make("input");
    Object.assign(input,{type:"number",value,min,max,step,required:true});
    label.append(input);
    form.append(label);
    return input;
  }
  const down=field(tr("Deposit %","Deposit %"),site.downPercent,0,100,0.1);
  const rate=field(tr("Annual %","Tahunan %"),site.annualPercent,0,100,0.01);
  const years=field(tr("Years","Tahun"),site.years,1,15,1);
  function calculate(){
    if(![down,rate,years].every(el=>el.checkValidity())){
      out.textContent=tr("Check the inputs.","Semak nilai.");return;
    }
    const amount=price*(1-down.value/100),r=rate.value/1200,n=years.value*12;
    const monthly=r?amount*r/(1-Math.pow(1+r,-n)):amount/n;
    out.textContent=rm(monthly)+tr(" / month"," / bulan");
  }
  form.oninput=calculate;
  calculate();
  panel.append(make("summary",tr("Monthly payment estimate","Anggaran ansuran bulanan")),form,out,
    make("small",tr("Illustrative reducing-balance calculation. Excludes fees and insurance. Confirm terms with a lender.",
      "Contoh berdasarkan baki berkurangan. Tidak termasuk fi dan insurans. Sahkan terma dengan pemberi pinjaman.")));
  return panel;
}
function view(c){
  if(site.dealerDemo)return dealer.vehicle(c);
  const ask=tr("I would like to arrange a test drive.","Saya ingin membuat temu janji pandu uji.");
  openPanel(name(c),picture(c.image,name(c)),make("p",info(c)+"\n"+local(c.colour)+" · "+c.body+" · "+c.id),
    make("h3",rm(c.price)),calculator(c.price),make("b",tr("Request a test drive","Mohon pandu uji")),
    make("p",ask+"\n"+name(c)+" · "+c.id),channels(ask+"\n"+name(c)+" · "+c.id+" · "+rm(c.price)));
}
if(!site.dealerDemo)render();
