const $ = selector => document.querySelector(selector);
let ms=cv.language==="ms",photo=Boolean(cv.photo);
const t=(en,bm)=>ms?bm:en;
const loc=x=>Array.isArray(x)?t(...x):x;
function make(tag,text=""){
  const el=document.createElement(tag);
  el.textContent=loc(text);
  return el;
}
const icons={
  pin:"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  email:"M2 5h20v14H2zM3 6l9 7 9-7",
  phone:"M5 3h4l2 5-3 3q2 4 6 6l3-3 5 2v4q-1 3-6 1Q6 18 3 8q-1-4 2-5Z",
  website:"M10 14l4-4M8 10l-4 4a4.25 4.25 0 0 0 6 6l4-4m-4-8 4-4a4.25 4.25 0 0 1 6 6l-4 4"
};
function line(icon,value,url){
  if(!value)return;
  const el=make(url?"a":"span",value);
  if(url)el.href=url;
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
  svg.setAttribute("viewBox","0 0 24 24");
  svg.setAttribute("aria-hidden","true");
  const path=document.createElementNS(svg.namespaceURI,"path");
  path.setAttribute("d",icons[icon]);
  svg.append(path);
  el.prepend(svg);
  $("address").append(el);
}
document.title=cv.name+" — CV";
$("h1").textContent=cv.name;
if(cv.photo)$("aside img").src=cv.photo;
$("#photo").hidden=!cv.photo;
line("pin",cv.city);
line("email",cv.email,"mailto:"+cv.email);
line("phone",cv.phone,"tel:"+cv.phone.replace(/[^+0-9]/g,""));
line("website",cv.website.replace(/^https?:\/\//,""),cv.website);
function render(){
  document.documentElement.lang=t("en","ms");
  $("#language").textContent=t("BM","EN");
  $("#language").ariaLabel=t("Bahasa Melayu","English");
  $("#doc").textContent=t("Résumé","Resume");
  $("aside img").hidden=!photo;
  $("#photo").textContent=photo?t("Hide photo","Sorok foto"):t("Show photo","Tunjuk foto");
  $("#print span").textContent=t("Print / Save PDF","Cetak / PDF");
  $(".identity p").textContent=loc(cv.title);
  $("#profile p").textContent=loc(cv.summary);
  const labels={profile:["Profile","Profil"],contact:["Contact","Hubungan"],history:["Experience","Pengalaman"],
    certs:["Certifications","Pensijilan"],skills:["Technical skills","Kemahiran teknikal"],
    education:["Education","Pendidikan"],languages:["Languages","Bahasa"]};
  for(const [id,label] of Object.entries(labels))$("#"+id+" h2").textContent=loc(label);
  $("#history div").replaceChildren(...cv.jobs.map(job=>{
    const article=make("article"), heading=make("div"),employer=make("p",job.company),list=make("ul");
    heading.append(make("h3",job.position),make("time",job.period));
    employer.append(make("span"," · "+job.city));
    list.append(...job.results.map(r=>make("li",r)));
    article.append(heading,employer,list);
    return article;
  }));
  $("#education div").replaceChildren(...cv.degrees.flatMap(x=>[make("b",x.name),make("p",x.school),make("time",x.year)]));
  $("#skills ul").replaceChildren(...cv.skills.map(x=>make("li",x)));
  $("#languages div").replaceChildren(...cv.languages.map(x=>make("p",x)));
  $("#certs div").replaceChildren(...cv.credentials.map(x=>{
    const row=make("p");row.append(make("span",x.name),make("time",x.year));return row;
  }));
  for(const [id,items] of Object.entries({certs:cv.credentials,education:cv.degrees,skills:cv.skills,languages:cv.languages}))$("#"+id).hidden=!items.length;
}
$("#photo").onclick=()=>{photo=!photo;render()};
$("#language").onclick=()=>{ms=!ms;render()};
$("#print").onclick=()=>window.print();
render();
