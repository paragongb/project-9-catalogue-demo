"use strict";
const strings = {
  villa:["The Villa","Vila"], gallery:["Gallery","Galeri"], amenities:["Amenities","Kemudahan"],
  location:["Location","Lokasi"], faq:["FAQ","Soalan Lazim"], book:["Book a stay","Tempah"],
  photos:["View all photos","Lihat semua foto"], from:["From","Dari"], night:["/ night","/ malam"],
  arrival:["Check-in","Daftar masuk"], departure:["Check-out","Daftar keluar"],
  guests:["Guests","Tetamu"], dates:["Select date","Pilih tarikh"], rates:["Check rooms","Cari bilik"],
  roomTypes:["Rooms","Bilik"], roomType:["Room type","Jenis bilik"], roomAvailability:["Room availability","Ketersediaan bilik"],
  anyRoom:["All room types","Semua jenis bilik"], chooseRoom:["Choose a room","Pilih bilik"],
  max:["Max","Maks."], selected:["selected","dipilih"],
  shared:["Room guests share the pool, kitchen and garden. Choose the entire villa for private use.","Tetamu bilik berkongsi kolam renang, dapur dan taman. Pilih seluruh vila untuk penggunaan eksklusif."],
  stayTotal:["Totals include cleaning for the full stay.","Jumlah penginapan termasuk caj pembersihan."],
  sold:["Unavailable","Tidak tersedia"], open:["Available","Tersedia"], nextFree:["Next available","Tarikh seterusnya"],
  tooSmall:["Exceeds capacity","Melebihi kapasiti"], changeRoom:["Change room","Tukar bilik"], choose:["Select","Pilih"],
  look:["A look inside","Sekitar vila"], included:["Villa amenities","Kemudahan vila"],
  maps:["Open Google Maps","Buka Google Maps"], before:["Before you arrive","Sebelum anda tiba"],
  back:["Back to top","Kembali ke atas"], close:["Close","Tutup"], prev:["Previous photo","Foto sebelumnya"],
  next:["Next photo","Foto seterusnya"], prevMonth:["Previous month","Bulan sebelumnya"],
  nextMonth:["Next month","Bulan seterusnya"], clear:["Clear dates","Padam tarikh"],
  edit:["Change dates","Tukar tarikh"], start:["Choose check-in","Pilih tarikh masuk"],
  end:["Choose check-out","Pilih tarikh keluar"], total:["Estimated total","Anggaran jumlah"],
  stay:["Your stay","Penginapan anda"], standard:["Sun–Thu","Ahd–Kha"], weekend:["Fri–Sat","Jum–Sab"],
  fee:["Cleaning fee","Caj pembersihan"], minimum:["Minimum stay","Penginapan minimum"],
  demo:["Demo only. Add a host contact in config.js to enable enquiries. No dates have been reserved.",
    "Demo sahaja. Tambah maklumat hos dalam config.js untuk pertanyaan. Tiada tarikh ditempah."],
  notice:["Send the host a request. Availability and final pricing are confirmed by the host.",
    "Hantar permintaan kepada hos. Hos akan mengesahkan kekosongan dan harga akhir."],
  email:["Email host","E-mel hos"], whatsapp:["Ask on WhatsApp","Tanya di WhatsApp"],
  inquiry:["Hi! Are these dates available at","Hai! Adakah tarikh ini tersedia di"]
};
const icons = {
  globe:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20",
  out:"M5 19 19 5M6 5h13v13",right:"M3 12h18m-7-7 7 7-7 7",left:"M21 12H3m7-7-7 7 7 7",
  up:"M12 21V3m-7 7 7-7 7 7",down:"m6 9 6 6 6-6",close:"m5 5 14 14M19 5 5 19",menu:"M2 5h20M2 12h20M2 19h20",
  pin:"M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  guests:"M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21v-1a7 5 0 0 1 14 0v1M16 4a4 4 0 0 1 0 8m2 3q4 1 4 6",
  bed:"M2 20v-7q0-2 2-2h16q2 0 2 2v7M2 17h20M4 11V6q0-2 2-2h12q2 0 2 2v5M6 11V8h5v3m2 0V8h5v3",
  bath:"M2 12h20m-19 0q0 7 5 7h8q5 0 5-7M6 19l-1 2m13-2 1 2M5 12V5a2 2 0 0 1 4 0l1 1m-2 2 4-4",
  grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  calendar:"M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18",
  pool:"M2 15q2-2 5 0t5 0 5 0 5 0M2 20q2-2 5 0t5 0 5 0 5 0M7 14V5a2 2 0 0 1 4 0m3 9V5a2 2 0 0 1 4 0M7 8h7M7 11h7",
  wifi:"M1 9Q12-1 23 9M5 13q7-7 14 0M8 16q4-4 8 0M12 20v-.5",
  snow:"M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M4 11l3-2-1-4m12 14-1-4 3-2M4 13l3 2-1 4M18 5l-1 4 3 2",
  pan:"M3 10h18v8q0 2-2 2H5q-2 0-2-2zM1 13h2m18 0h2M2 7h20M9 7V4h6v3",
  car:"M3 18v3m18-3v3M2 18v-6l2-2 2-6h12l2 6 2 2v6zM4 10h16M5 14h3m8 0h3",
  tv:"M2 4h20v13H2zM12 17v3m-5 0h10",
  grill:"M3 10h18a9 7 0 0 1-18 0m5 7-3 5m11-5 3 5M7 7q-2-2 0-4m5 4q-2-2 0-4m5 4q-2-2 0-4",
  leaf:"M4 18Q-2 4 21 3q0 22-17 15m-2 4 14-14"
};
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
function make(tag, text="") {
  const el = document.createElement(tag);
  el.textContent = text;
  return el;
}
function draw(el, name) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns,"svg");
  const path = document.createElementNS(ns,"path");
  svg.setAttribute("viewBox","0 0 24 24");
  svg.setAttribute("aria-hidden","true");
  path.setAttribute("d",icons[name] || icons.leaf);
  svg.append(path);
  el.replaceChildren(svg);
  return el;
}
let lang = stay.language;
const local = v => Array.isArray(v) ? v[lang === "ms" ? 1 : 0] || v[0] : v;
const t = key => local(strings[key]);
const count = (n, noun, malay) => n + " " + (lang === "ms" ? malay : noun + (n === 1 ? "" : "s"));
const guests = n => count(n,"guest","tetamu");
const viewer = $("#viewer");
let current = 0;
const photos = stay.photos;
const pad = n => String(n).padStart(2,"0");

document.documentElement.style.setProperty("--green",stay.colour);
$("link[rel=icon]").href = stay.mark;
all(".brand img").forEach(img => img.src = stay.mark);
$("#location a").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(stay.mapQuery);
$("#lang").hidden = !stay.bilingual;
all("[data-i]").forEach(el => draw(el,el.dataset.i));
all("dialog").forEach(dialog => {
  dialog.querySelector(".close").onclick = () => dialog.close();
  dialog.addEventListener("click",event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
});

function menu(open) {
  $("#links").classList.toggle("open",open);
  $("#menu").setAttribute("aria-expanded",String(open));
  draw($("#menu"),open ? "close" : "menu");
}
$("#menu").onclick = () => menu(!$("#links").classList.contains("open"));
document.addEventListener("click",e => {
  if ($("#links").classList.contains("open") && !e.composedPath().includes($("#menu"))) menu(false);
});
document.addEventListener("keydown",e => {
  if (e.key === "Escape") menu(false);
  if (viewer.open && ["ArrowLeft","ArrowRight"].includes(e.key)) show(current + (e.key === "ArrowRight" ? 1 : -1));
});

photos.forEach((photo,i) => {
  const img = make("img");
  img.alt = "";
  img.fetchPriority = i ? "low" : "high";
  img.src = photo.file;
  $(".slides").append(img);
  const tile = make("button");
  tile.dataset.open = i;
  tile.append(img.cloneNode(),make("span"));
  $(".grid").append(tile);
});
$(".cover").dataset.open = 1;
$(".cover img").src = photos[1].file;
$("#location img").src = photos[Math.min(3,photos.length-1)].file;
function show(index) {
  current = (index + photos.length) % photos.length;
  all(".slides img").forEach((el,i) => el.classList.toggle("active",i === current));
  $(".count strong").textContent = pad(current+1);
  $(".count small").textContent = pad(photos.length);
  const selected = photos[current];
  $("#viewer img").src = selected.file;
  $("#viewer img").alt = local(selected.title);
  $("#caption").textContent = (current+1) + " / " + photos.length + "   ·   " + local(selected.title);
}
all("[data-open]").forEach(btn => btn.onclick = () => {
  show(btn.dataset.open === "" ? current : Number(btn.dataset.open));
  viewer.showModal();
});
all("[data-step]").forEach(btn => btn.onclick = () => show(current + Number(btn.dataset.step)));

function renderSite() {
  document.documentElement.lang = lang;
  document.title = stay.name + " | " + stay.location;
  $("meta[name=description]").content = local(stay.tagline);
  all("[data-t]").forEach(el => el.textContent = t(el.dataset.t));
  all("[data-field]").forEach(el => el.textContent = local(stay[el.dataset.field]));
  all("[data-step]").forEach(btn => btn.ariaLabel = t(btn.dataset.step === "1" ? "next" : "prev"));
  all(".close").forEach(el => el.ariaLabel = t("close"));
  $("#lang span").textContent = lang === "en" ? "EN" : "BM";
  $("#lang").ariaLabel = lang === "en" ? "Tukar ke Bahasa Melayu" : "Switch to English";
  $("#capacity").textContent = guests(stay.guests);
  $("#rooms").textContent = count(stay.bedrooms,"bedroom","bilik tidur");
  $("#baths").textContent = count(stay.bathrooms,"bathroom","bilik air");
  all(".grid span").forEach((el,i) => el.textContent = local(photos[i].title));
  $(".cover img").alt = local(photos[1].title);
  $("#location img").alt = local(photos[Math.min(3,photos.length-1)].title);
  $("#amenities ul").replaceChildren(...stay.amenities.map(([icon,en,ms]) => {
    const item = make("li",local([en,ms]));
    item.prepend(draw(make("i"),icon));
    return item;
  }));
  const expanded = all("details").map(d => d.open);
  $(".questions").replaceChildren(...stay.faq.map(({q,a,demoAnswer},i) => {
    const row = make("details");
    row.open = expanded[i] || false;
    row.append(make("summary",local(q)),make("p",local(stay.reservationDemo && demoAnswer ? demoAnswer : a)));
    return row;
  }));
  show(current);
}
$("#lang").onclick = () => {
  lang = lang === "en" ? "ms" : "en";
  renderSite();
  renderBooking();
};
renderSite();
