const symbols={
  sum:"M4 10h13m-6-6v13M25 5l10 10M35 5 25 15M4 29h13M24 26h13m-13 6h13",
  atom:"M22 20a2 2 0 1 1-4 0 2 2 0 1 1 4 0M33 7C43 17 17 43 7 33S23-3 33 7ZM7 7C-3 17 23 43 33 33S17-3 7 7Z",
  letters:"M2 32 12 7l10 25M6 23h12m19-5v14m0-7a7 7 0 1 1-14 0 7 7 0 1 1 14 0",
  book:"M20 10q-8-6-17-3v24q9-3 17 3 8-6 17-3V7q-9-3-17 3v24M8 14l7 1m-7 5 7 1m10-6 7-1m-7 7 7-1"
};
const year=n=>tr("Year ","Tahun ")+n;
const day=n=>tr(["","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],["","Isnin","Selasa","Rabu","Khamis","Jumaat","Sabtu","Ahad"])[n];
const years=[...new Set(site.timetable.flatMap(row=>row[0]))].sort((a,b)=>a-b);
function yearOptions(select){setOptions(select,years.map(n=>[n,year(n)]))}
function finder(){
  const level=Number($("#year").value),subject=Number($("#subject").value);
  const choices=site.timetable.filter(([group,i])=>group.includes(level)&&(subject===-1||i===subject));
  const rows=$("#rows");
  rows.replaceChildren();
  for(const [,i,d,time] of choices){
    const s=site.subjects[i];
    const row=make("div","","row");
    for(const [main,sub] of [[local(s.name),s.tutor],[day(d),time],[rm(s.fee),tr("per month","sebulan")]]){
      const cell=make("div");
      cell.append(make("b",main),make("small",sub));
      row.append(cell);
    }
    row.append(button(tr("Free trial →","Cuba percuma →"),()=>trial(level,i,d,time),"btn"));
    rows.append(row);
  }
  if(!choices.length) rows.append(make("p",tr("No matching class. Try another subject.","Tiada kelas sepadan. Cuba subjek lain.")));
}
// The parent chooses the class. No child's contact details are needed.
function trial(level,subject,weekday,time){
  const form=make("form"), draft=make("div");
  function list(label,id){
    const field=make("label",label);
    const select=make("select");
    select.id=id;
    field.append(select);
    form.append(field);
    return select;
  }
  const selectedYear=list(tr("School year","Tahun"),"trial-year");
  yearOptions(selectedYear);
  selectedYear.value=level;
  const slot=list(tr("Class","Kelas"),"trial-slot");
  const summary=make("p");
  const submit=make("button",tr("Review request →","Semak permintaan →"),"btn");
  form.append(summary,submit);
  function refresh(){
    const options=[];
    site.timetable.forEach(([group,i,d,h],index)=>{
      if(group.includes(+selectedYear.value))options.push([index,local(site.subjects[i].name)+" · "+day(d)+" "+h]);
    });
    setOptions(slot,options);
    const match=site.timetable.findIndex(([group,i,d,h])=>group.includes(+selectedYear.value)&&i===subject&&(!weekday||d===weekday&&time===h));
    if(match>=0)slot.value=match;
    describe();
  }
  function describe(){
    const [,i]=site.timetable[+slot.value];
    summary.textContent=site.subjects[i].tutor+" · "+rm(site.subjects[i].fee)+tr(" / month after trial"," / bulan selepas percubaan");
    draft.replaceChildren();
  }
  selectedYear.onchange=refresh;
  slot.onchange=describe;
  refresh();
  form.onsubmit=e=>{
    e.preventDefault();
    if(site.classroomDemo)return school.trialRequest(+selectedYear.value,+slot.value);
    const message=tr("Hi, may I request a free trial at ","Hai, boleh saya mohon kelas percubaan percuma di ")+site.name+"?\n"+
      year(selectedYear.value)+" · "+slot.selectedOptions[0].text;
    draft.replaceChildren(make("div",message,"draft"),channels(message),
      make("p",tr("The centre will confirm the date and seat.","Pihak pusat akan mengesahkan tarikh dan tempat.")));
    draft.scrollIntoView({block:"nearest"});
  };
  openPanel(tr("Book a free trial","Kelas percubaan percuma"),form,draft);
}
all("[data-trial]").forEach(b=>b.onclick=()=>trial(+$("#year").value,+$("#subject").value));
$("#year").onchange=$("#subject").onchange=finder;
function render(){
  $("#drawing").replaceChildren(picture(site.illustration,tr("Two pupils imagine a rocket lifting off from their book.","Dua murid membayangkan roket terbang dari buku mereka.")));
  const facts=[tr("Up to "+site.size+" per class","Maksimum "+site.size+" murid"),tr("Weekly lessons","Kelas mingguan"),
    tr("Progress notes","Laporan kemajuan"),tr("Free trial class","Percubaan percuma")];
  $("#facts").replaceChildren(...facts.map((text,i)=>{
    const span=make("span",text);
    span.prepend(make("i",["✹","✎","✦","☀"][i]));
    return span;
  }));
  yearOptions($("#year"));
  setOptions($("#subject"),[[-1,tr("All subjects","Semua subjek")],...site.subjects.map((s,i)=>[i,local(s.name)])]);
  $(".subjects").replaceChildren(...site.subjects.map((subject,i)=>{
    const card=button("",()=>{
      $("#subject").value=i;
      finder();
      $("#classes").scrollIntoView();
    });
    const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("viewBox","0 0 40 40");
    const path=document.createElementNS(svg.namespaceURI,"path");
    path.setAttribute("d",symbols[subject.icon]||symbols.book);
    svg.append(path);
    card.append(svg,make("h3",local(subject.name)),make("p",local(subject.about)),make("b",tr("See classes ↘","Lihat kelas ↘")));
    return card;
  }));
  $("#faq div").replaceChildren(...site.questions.map(item=>{
    const entry=make("details");
    entry.append(make("summary",local(item.q)),make("p",local(item.a)));
    return entry;
  }));
  finder();
}
render();
