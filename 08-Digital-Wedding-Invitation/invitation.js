const $ = selector => document.querySelector(selector);
const w = wedding;
const zone = "Asia/Kuala_Lumpur";
const start = new Date(w.start), end = new Date(w.end);
let ms = w.language === "ms";
const local = x => Array.isArray(x) ? x[ms ? 0 : 1] : x;
const guest = (new URLSearchParams(location.search).get("to") || "").trim().slice(0,70);
const names = w.first + " & " + w.second;
document.title = names;
$("h1 span").textContent = w.first;
$("h1 span:last-child").textContent = w.second;
function fitNames(){
  const title=$("h1");
  title.style.fontSize="";
  const width=$(".paper").clientWidth;
  const size=parseFloat(getComputedStyle(title).fontSize);
  const natural=title.scrollWidth;
  if(natural>width)title.style.fontSize=size*width/natural*.95+"px";
}
document.fonts.ready.then(fitNames);
window.addEventListener("resize",fitNames);
$(".monogram span").textContent = w.first[0];
$(".monogram span:last-child").textContent = w.second[0];
$("#city").textContent = $("#address").textContent = w.city;
$("#families").textContent = w.hosts.join("\n");
$("#fullnames").textContent = w.couple.join("\n&\n");
$("#place").textContent = w.venue;
$("#maps").href = "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(w.mapQuery);
$("#waze").href = "https://www.waze.com/ul?q="+encodeURIComponent(w.mapQuery)+"&navigate=yes";
$("#guest").hidden = !guest;
$("#name").value = guest;
for(let i=1;i<=w.maxGuests;i++)$("#count").add(new Option(i,i));
function clock(){
  const time = Math.floor((start-Date.now())/1000);
  if(time<=0){
    $("#clock").textContent = new Date() <= end ? local(["Selamat datang","Welcome"]) : local(["Terima kasih","Thank you"]);
    return;
  }
  const units = local([["Hari","Jam","Minit","Saat"],["Days","Hours","Minutes","Seconds"]]);
  $("#clock").replaceChildren(...[Math.floor(time/86400),Math.floor(time/3600)%24,Math.floor(time/60)%60,time%60].map((n,i)=>{
    const span = document.createElement("span"), b = document.createElement("b");
    b.textContent = String(n).padStart(2,"0");
    span.append(b,units[i]);return span;
  }));
}
function render(){
  document.documentElement.lang=ms?"ms":"en";
  document.querySelectorAll("[data-ms]").forEach(el=>el.textContent=ms?el.dataset.ms:el.dataset.en);
  $("#lang").textContent=ms?"EN":"BM";
  $("#music").ariaLabel=local(["Muzik","Music"]);
  $("#guest").textContent=local(["Khas buat ","Especially for "])+guest;
  $("#message").textContent=local(w.invitation);
  const date=start.toLocaleDateString(ms?"ms-MY":"en-GB",{timeZone:zone,weekday:"long",year:"numeric",month:"long",day:"numeric"});
  const hours=d=>d.toLocaleTimeString("en-GB",{timeZone:zone,hour:"2-digit",minute:"2-digit"});
  $("time").textContent=date;
  $("#date").textContent=date+" · "+hours(start)+" – "+hours(end);
  $("ol").replaceChildren(...w.programme.map(([at,malay,english])=>{
    const row=document.createElement("li"),time=document.createElement("span");
    time.textContent=at;
    row.append(time,ms?malay:english);return row;
  }));
  $("output").hidden=true;
  clock();
}
$("#lang").onclick=()=>{ms=!ms;render()};
$("#open").onclick=()=>{
  $("#letter").hidden=false;
  $("#open").setAttribute("aria-expanded","true");
  $("#invite").focus({preventScroll:true});
  $("#invite").scrollIntoView();
};
new IntersectionObserver(([entry])=>{
  $("#cover").classList.toggle("opening",entry.intersectionRatio>.25);
},{threshold:[0,.25,.5]}).observe($("#cover"));
const stamp=d=>d.toISOString().replace(/[-:]/g,"").slice(0,15)+"Z";
const esc=s=>s.replace(/[\\;,]/g,"\\$&").replace(/\r?\n/g,"\\n");
const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Invitation//Wedding//EN","BEGIN:VEVENT",
  "UID:"+stamp(start)+"-"+encodeURIComponent(names)+"@invite.local","DTSTAMP:"+stamp(new Date()),
  "DTSTART:"+stamp(start),"DTEND:"+stamp(end),"SUMMARY:"+esc(names),
  "LOCATION:"+esc(w.venue+", "+w.city),"END:VEVENT","END:VCALENDAR",""].join("\r\n");
$("#calendar").href=URL.createObjectURL(new Blob([ics],{type:"text/calendar;charset=utf-8"}));
$("form").oninput=()=>{
  $("#party").hidden=$("#answer").value==="no";
  $("output").hidden=true;
};
$("form").onsubmit=e=>{
  e.preventDefault();
  const attending=$("#answer").value==="yes";
  const draft=["RSVP · "+names,$("#name").value.trim(),$("#answer").selectedOptions[0].text,
    attending?local(["Bilangan tetamu","Party size"])+" · "+$("#count").value:"",$("#wish").value.trim()].filter(Boolean).join("\n");
  const out=$("output");
  out.hidden=false;
  out.replaceChildren(draft+"\n");
  function link(text,url){
    const a=document.createElement("a");a.textContent=text;a.href=url;
    if(url.startsWith("https")){a.target="_blank";a.rel="noopener noreferrer"}
    out.append(a);
  }
  const data=encodeURIComponent(draft);
  if(w.whatsapp)link("WhatsApp ↗","https://wa.me/"+w.whatsapp.replace(/\D/g,"")+"?text="+data);
  if(w.email)link(local(["E-mel ↗","Email ↗"]),"mailto:"+w.email+"?subject=RSVP&body="+data);
  if(!w.whatsapp&&!w.email)out.append(local(["\nDemo sahaja. Tiada jawapan dihantar.","\nDemo only. Your RSVP has not been sent."]));
  out.scrollIntoView({block:"nearest"});
};
// Optional original bell melody. The audio context only starts after a guest taps the note.
let audio, timer;
$("#music").hidden=!w.music||!window.AudioContext;
$("#music").onclick=async()=>{
  if(audio){
    clearInterval(timer);audio.close();audio=null;
    $("#music").setAttribute("aria-pressed","false");return;
  }
  audio=new AudioContext();
  $("#music").setAttribute("aria-pressed","true");
  const tune=[62,69,73,76,73,69,59,66,69,74,69,66,55,62,69,71,69,62,57,64,67,73,69,64];
  let beat=0;
  function note(){
    const osc=audio.createOscillator(), gain=audio.createGain(), t=audio.currentTime;
    osc.frequency.value=440*2**((tune[beat++%tune.length]-69)/12);
    gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.065,t+.06);
    gain.gain.exponentialRampToValueAtTime(.0001,t+2);
    osc.connect(gain).connect(audio.destination);osc.start(t);osc.stop(t+2);
  }
  note();timer=setInterval(note,520);
};
render();setInterval(clock,1000);
