// Little Leap classroom demo. No accounts or remote student data.
const school=site.classroomDemo && (()=>{
  const t=tr, main=$("#campus"), bar=$("#roles");
  const today=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Kuala_Lumpur"}).format(new Date());
  const shift=(d,n)=>new Date(Date.parse(d)+86400000*n).toISOString().slice(0,10);
  const date=(d,opt={day:"numeric",month:"short"})=>new Date(d).toLocaleDateString(t("en-GB","ms-MY"),{...opt,timeZone:"UTC"});
  const base=structuredClone({subjects:site.subjects,times:site.timetable});
  const key="leap3"+location.pathname+JSON.stringify(base);
  const capacity=site.size;
  function seed(){
    const students=["Sofia Lim","Daniel Tan","Mei Chen","Aiman Lee","Priya Raj","Zara Wong","Lily Chan","Ben Teo","Arif Ali"].map((name,id)=>{
      const level=[4,3,4,2,1,2,5,6,5][id];
      return {name,level,classes:base.times.flatMap(([years],i)=>years.includes(level)?[i]:[]),paid:{}};
    });
    const tasks=[],posts=[];
    const examples=[
      [["Fractions at lunch","Pecahan waktu makan"],["A pizza has 8 equal slices. Four are eaten. What fraction remains? Explain your answer.","Piza dipotong kepada 8 bahagian. Empat dimakan. Berapakah pecahan yang tinggal? Terangkan."]],
      [["A different ending","Pengakhiran baharu"],["A key falls out of a library book. Write the next three sentences.","Kunci terjatuh daripada buku perpustakaan. Tulis tiga ayat seterusnya."]],
      [["Watching the sky","Memerhati langit"],["Describe the sky this morning. Which clues would help you predict rain?","Huraikan langit pagi ini. Apakah tanda yang membantu anda meramal hujan?"]],
      ["Cerita pendek","Tulis tiga ayat tentang sahabat baik anda."]
    ];
    base.times.forEach(([,s],i)=>{
      const [title,body]=examples[s%examples.length];
      const task={i,title,body,due:shift(today(),2+s),answers:{}};
      const ids=students.flatMap((p,id)=>p.classes.includes(i)?[id]:[]);
      ids.forEach((id,k)=>{
        if(k!==0)students[id].paid[i]=base.subjects[s].fee;
        if(k===1)task.answers[id]={body:["4/8 = 1/2","The key opened a box. Inside was a map. We set off at once.","Dark clouds can signal rain.","Sahabat saya baik hati."][s%4]};
        if(k===2||id===0&&s===1)task.answers[id]={body:["Half of the pizza.","The key was golden. I found a locked door. It opened into a garden.","It was cloudy.","Kami suka membaca."][s%4],mark:90,feedback:["Clear explanation. Well done!","Penerangan jelas. Syabas!"]};
      });
      tasks.push(task);
      if(s===0)tasks.push({i,title:["Fraction guide","Panduan pecahan"],material:true,answers:{},body:[
        "The denominator tells you how many equal parts make up the whole. The numerator counts the parts you have.\n\nExample: 2 pieces left out of 6 = 2/6. Divide both numbers by 2 to get 1/3.",
        "Penyebut ialah bilangan bahagian sama besar dalam satu keseluruhan. Pengangka ialah bilangan bahagian yang ada.\n\nContoh: 2 keping daripada 6 = 2/6. Bahagi kedua-duanya dengan 2 untuk mendapat 1/3."
      ]});
      posts.push({i,body:["Welcome! Start with the activity under Classwork. Bring your notebook to our next lesson.","Selamat datang! Mulakan aktiviti dalam Tugasan. Bawa buku nota ke kelas seterusnya."],comments:[]});
    });
    return {...structuredClone(base),day:today(),students,posts,tasks,roll:{},trials:[{name:"Kai Low",level:base.times[0][0][0],i:0}]};
  }
  function load(){
    try{const d=JSON.parse(sessionStorage.getItem(key));if(d?.day===today())return d}catch{}
    return seed();
  }
  let data=load(), pupil=0, role, tab, current, rollDate="";
  const people=i=>data.students.flatMap((p,id)=>p.classes.includes(i)?[id]:[]);
  const subject=i=>data.subjects[data.times[i][1]];
  const title=i=>local(subject(i).name);
  const group=i=>year(data.times[i][0].join("–"));
  const slot=i=>day(data.times[i][2])+" · "+data.times[i][3];
  const learner=()=>data.students[pupil];
  const staff=()=>role!=="student";
  const className=i=>title(i)+" · "+group(i);
  const fees=()=>t("Fees","Yuran"), attendance=()=>t("Attendance","Kehadiran"),students=()=>t("Students","Murid");
  const subjects=()=>t("Classes","Kelas"),assignments=()=>t("Classwork","Tugasan");
  function save(){
    site.timetable=data.times;site.subjects=data.subjects;
    try{sessionStorage.setItem(key,JSON.stringify(data))}catch{}
    finder();
  }
  const box=(cls,...children)=>{const n=make("div","",cls);n.append(...children);return n};
  const head=(...children)=>box("apart",...children);
  const sub=v=>make("span",v,"hint");
  const tag=(v,kind="")=>make("span",v,"stamp "+kind);
  const label=(v,n)=>{const l=make("label",v);l.append(n);return l};
  const btn=(v,f)=>button(v,f,"btn");
  const light=(v,f)=>button(v,f,"light");
  const link=(v,h,cls="")=>{const a=make("a",v,cls);a.href="#"+h;return a};
  const block=(heading,...items)=>box("paper",make("h2",heading),...items);
  const line=(title,detail,control="")=>box("item",box("",make("b",title),sub(detail)),control);
  function field(value="",type="text",min=0,max=100){
    const n=make(type==="area"?"textarea":"input");
    if(type!=="area")n.type=type;
    if(type==="number")Object.assign(n,{min,max,step:1});
    if(type==="text")n.pattern=".*\\S.*";
    n.required=true;n.maxLength=type==="area"?800:65;n.value=value;n.autocomplete="off";
    return n;
  }
  function select(options,value,aria){
    const n=make("select");setOptions(n,options);n.value=String(value);n.ariaLabel=aria;return n;
  }
  function form(heading,items,action,fn,cancel){
    const f=make("form","","lesson-form"),error=make("div","","warning");
    error.role="alert";f.append(...items,error,make("button",action,"btn"));
    if(cancel)f.append(light(t("Cancel","Batal"),cancel));
    f.onsubmit=e=>{
      e.preventDefault();
      if([...f.querySelectorAll("textarea[required]")].some(n=>!n.value.trim())){error.textContent=t("Add some text first.","Masukkan teks dahulu.");return}
      const result=fn();
      if(typeof result==="string"){error.textContent=result;return}
      modal.close();save();
      if(typeof result==="function")result();else route(false);
    };
    openPanel(heading,f);
  }
  function go(hash){if(location.hash==="#"+hash)route();else location.hash=hash}
  function trialRequest(level,i){
    const name=field("Jamie Tan");
    form(t("Try a class","Cuba kelas"),[line(title(i),year(level)+" · "+slot(i)),sub(t("Use a fictional student for this demo.","Gunakan nama murid rekaan untuk demo.")),label(t("Sample name","Nama contoh"),name)],
      t("Send trial request","Mohon percubaan"),()=>{
        data.trials.unshift({level,i,name:name.value.trim()});
        return ()=>go("admin/trials");
      });
  }
  function reset(){
    form(t("Reset classroom?","Set semula kelas?"),[sub(t("Restore all sample classes, grades, fees and enrolments in this tab.","Pulihkan semua kelas, markah, yuran dan pendaftaran contoh dalam tab ini."))],t("Reset demo","Set semula"),()=>{
      data=seed();pupil=0;rollDate="";return ()=>{render();go("student")};
    });
  }
  function setupNav(){
    const views=box("views");
    for(const [id,title] of [["home",t("Centre","Pusat")],["student",t("Student","Murid")],["teacher",t("Teacher","Guru")],["admin","Admin"]]){
      const a=link(title,id);
      if((role||"home")===id)a.setAttribute("aria-current","page");views.append(a);
    }
    bar.hidden=false;bar.replaceChildren(box("wrap apart",make("b",t("✦  Classroom demo","✦  Demo kelas")),views));
    if(!role)return;
    const entries=role==="admin"?[["",t("Overview","Ringkasan")],["trials",t("Trials","Percubaan")],["students",students()],["classes",subjects()],["fees",fees()]]:
      [["",subjects()],["agenda",t("To-do","Tugasan")],["week",t("Timetable","Jadual")],...(staff()?[]:[["progress",t("Progress","Kemajuan")]])];
    const menu=box("class-menu");
    for(const [id,title] of entries){
      const a=link(title,role+(id?"/"+id:""));if(tab===id||tab==="room"&&id==="")a.setAttribute("aria-current","page");menu.append(a);
    }
    const brand=$(".brand").cloneNode(true);
    const tools=box("class-tools",button(t("BM","EN"),language),light(t("Reset demo","Set semula"),reset));
    main.replaceChildren(box("school-top",box("wrap apart",brand,menu,tools)));
  }
  const courseIDs=()=>staff()?data.times.map((_,i)=>i):learner().classes;
  function avatar(name){return make("span",name.split(/\s+/).map(s=>s[0]).join("").slice(0,2).toUpperCase(),"avatar")}
  function classCard(i){
    const s=subject(i),color=data.times[i][1]%4;
    const a=link("",role+"/room/"+i,"class-card shade"+color);
    const icon=$(".subjects").children[data.times[i][1]].querySelector("svg").cloneNode(true);
    a.append(box("course-cover",head(tag(group(i)),icon),make("h2",title(i)),make("b",s.tutor)),
      box("class-base",sub(slot(i)),head(make("b",staff()?people(i).length+" / "+capacity+" "+students():taskStatus(i)),make("strong","↗"))));
    return a;
  }
  const waiting=task=>Object.values(task.answers).filter(a=>a.mark===undefined).length;
  function taskStatus(i){
    const n=data.tasks.filter(task=>task.i===i&&!task.material&&!task.answers[pupil]).length;
    return n?n+t(" to do"," tugasan"):t("All caught up","Semua selesai");
  }
  function home(){
    const grid=box("class-grid",...courseIDs().map(classCard));
    if(!grid.children.length)grid.append(sub(t("Ask the admin to enrol this student.","Minta admin mendaftarkan murid ini.")));
    const hero=box("welcome",box("",make("h1",staff()?t("Teacher’s desk","Meja guru"):t("Hi, ","Hai, ")+learner().name.split(" ")[0]+"!"),
      make("p",staff()?t("Choose a class to post a lesson, mark work or take attendance.","Pilih kelas untuk berkongsi pelajaran, menyemak tugasan atau mengambil kehadiran."):
        t("Choose a class to see your lessons, tasks and messages.","Pilih kelas untuk melihat pelajaran, tugasan dan mesej."))),picture(site.illustration,""));
    const due=todo().length;
    return [hero,box("apart section-name",make("h2",staff()?subjects():t("My classes","Kelas saya")),link((staff()?t("To mark","Perlu disemak"):t("To do","Tugasan"))+" · "+due+" →",role+"/agenda","light")),grid];
  }
  function workRow(task){
    const a=task.answers[pupil],pending=waiting(task);
    const state=task.material?tag(t("Material","Bahan"),"green"):staff()?tag(pending+t(" to mark"," perlu disemak"),pending?"yellow":"green"):
      !a?tag(t("To do","Belum siap"),"yellow"):tag(a.mark===undefined?t("Turned in","Dihantar"):a.mark+"/100","green");
    const b=button("",()=>workDetail(task),"item assignment");
    b.append(box("",make("b",local(task.title)),sub(className(task.i)+(task.material?"":" · "+t("Due ","Tarikh akhir ")+date(task.due)))),box("inline",state,"→"));return b;
  }
  const todo=()=>data.tasks.filter(q=>!q.material&&courseIDs().includes(q.i)&&(staff()?waiting(q):!q.answers[pupil])).sort((a,b)=>a.due.localeCompare(b.due));
  function workDetail(task){
    const heading=local(task.title),details=make("p",local(task.body));
    if(task.material){openPanel(heading,details,staff()?light(t("Remove material","Padam bahan"),()=>removeWork(task)):"");return}
    if(staff()){
      const rows=people(task.i).map(id=>{
        const a=task.answers[id];
        return line(data.students[id].name,a?a.mark===undefined?t("Turned in","Dihantar"):a.mark+"/100":t("Not submitted","Belum dihantar"),a?light(t("Review","Semak"),()=>{
          const score=field(a.mark??90,"number"),note=field(local(a.feedback||""),"area");
          form(data.students[id].name,[make("p",a.body),label(t("Mark out of 100","Markah daripada 100"),score),label(t("Feedback","Maklum balas"),note)],
          t("Return to student","Pulangkan kepada murid"),()=>{
            a.mark=+score.value;a.feedback=note.value.trim();return ()=>{route(false);workDetail(task)};
          });
        }):"");
      });
      openPanel(heading,details,...rows,light(t("Remove assignment","Padam tugasan"),()=>removeWork(task)));return;
    }
    const a=task.answers[pupil];
    if(a?.mark!==undefined){
      openPanel(heading,details,line(t("Your mark","Markah anda"),a.mark+"/100"),make("p",local(a.feedback)),line(t("Your answer","Jawapan anda"),a.body));return;
    }
    const answer=field(a?.body||"","area");
    answer.placeholder=t("Write your answer here…","Tulis jawapan di sini…");
    form(heading,[sub(t("Due ","Tarikh akhir ")+date(task.due)),details,label(t("Your answer","Jawapan anda"),answer)],
      a?t("Update submission","Kemaskini jawapan"):t("Turn in","Hantar"),()=>{
        task.answers[pupil]={body:answer.value.trim()};
        return ()=>{route(false);openPanel(t("Work turned in","Tugasan dihantar"),make("p",heading),
          btn(t("Review as teacher →","Semak sebagai guru →"),()=>{modal.close();go("teacher/room/"+task.i+"/work")}))};
      });
  }
  function removeWork(task){
    form(t("Remove from class?","Padam daripada kelas?"),[sub(t("This also removes submissions for this activity.","Jawapan aktiviti ini juga akan dipadam."))],t("Remove","Padam"),()=>{
      data.tasks=data.tasks.filter(q=>q!==task);
    },()=>workDetail(task));
  }
  function publish(i,kind){
    const title=field(),body=field("","area"),due=field(shift(today(),7),"date");due.min=today();
    const post=kind==="post",material=kind==="material";
    form(post?t("Announcement","Pengumuman"):material?t("New material","Bahan baharu"):t("New assignment","Tugasan baharu"),
      [sub(className(i)),...post?[]:[label(t("Title","Tajuk"),title)],label(t("Message or instructions","Mesej atau arahan"),body),...(post||material?[]:[label(t("Due date","Tarikh akhir"),due)])],
      t("Publish","Terbitkan"),()=>{
        const item={i,body:body.value.trim()};
        if(post)data.posts.unshift({...item,comments:[]});
        else data.tasks.unshift({...item,title:title.value.trim(),due:due.value,material,answers:{}});
      });
  }
  function feed(i){
    const list=box("stack");
    if(staff())list.append(btn(t("+ Announcement","+ Pengumuman"),()=>publish(i,"post")));
    for(const post of data.posts.filter(x=>x.i===i)){
      const name=subject(i).tutor;
      const item=box("paper post",box("inline",avatar(name),box("",make("b",name),sub(t("Announcement","Pengumuman")))),make("p",local(post.body)));
      for(const comment of post.comments)item.append(line(comment.name,comment.body));
      const message=field();message.maxLength=250;message.placeholder=t("Write a class comment","Tulis komen kelas");message.ariaLabel=message.placeholder;
      const f=make("form","","comment");f.append(message,make("button",t("Post","Hantar"),"light"));
      f.onsubmit=e=>{e.preventDefault();post.comments.push({name:staff()?name:learner().name,body:message.value.trim()});save();route(false)};
      item.append(f);list.append(item);
    }
    return list;
  }

  function roll(i){
    const d=field(rollDate||today(),"date");d.max=today();d.ariaLabel=attendance();
    const status=["",t("Present","Hadir"),t("Absent","Tidak hadir"),t("Late","Lewat")];
    const rows=box("");
    function draw(){
      rows.replaceChildren();
      if(!d.value||!d.checkValidity())return;
      const id=i+"@"+d.value, values=data.roll[id]||{};
      for(const n of people(i)){
        const picker=select(status.map((s,k)=>[k,s||"—"]),values[n]||0,data.students[n].name);
        picker.onchange=()=>{values[n]=+picker.value;data.roll[id]=values;save()};
        rows.append(line(data.students[n].name,year(data.students[n].level),picker));
      }
    }
    d.onchange=()=>{rollDate=d.value;draw()};draw();
    return block(attendance(),head(d,sub(t("Changes saved automatically","Disimpan secara automatik"))),rows);
  }
  function room(i,page){
    const nav=box("class-menu");
    for(const [slug,label] of [["feed",t("Stream","Suapan")],["work",assignments()],["people",t("People","Ahli")],...(staff()?[["attendance",attendance()]]:[])]){
      const a=link(label,role+"/room/"+i+"/"+slug);if(slug===page)a.setAttribute("aria-current","page");nav.append(a);
    }
    const hero=box("course-title shade"+data.times[i][1]%4,tag(group(i)),make("h1",title(i)),make("p",subject(i).tutor+" · "+slot(i)));
    const tasks=data.tasks.filter(q=>q.i===i);
    const todoItems=todo().filter(q=>q.i===i);
    let content=box("split-school",feed(i),block(staff()?t("Ready to mark","Sedia disemak"):t("Up next","Seterusnya"),...todoItems.length?todoItems.map(workRow):[sub(t("Nothing pending","Semua selesai"))]));
    if(page==="work"){
      const tools=staff()?box("inline",btn(t("+ Assignment","+ Tugasan"),()=>publish(i,"task")),light(t("+ Material","+ Bahan"),()=>publish(i,"material"))):"";
      content=block(assignments(),tools,...tasks.map(workRow));
    }
    if(page==="people")content=block(t("Class members","Ahli kelas"),line(subject(i).tutor,t("Teacher","Guru")),...people(i).map(n=>line(data.students[n].name,year(data.students[n].level),avatar(data.students[n].name))));
    if(page==="attendance"&&staff())content=roll(i);
    return [hero,nav,content];
  }
  function progress(){
    const rows=learner().classes.map(i=>{
      const marks=Object.entries(data.roll).filter(([k,r])=>k.startsWith(i+"@")&&r[pupil]).map(([,r])=>r[pupil]);
      return line(title(i),attendance()+" · "+(marks.length?marks.filter(n=>n!==2).length+"/"+marks.length:"—"),payment(learner(),i,false));
    });
    const graded=data.tasks.filter(q=>learner().classes.includes(q.i)&&q.answers[pupil]?.mark!==undefined);
    return [block(t("My progress","Kemajuan saya"),...rows),block(t("Returned work","Tugasan disemak"),...graded.length?graded.map(workRow):[sub(t("No grades yet.","Belum ada markah."))])];
  }
  function enrol(trial=null,existing=null){
    const name=field((existing||trial)?.name||"Amir Tan");
    const level=select(years.map(n=>[n,year(n)]),(existing||trial)?.level||years[0],t("Year","Tahun"));
    const choices=box("checks");
    function refresh(){
      choices.replaceChildren();
      data.times.forEach(([group],i)=>{
        if(!group.includes(+level.value))return;
        const check=make("input");check.type="checkbox";check.value=i;
        check.checked=!!existing?.classes.includes(i)||trial?.i===i;
        check.disabled=!check.checked && people(i).length>=capacity;
        const l=label(title(i)+" · "+slot(i)+(check.disabled?t(" · Full"," · Penuh"):""),check);
        choices.append(l);
      });
    }
    level.onchange=refresh;refresh();
    form(existing?t("Edit student","Sunting murid"):t("Enrol student","Daftar murid"),
      [sub(t("Fictional names only.","Nama rekaan sahaja.")),label(t("Student name","Nama murid"),name),label(t("School year","Tahun"),level),choices],t("Save enrolment","Simpan pendaftaran"),()=>{
        const classes=[...choices.querySelectorAll(":checked")].map(n=>Number(n.value));
        if(!classes.length)return t("Select at least one class.","Pilih sekurang-kurangnya satu kelas.");
        const student={name:name.value.trim(),level:+level.value,classes};
        if(existing)Object.assign(existing,student);else data.students.push({...student,paid:{}});
        if(trial)trial.student=data.students.length-1;
      });
  }
  function payment(p,i,manage){
    const paid=p.paid[i]!==undefined, amount=rm(paid?p.paid[i]:subject(i).fee);
    const status=tag(amount+" · "+(paid?t("Paid","Dibayar"):t("Due","Belum bayar")),paid?"green":"yellow");
    if(!manage)return status;
    const action=paid?t("Undo payment","Batal bayaran"):t("Record payment","Rekod bayaran");
    return box("inline",status,light(action,()=>form(action,[line(p.name,className(i),amount),sub(t("This is a sample payment.","Ini bayaran contoh."))],t("Confirm","Sahkan"),()=>{
      if(paid)delete p.paid[i];else p.paid[i]=subject(i).fee;
    })));
  }
  function addClass(){
    const subjectName=field("Creative writing"),teacher=field("Ms Noor"),fee=field(120,"number",0,9999);
    const groups=[...new Set(data.times.map(r=>r[0].join("–")))];
    const group=select(groups.map((g,i)=>[i,year(g)]),0,t("School year","Tahun"));
    const weekday=select([1,2,3,4,5,6,7].map(n=>[n,day(n)]),3,t("Day","Hari"));
    const time=field("3:00 – 4:15 pm");
    form(t("Create class","Tambah kelas"),[
      label(t("New subject","Subjek baharu"),subjectName),label(t("Teacher","Guru"),teacher),
      label(t("School year","Tahun"),group),label(t("Day","Hari"),weekday),
      label(t("Time","Waktu"),time),label(t("Monthly fee (RM)","Yuran bulanan (RM)"),fee)
    ],t("Create class","Tambah kelas"),()=>{
      const subject=subjectName.value.trim();
      if(data.subjects.some(s=>local(s.name).toLowerCase()===subject.toLowerCase()))return t("Choose a new subject name.","Pilih nama subjek baharu.");
      const n=data.subjects.length,i=data.times.length;
      data.subjects.push({name:subject,tutor:teacher.value.trim(),fee:+fee.value,icon:"book",about:["Explore this subject in a small group.","Pelajari subjek ini dalam kumpulan kecil."]});
      data.times.push([groups[+group.value].split("–").map(Number),n,+weekday.value,time.value.trim()]);
      data.posts.unshift({i,body:["Welcome to our new class!","Selamat datang ke kelas baharu!"],comments:[]});
      return ()=>{render();route(false)};
    });
  }
  function editClass(i){
    const s=subject(i),row=data.times[i],week=select([1,2,3,4,5,6,7].map(d=>[d,day(d)]),row[2],t("Day","Hari"));
    const time=field(row[3]),tutor=field(s.tutor),fee=field(s.fee,"number",0,9999);
    form(className(i),[label(t("Day","Hari"),week),label(t("Time","Waktu"),time),
      sub(t("Tutor and rate apply to all groups for this subject. Recorded payments keep their original value.","Guru dan kadar untuk semua kumpulan subjek ini. Bayaran direkod kekal.")),
      label(t("Teacher","Guru"),tutor),label(t("Monthly fee (RM)","Yuran bulanan (RM)"),fee)],t("Save changes","Simpan perubahan"),()=>{
        row[2]=+week.value;row[3]=time.value.trim();s.tutor=tutor.value.trim();s.fee=+fee.value;
      });
  }
  function admin(){
    const bills=data.students.flatMap(p=>p.classes.map(i=>({p,i})));
    const due=bills.filter(({p,i})=>p.paid[i]===undefined).reduce((sum,{i})=>sum+subject(i).fee,0);
    const paid=bills.reduce((sum,{p,i})=>sum+(p.paid[i]||0),0);
    const trials=()=>data.trials.map(r=>{
      const student=r.student!==undefined;
      const actions=student?tag(t("Enrolled","Berdaftar"),"green"):r.closed?tag(t("Closed","Ditutup")):
        box("inline",!r.confirmed?light(t("Confirm trial","Sahkan percubaan"),()=>{r.confirmed=true;save();route(false)}):
        btn(t("Enrol","Daftar"),()=>enrol(r)),light(t("Decline","Tolak"),()=>{r.closed=true;save();route(false)}));
      return line(r.name+" · "+year(r.level),title(r.i)+" · "+slot(r.i),actions);
    });
    const classes=data.times.map((_,i)=>line(className(i),subject(i).tutor+" · "+slot(i)+" · "+rm(subject(i).fee),
      box("inline",tag(people(i).length+"/"+capacity),light(t("Edit","Sunting"),()=>editClass(i)),link(t("Open →","Buka →"),"teacher/room/"+i,"light"))));
    if(tab==="trials")return [block(t("Trial requests","Permohonan percubaan"),...trials())];
    if(tab==="classes")return [block(t("Classes & teachers","Kelas dan guru"),btn(t("+ Create class","+ Tambah kelas"),addClass),...classes)];
    if(tab==="students")return [block(students(),btn(t("+ Add student","+ Tambah murid"),()=>enrol()),
      ...data.students.map((p,id)=>line(p.name,year(p.level)+" · "+p.classes.map(title).join(", "),box("inline",
        light(t("Edit","Sunting"),()=>enrol(null,p)),light(t("View as student","Paparan murid"),()=>{pupil=id;go("student")})))))];
    if(tab==="fees"){
      const list=box(""),picker=select([[-1,t("All students","Semua murid")],...data.students.map((p,i)=>[i,p.name])],-1,students());
      const draw=()=>list.replaceChildren(...bills.filter(({p})=>+picker.value===-1||data.students[+picker.value]===p)
        .map(({p,i})=>line(p.name,title(i),payment(p,i,true))));
      picker.onchange=draw;draw();
      return [block(fees()+" · "+date(today(),{month:"long",year:"numeric"}),head(picker,tag(t("Collected ","Diterima ")+rm(paid),"green")),list)];
    }
    const metric=(caption,val,hash,shade)=>{const a=link("","admin/"+hash,"stat shade"+shade);a.append(make("b",caption),make("h2",val+" ↗"));return a};
    return [head(make("h1",t("Centre overview","Ringkasan pusat")),btn(t("+ Add student","+ Tambah murid"),()=>enrol())),
      box("stats",metric(students(),data.students.length,"students",0),metric(subjects(),data.times.length,"classes",1),
        metric(t("Collected","Diterima"),rm(paid),"fees",2),metric(t("Outstanding","Tertunggak"),rm(due),"fees",3)),
      block(t("Trial requests","Permohonan percubaan"),...trials().slice(0,3),link(t("All trials →","Semua percubaan →"),"admin/trials","light")),
      block(t("Class management","Pengurusan kelas"),...classes.slice(0,4),link(t("All classes →","Semua kelas →"),"admin/classes","light"))];
  }
  function language(){ms=!ms;translate();render();route()}
  function route(top=true){
    const [part,view="",id,page="feed"]=location.hash.slice(1).split("/");
    if(modal.open)modal.close();
    role=["student","teacher","admin"].includes(part)?part:"";tab=view;current=Number(id);
    $("#centre").hidden=!!role;main.hidden=!role;main.replaceChildren();
    setupNav();document.title=site.name+" | "+local(site.description);
    if(!role){
      if(!part||part==="home")window.scrollTo(0,0);else document.getElementById(part)?.scrollIntoView();
      return;
    }
    const area=box("wrap desk");
    if(!staff()){
      const who=select(data.students.map((p,i)=>[i,p.name+" · "+year(p.level)]),pupil,t("Student","Murid"));
      who.onchange=()=>{pupil=+who.value;go("student")};
      area.append(box("identity",avatar(learner().name),who));
    }
    let content;
    if(role==="admin")content=admin();
    else if(tab==="room"&&courseIDs().includes(current))content=room(current,page);
    else if(tab==="progress"&&!staff())content=progress();
    else if(tab==="agenda")content=[block(staff()?t("To mark","Perlu disemak"):t("To do","Tugasan"),...todo().length?todo().map(workRow):[sub(t("Nothing pending","Semua selesai"))])];
    else if(tab==="week")content=[block(t("Weekly timetable","Jadual mingguan"),...courseIDs().slice().sort((a,b)=>data.times[a][2]-data.times[b][2]).map(i=>line(className(i),slot(i),link(t("Open →","Buka →"),role+"/room/"+i,"light"))))];
    else content=home();
    area.append(...content,sub(t("Classroom demo · Fictional records in this tab only","Demo kelas · Rekod rekaan dalam tab ini sahaja")));
    main.append(area);
    if(top)window.scrollTo({top:0,behavior:"instant"});
  }
  $("#language").onclick=language;save();render();window.addEventListener("hashchange",()=>route());route();
  return {trialRequest};
})();
