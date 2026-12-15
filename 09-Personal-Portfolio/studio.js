const $=s=>document.querySelector(s);
const d=designer, name=d.first+" "+d.last;
document.title=name+" — "+d.role;
$("#logo").textContent=d.initials;
$(".status").textContent=d.available?"Available for work":"Currently booked";
$(".status").classList.toggle("busy",!d.available);
$("h1 span").textContent=d.first;
$("h1 span:last-child").textContent=d.last;
// Narrow the poster lettering for longer names.
const factor=Math.min(1,4/d.first.length,3/d.last.length);
if(factor<1)$("h1").style.fontSize="min("+(15.7*factor)+"vw,"+(270*factor)+"px)";
$("#portrait").src="assets/"+d.portrait+".webp";
$("#portrait").alt=name;
$(".city").textContent=d.location;
$(".bio h2").textContent=d.role;
$(".bio p").textContent=d.intro;
$("#about p").textContent=d.about;
for (const service of d.services) {
  const li=document.createElement("li");
  li.textContent=service;
  $("ul").append(li);
}
$("sup").textContent="("+String(d.projects.length).padStart(2,"0")+")";
const viewer=$("#story");
function show(index) {
  const project=d.projects[index];
  $("#story img").src="assets/"+project.image+".webp";
  $("#story img").alt=project.alt;
  $("#story small").textContent=project.category+" / "+project.year;
  $("#projectName").textContent=project.title;
  $(".copy p").textContent=project.brief;
  $(".copy p:last-of-type").textContent=project.response;
  $("#next").onclick=()=>show((index+1)%d.projects.length);
  $("#next").hidden=d.projects.length<2;
  if(!viewer.open)viewer.showModal();
  viewer.scrollTop=0;
  $(".close").focus({preventScroll:true});
}
d.projects.forEach((item,index)=>{
  const button=document.createElement("button");
  button.className="project";
  button.innerHTML="<div><img></div><b></b><small><span></span></small>";
  const img=button.querySelector("img");
  img.src="assets/"+item.image+".webp";
  img.alt=item.alt;
  button.querySelector("b").textContent=item.title;
  button.querySelector("small").prepend(item.category);
  button.querySelector("span").textContent=item.year;
  button.onclick=()=>show(index);
  $("#projects").append(button);
});
function mode(list){
  $("#projects").classList.toggle("rows",list);
  $("#list").setAttribute("aria-pressed",String(list));
  $("#grid").setAttribute("aria-pressed",String(!list));
}
$("#list").onclick=()=>mode(true);
$("#grid").onclick=()=>mode(false);
document.querySelectorAll(".close").forEach(b=>b.onclick=()=>b.parentNode.close());
document.querySelectorAll(".contact").forEach(b=>b.onclick=()=>$("#hello").showModal());
$("form").oninput=()=>{$("output").textContent="";$("#mail").hidden=true};
$("form").onsubmit=e=>{
  e.preventDefault();
  const data=new FormData(e.target), person=data.get("person").trim(),message=data.get("message").trim();
  if(!message){$("output").textContent="Please describe your project.";return}
  const body=message+"\n\n"+person;
  $("output").textContent=d.email?"Your draft is ready.":"Preview only. No message was sent.\n\n"+body;
  $("#mail").hidden=!d.email;
  $("#mail").href="mailto:"+d.email+"?subject="+encodeURIComponent("Project enquiry from "+person)+"&body="+encodeURIComponent(body);
};
