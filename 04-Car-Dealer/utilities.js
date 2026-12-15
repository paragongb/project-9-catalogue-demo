// Shared language and enquiry utilities. Strings can be plain text or [English, Malay].
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
let ms = site.language === "ms";
const tr = (en,bm) => ms ? bm : en;
const local = x => Array.isArray(x) ? tr(...x) : x;
const rm = n => "RM " + n.toLocaleString("en-MY",{maximumFractionDigits:2});
function make(tag,text="",cls="") {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = cls;
  return element;
}
function picture(src,alt) {
  const img = new Image();
  img.src = "assets/"+src+".webp";
  img.alt = alt;
  return img;
}
function button(label,action,cls="") {
  const el = make("button",label,cls);
  el.type = "button";
  el.onclick = action;
  return el;
}
function setOptions(select,values) {
  const old = select.value;
  select.replaceChildren(...values.map(([key,label]) => new Option(label,key)));
  if (values.some(([key]) => String(key) === old)) select.value = old;
}
function translate() {
  document.documentElement.lang = tr("en","ms");
  document.title = site.name+" | "+local(site.description);
  $("meta[name=description]").content = local(site.description);
  all("[data-key]").forEach(el => el.textContent = local(site[el.dataset.key]));
  all("[data-en]").forEach(el => el.textContent = tr(el.dataset.en,el.dataset.ms));
  $("#language").textContent = tr("BM","EN");
  $("#language").ariaLabel = tr("Tukar ke Bahasa Melayu","Switch to English");
  $(".close").ariaLabel = tr("Close","Tutup");
}
const modal = $("dialog");
const pane = $("#content");
$(".close").onclick = () => modal.close();
$("#language").onclick = () => {ms = !ms;translate();render()};
function openPanel(title,...children) {
  const heading = make("h2",title);
  heading.id = "heading";
  pane.replaceChildren(heading,...children);
  if (!modal.open) modal.showModal();
  modal.scrollTop=0;
}
// Create a draft. There is no server and nothing is sent automatically.
function channels(message) {
  const box = make("div","","channels");
  const phone = site.whatsapp.replace(/\D/g,"");
  const body = encodeURIComponent(message);
  function add(text,url){
    const link = make("a",text,"btn");
    link.href = url;
    if (url.startsWith("https:")) {link.target="_blank";link.rel="noopener noreferrer"}
    box.append(link);
  }
  if(phone) add("WhatsApp ↗","https://wa.me/"+phone+"?text="+body);
  if(site.email) add(tr("Email","E-mel")+" ↗","mailto:"+site.email+"?subject="+encodeURIComponent(site.name)+"&body="+body);
  if(!box.children.length) box.append(make("small",tr("Demo only. No messages will be sent.","Demo sahaja. Tiada mesej akan dihantar.")));
  return box;
}
function contact(){
  const message = tr("Hi, I have a question for ","Hai, saya ada soalan untuk ")+site.name+".";
  openPanel(site.name,make("p",local(site.address)+"\n"+local(site.hours)),make("p",message),channels(message));
}
all("[data-contact]").forEach(b=>b.onclick=contact);
translate();
