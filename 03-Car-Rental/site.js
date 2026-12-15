const day = 86400000;
const today = () => new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Kuala_Lumpur"}).format(new Date());
const plus = (date,n) => new Date(Date.parse(date)+day*n).toISOString().slice(0,10);
const start = $("#start"), end = $("#end");
let index=0;
let refreshAvailability=()=>{};
start.value = plus(today(),1);
start.min = today();
end.min = plus(start.value,1);
end.value = plus(start.value,3);
start.onchange = () => {
  end.min = plus(start.value||today(),1);
  if(end.value<end.min) end.value=end.min;
};
const spec = c => c.seats+tr(" seats"," tempat")+" · "+c.bags+tr(" bags"," beg")+" · "+c.gear;
const price = c => rm(c.rate)+tr(" / day"," / hari");
function choose(i) {
  index=(i+site.cars.length)%site.cars.length;
  const car=site.cars[index];
  $(".model small").textContent=local(car.type);
  $(".model h2").textContent=car.name;
  $(".car").replaceChildren(picture(car.image,car.name));
  $(".spec").replaceChildren(make("strong",price(car)),make("small",spec(car)));
  all(".dots button").forEach((b,j)=>b.classList.toggle("active",j===index));
  all(".list button").forEach(b=>b.setAttribute("aria-pressed",Number(b.dataset.id)===index));
  $("form button").title=car.name;
  refreshAvailability();
}
function fleet(){
  $(".list").replaceChildren();
  site.cars.forEach((car,i)=>{
    if(car.seats<Number($("#filter").value))return;
    const card=button("",()=>{choose(i);$("#ride").scrollIntoView();start.focus({preventScroll:true})});
    card.dataset.id=i;
    card.append(picture(car.image,""),make("b",car.name),make("small",spec(car)),make("span",price(car)+" ↗"));
    $(".list").append(card);
  });
  choose(index);
}
function render(){
  setOptions($("#branch"),site.locations.map(l=>[l,l]));
  const seats=[...new Set(site.cars.map(c=>c.seats))].sort((a,b)=>a-b);
  setOptions($("#filter"),[[0,tr("All cars","Semua kereta")],...seats.map(n=>[n,n+tr("+ seats","+ tempat")])]);
  $("#prev").ariaLabel=tr("Previous car","Kereta sebelumnya");
  $("#next").ariaLabel=tr("Next car","Kereta seterusnya");
  $(".dots").replaceChildren(...site.cars.map((car,i)=>{
    const dot=button("",()=>choose(i));
    dot.ariaLabel=car.name;
    return dot;
  }));
  fleet();
}
$("#filter").onchange=fleet;
$("#prev").onclick=()=>choose(index-1);
$("#next").onclick=()=>choose(index+1);
$("#terms").onclick=$("#how").onclick=()=>openPanel(tr("How it works","Cara sewa"),
  make("p",tr("Choose a car, branch and dates. Review your estimate and send a request to the branch.","Pilih kereta, cawangan dan tarikh. Semak anggaran dan hantar permintaan ke cawangan.")),
  ...site.terms.map(term=>make("p",local(term))));
all("[data-contact]").forEach(b=>b.onclick=()=>openPanel(site.name,make("p",site.locations.join("\n")),
  make("p",local(site.address)+"\n"+local(site.hours)),channels(tr("Hi, I need a rental car.","Hai, saya ingin menyewa kereta."))));
$("form").onsubmit=e=>{
  e.preventDefault();
  start.min=today();
  end.min=plus(start.value,1);
  if(!e.target.reportValidity())return;
  const days=(end.valueAsNumber-start.valueAsNumber)/day;
  const car=site.cars[index];
  const details=[$("#branch").value,start.value+" → "+end.value,days+tr(days===1?" day":" days"," hari")+" × "+rm(car.rate)].join("\n");
  const options=make("div"),total=make("div","","total"),links=make("div");
  const inputs=site.extras.map(extra=>{
    const label=make("label","","extra");
    const input=make("input");
    input.type="checkbox";
    input.onchange=update;
    label.append(input,local(extra.name)+" · "+price(extra));
    options.append(label);
    return input;
  });
  function update(){
    const extras=site.extras.filter((_,i)=>inputs[i].checked);
    const sum=days*extras.reduce((acc,extra)=>acc+extra.rate,car.rate);
    total.textContent=tr("Estimate · ","Anggaran · ")+rm(sum);
    links.replaceChildren(channels([tr("Rental request","Permintaan sewa"),car.name,details,...extras.map(x=>local(x.name)),total.textContent].join("\n")));
  }
  update();
  openPanel(car.name,make("p",details),options,total,make("small",local(site.terms[1])),links);
};
if(!site.rentalDemo) render();
