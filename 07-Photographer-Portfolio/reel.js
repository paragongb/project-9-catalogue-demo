const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const works = artist.works;
const pad = v => String(v).padStart(2,"0");
const wrap = i => (i + works.length) % works.length;
const source = work => "assets/" + work.file + ".webp";
const printView = $("#print");
let active = 0;
document.title = artist.name + " — Photography";
$(".artist b").textContent = $("article h2").textContent = artist.name;
$(".location span").textContent = artist.location;
function time() {
  $("time").textContent = new Date().toLocaleTimeString("en-GB",{timeZone:artist.zone});
}
time();
setInterval(time,1000);
for(const paragraph of artist.bio) {
  const p = document.createElement("p");
  p.textContent = paragraph;
  $("article div").append(p);
}

function slide(i, animate=true) {
  const direction = i > active ? 1 : -1;
  active = wrap(i);
  const item = works[active];
  $(".side.previous img").src = source(works[wrap(active-1)]);
  $(".side.next img").src = source(works[wrap(active+1)]);
  for (const img of [$(".frame img"),$("#print img")]) {
    img.src = source(item);
    img.alt = item.alt;
  }
  const words = item.title.split(" ");
  const italic = document.createElement("em");
  italic.textContent = words.pop();
  $("h1").replaceChildren(words.length ? words.join(" ") + " " : "",italic);
  $(".type p").textContent = [item.genre,item.place,item.year].join("   /   ");
  $("#print span").textContent = item.title + "  —  " + item.year;
  $(".counter b").textContent = pad(active+1);
  $(".counter small").textContent = pad(works.length);
  $(".counter i").style.width = (active+1)/works.length*100+"%";
  if (animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for(const node of all("#reel img, .type, #print img")) {
      node.animate([{opacity:.14,translate:(direction * 30)+"px 0"},{opacity:1,translate:"0 0"}],
        {duration:520,easing:"cubic-bezier(.18,.66,.25,1)"});
    }
  }
}
function mode(sheet) {
  $("#index").hidden = !sheet;
  $("#reel").hidden = sheet;
  document.body.classList.toggle("sheet",sheet);
  $("#switch span").textContent = sheet ? "View reel" : "View index";
  window.scrollTo(0,0);
}
works.forEach((item,i) => {
  const btn = document.createElement("button");
  const img = new Image();
  img.src = source(item);
  img.alt = item.alt;
  const div = document.createElement("div");
  div.append(img);
  const label = document.createElement("small");
  label.textContent = pad(i+1) + " / " + item.title;
  btn.append(div,label);
  btn.onclick = () => {mode(false);slide(i);$(".frame").focus({preventScroll:true})};
  $("#index").append(btn);
});
$("#switch").onclick = () => mode($("#index").hidden);
$(".artist").onclick = () => {mode(false);slide(0)};
$("#work").onclick = () => mode($("#index").hidden);
all(".previous").forEach(b => b.onclick = () => slide(active-1));
all(".next").forEach(b => b.onclick = () => slide(active+1));
$(".frame").onclick = () => printView.showModal();
$("#about").onclick = () => $("#info").showModal();
$("#contact").onclick = () => {$("#info").showModal();$("textarea").focus()};
all(".close").forEach(btn => btn.onclick = () => btn.parentElement.close());
document.addEventListener("keydown",e => {
  if ($("#info").open || !$("#index").hidden) return;
  if (e.key==="ArrowLeft") slide(active-1);
  if (e.key==="ArrowRight") slide(active+1);
});
for (const area of [$("#reel"),printView]) {
  let start;
  area.addEventListener("touchstart",e => start = e.touches[0],{passive:true});
  area.addEventListener("touchend",e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX-start.clientX;
    if (Math.abs(dx)>45 && Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-start.clientY)) {
      if (e.cancelable) e.preventDefault();
      slide(active-Math.sign(dx));
    }
    start = null;
  },{passive:false});
}
$("textarea").oninput = () => {
  $("form a").hidden = true;
  $("output").textContent = "";
};
$("form").onsubmit = e => {
  e.preventDefault();
  const text = $("textarea").value.trim();
  if (!text) { $("output").textContent="Please enter a project description.";return; }
  const link = $("form a");
  link.hidden = !artist.email;
  link.href = "mailto:"+artist.email+"?subject=Photography%20commission&body="+encodeURIComponent(text);
  $("output").textContent = artist.email ? "Your draft is ready." : "Demo only. No message was sent.\n\n"+text;
  $("output").scrollIntoView({block:"nearest"});
};
slide(0,false);
