const $=s=>document.querySelector(s);
const c=card, name=c.first+" "+c.last;
document.title=name+" · "+c.company;
$(".studio strong").textContent=c.company;
$(".person b").textContent=$(".scan strong").textContent=name;
$(".role").textContent=c.role;
$(".city").textContent=c.city;
$(".front").style.backgroundImage="linear-gradient(90deg,#030318 0%,#030318f0 25%,#03031880 46%,transparent 62%),url("+JSON.stringify(c.artwork)+")";
if(name.length>12)$(".person b").style.fontSize=Math.max(5,94/name.length)+"cqw";

const icons={
  email:"M3 5h18v14H3zM3 6l9 7 9-7",
  phone:"M5 3h4l2 5-3 3q2 4 6 6l3-3 5 2v4q-1 3-6 1Q6 18 3 8q-1-4 2-5Z",
  link:"M10 14l4-4M8 10l-4 4a4.25 4.25 0 0 0 6 6l4-4m-4-8 4-4a4.25 4.25 0 0 1 6 6l-4 4",
  chat:"M21 11a9 9 0 0 1-13 8l-6 2 2-6a9 9 0 1 1 17-4Z",
  copy:"M8 8h12v13H8zM16 5V3H4v13h1"
};
function icon(key){
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
  const path=document.createElementNS(svg.namespaceURI,"path");
  path.setAttribute("d",icons[key]);
  svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("aria-hidden","true");
  svg.append(path);
  return svg;
}
function sheet(value){
  $("textarea").value=value;
  $("#copy").textContent="Copy details";
  if(!$("dialog").open)$("dialog").showModal();
}
async function copy(value){
  try{
    await navigator.clipboard.writeText(value);
    $("output").textContent="Copied to clipboard.";
    $("#copy").textContent="Copied";
  }catch{
    sheet(value);
    $("textarea").select();
    $("#copy").textContent="Select and copy the text above";
  }
}
function contact(iconName,label,value,href){
  if(!value)return;
  const row=document.createElement("div"),link=document.createElement("a"),text=document.createElement("span"),hint=document.createElement("small"),btn=document.createElement("button");
  row.className="line";
  hint.textContent=label;
  text.append(hint,value);
  link.append(icon(iconName),text);
  link.href=href;
  if(/^https?:/.test(href)){link.target="_blank";link.rel="noopener noreferrer"}
  btn.ariaLabel="Copy "+label;
  btn.append(icon("copy"));
  btn.onclick=()=>copy(value);
  row.append(link,btn);
  $("#links").append(row);
}
contact("email","Email",c.email,"mailto:"+c.email);
contact("phone","Phone",c.phone,"tel:"+c.phone.replace(/[^+0-9]/g,""));
contact("chat","WhatsApp",c.whatsapp,"https://wa.me/"+c.whatsapp.replace(/\D/g,""));
contact("link","Website",c.website,c.website);
for(const item of c.links)contact("link",item.label,item.url,item.url);

// Encode the same contact in the downloadable file and the offline QR code.
function esc(s){return s.replace(/[\\;,]/g,"\\$&").replace(/\r?\n/g,"\\n")}
const record=[
  "BEGIN:VCARD","VERSION:3.0","N:"+esc(c.last)+";"+esc(c.first)+";;;","FN:"+esc(name),
  "ORG:"+esc(c.company),"TITLE:"+esc(c.role),
  c.phone&&"TEL;TYPE=CELL:"+esc(c.phone),c.email&&"EMAIL;TYPE=INTERNET:"+esc(c.email),
  c.website&&"URL:"+c.website,"END:VCARD"
].filter(Boolean).join("\r\n")+"\r\n";
$("#save").href=URL.createObjectURL(new Blob([record],{type:"text/vcard;charset=utf-8"}));
$("#save").download=name.replaceAll(" ","-")+".vcf";
const qr=qrcode(0,"M");
qrcode.stringToBytes=value=>Array.from(new TextEncoder().encode(value));
qr.addData(record,"Byte");
qr.make();
$("#code").innerHTML=qr.createSvgTag({cellSize:5,margin:20,scalable:true});
// Use a whole number of pixels per QR module, including a four-module quiet zone.
const modules=qr.getModuleCount()+8;
function fitCode(){
  const max=$("#flip").clientHeight*.88, ratio=window.devicePixelRatio||1;
  const size=Math.floor(max*ratio/modules)*modules/ratio;
  $("#code").style.width=(size>=max*.77?size:max)+"px";
}
new ResizeObserver(fitCode).observe($("#flip"));
fitCode();
function flip(){
  const state=$("#flip").getAttribute("aria-pressed")!=="true";
  $("#flip").setAttribute("aria-pressed",String(state));
  $("#flip").ariaLabel=state?"Show business card":"Show contact QR code";
  $(".front").setAttribute("aria-hidden",String(state));
  $(".back").setAttribute("aria-hidden",String(!state));
  $("#qr span").textContent=state?"Flip back":"QR code";
}
$("#flip").onclick=$("#qr").onclick=flip;
const details=[name,c.role,c.company,c.city,c.email,c.phone,c.website].filter(Boolean).join("\n");
$("#share").onclick=async()=>{
  const data=c.publicURL?{title:name,url:c.publicURL}:{title:name,text:details};
  if(navigator.share){
    try{await navigator.share(data);return}catch(e){if(e.name==="AbortError")return}
  }
  sheet(c.publicURL||details);
};
$("#close").onclick=()=>$("dialog").close();
$("#copy").onclick=()=>copy($("textarea").value);
