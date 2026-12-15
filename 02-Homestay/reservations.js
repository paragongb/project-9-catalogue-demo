"use strict";
// Single-property simulator. All screens share one set of reservations in this tab.
const demo = stay.reservationDemo && (() => {
  const L = (en, ms) => lang === "ms" ? ms : en;
  const statuses = () => [
    L("Requested","Dimohon"), L("Confirmed","Disahkan"), L("Paid","Dibayar"),
    L("Checked in","Sudah masuk"), L("Checked out","Sudah keluar"), L("Cancelled","Dibatalkan")
  ];
  const key = "villa-demo:v2:" + location.pathname + JSON.stringify([
    stay.name,stay.rooms,stay.standard,stay.weekend,stay.cleaning,stay.minNights,stay.guests,stay.blocked
  ]);
  const desk = $("#desk");
  const switcher = $("#switcher");
  const compact = day => fmt(day,{day:"numeric",month:"short"});
  const paid = r => r.state >= 2 && r.state <= 4;
  const total = r => cost(r.first,r.last,roomById(r.room)).total;
  const ref = r => "RH-" + r.id;
  const period = r => (dateOf(r.first).getUTCFullYear() === dateOf(r.last).getUTCFullYear() ? compact(r.first) : fmt(r.first)) + " – " + fmt(r.last);
  const includes = (r,d) => r.state !== 5 && r.first <= d && r.last > d;
  let showing = monthOf(today()), filter = "all", search = "";
  let hostRoom=stay.rooms[0].id;
  function occupy(r) {
    if (r.state!==5) hold(r.room,r.first,r.last);
  }
  function seed() {
    clearInventory();
    const bookings = [];
    function add(id,name,room,offset,length,size,state,mine=false) {
      length = Math.max(length,stay.minNights);
      const first = nextFree(today()+offset,length,room,1);
      if (state >= 3 && first !== today()+offset) return;
      const r = {id,name,room,first,last:first+length,size:Math.min(roomById(room).guests,size),state,mine,note:""};
      bookings.push(r);
      occupy(r);
    }
    const garden=stay.rooms[0].id, pool=stay.rooms[1]?.id || garden, family=stay.rooms[2]?.id || garden;
    add(1041,"Amir Hakim",family,-Math.max(3,stay.minNights),3,4,4);
    add(1042,"Mei Tan",garden,0,2,2,3);
    add(1043,"Irfan Aziz","villa",6,3,5,2);
    add(1044,"Hannah Lee",pool,12,2,2,1,true);
    add(1045,"Nur Aina",family,18,3,4,0,true);
    add(1046,"Daniel Wong",garden,12,2,2,0);
    return {day:today(),bookings,closures:[],next:1047};
  }
  function load() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(key));
      if (saved?.day === today()) return saved;
    } catch {} // A file opened with storage disabled still works in memory.
    return seed();
  }
  let data = load();
  function sync() {
    clearInventory();
    data.closures.forEach(c => hold(c.room,c.day,c.day+1));
    data.bookings.forEach(occupy);
    if (start !== null && !fits(start,end ?? start+stay.minNights)) {
      start=end=selectedRoom=null;
      roomFilter="";
    }
    renderBooking();
    try { sessionStorage.setItem(key, JSON.stringify(data)); } catch {}
  }

  // DOM helpers keep all entered guest text out of HTML and URLs.
  function el(tag,cls,...children) {
    const node = make(tag);
    node.className = cls;
    node.append(...children);
    return node;
  }
  const box = (cls,...children) => el("div",cls,...children);
  const muted = text => el("p","subtle",text);
  const icon = name => draw(make("i"),name);
  function action(label,fn,cls="pill") {
    const btn = el("button",cls,label);
    btn.type = "button";
    btn.onclick = fn;
    return btn;
  }
  function link(text,hash,cls="",symbol="") {
    const a = el("a",cls,text);
    a.href = "#"+hash;
    if (symbol) a.prepend(icon(symbol));
    return a;
  }
  const badge = r => el("span","status s"+r.state,statuses()[r.state]);
  function ask(title,info,label,fn) {
    const modal = $("#confirm-action");
    $("#confirm-title").textContent = title;
    $("#confirm-action p").textContent = info;
    const ok = $("#confirm-action .pill");
    ok.textContent = label;
    ok.onclick = () => { modal.close(); fn(); };
    const back = $("#confirm-action .secondary");
    back.textContent = L("Go back","Kembali");
    back.onclick = () => modal.close();
    modal.showModal();
    back.focus();
  }
  function reset() {
    ask(L("Reset demo?","Tetapkan semula demo?"),
      L("Clear your changes in this tab and restore the sample bookings.","Padam perubahan dalam tab ini dan pulihkan contoh tempahan."),
      L("Reset demo","Set semula"), () => {
        data = seed();
        hostRoom=stay.rooms[0].id;
        roomFilter="";
        selectedRoom=null;
        start = end = null;
        party = Math.min(2,stay.guests);
        showing = monthOf(today());
        filter = "all";
        search = "";
        sync();
        if (location.hash === "#host") route();
        else location.hash = "host";
      });
  }

  // Guest planner, shared with the site's date picker and nightly price calculator.
  function step(n) {
    $("#request").hidden = n !== 3;
    $("#steps").hidden = false;
    $("#steps").replaceChildren(...[L("Dates","Tarikh"),L("Room","Bilik"),L("Review","Semak"),L("Details","Butiran")]
      .map((text,i) => el("span",i<=n?"reached":"",(i+1)+"  "+text)));
  }
  function suggest() {
    const btn = $("#suggest");
    const length = Math.max(2,stay.minNights);
    const first = nextFree(Math.max(today(),month),length);
    btn.hidden = selectingEnd;
    btn.textContent = L("Try ","Cuba ")+compact(first)+" – "+compact(first+length)+" · "+nights(length);
    btn.onclick = () => {
      start = first;
      end = first+length;
      renderBooking();
      compareRooms();
    };
  }
  function offer(channels) {
    $(".notice").textContent = L("Demo booking · No charge or real reservation.","Tempahan demo · Tiada caj atau tempahan sebenar.");
    const btn = action(L("Continue to guest details","Isi butiran tetamu"),request);
    btn.append(icon("right"));
    channels.append(btn);
  }
  function request() {
    step(3);
    $("#summary").hidden = true;
    $("#plan-title").textContent = L("Guest details","Butiran tetamu");
    const form = el("form","guest-form");
    const name = make("input");
    name.required = true;
    name.maxLength = 48;
    name.pattern = ".*\\S.*";
    name.value = "Alya Lim";
    const note = make("textarea");
    note.maxLength = 180;
    note.rows = 2;
    note.placeholder = L("We’ll arrive around 5 pm.","Kami akan tiba sekitar jam 5 petang.");
    form.autocomplete = "off";
    const submit = el("button","pill",L("Request booking","Mohon tempahan"),icon("right"));
    form.append(box("recap",make("b",local(selectedRoom.name)),muted(period({first:start,last:end})),muted(guests(party)+" · "+nights(end-start)+" · "+money(cost(start,end,selectedRoom).total))),
      muted(L("Use sample details only. This demo stays in your browser.","Gunakan maklumat contoh sahaja. Demo ini disimpan dalam pelayar anda.")),
      el("label","",L("Guest name","Nama tetamu"),name),
      el("label","",L("Note for the host (optional)","Nota untuk hos (pilihan)"),note),
      submit,action(L("Back to review","Kembali ke semakan"),summary,"text-btn"));
    form.onsubmit = event => {
      event.preventDefault();
      if (start === null || start < today() || end === null || !fits(start,end,selectedRoom.id)) {
        start = end = null;
        renderBooking();
        openCalendar();
        return;
      }
      const r = {id:data.next++,room:selectedRoom.id,first:start,last:end,size:party,name:name.value.trim(),note:note.value.trim(),state:0,mine:true};
      data.bookings.push(r);
      showing = monthOf(r.first);
      hostRoom=r.room==="villa"?stay.rooms[0].id:r.room;
      sync();
      planner.close();
      location.hash = "trips/"+r.id;
    };
    $("#request").replaceChildren(form);
    planner.scrollTop = 0;
    name.focus({preventScroll:true});
    name.select();
  }

  const overview = () => L("Overview","Ringkasan");
  const bookings = () => L("Reservations","Tempahan");
  const calendarTitle = () => L("Calendar","Kalendar");
  const trips = () => L("My stays","Penginapan saya");
  function bar(view) {
    const tabs = box("views");
    for (const [hash,title,ico] of [
      ["home",L("Guest site","Laman tetamu"),"bed"],["trips",trips(),"guests"],["host",L("Host dashboard","Panel hos"),"grid"]
    ]) {
      const a = link(title,hash,"",ico);
      if (hash === view) a.setAttribute("aria-current","page");
      tabs.append(a);
    }
    switcher.hidden = false;
    switcher.replaceChildren(box("wrap",el("span","demo-label",L("Interactive demo","Demo interaktif")),tabs));
  }
  function header(host,page) {
    const mark = make("img");
    mark.src = stay.mark;
    mark.alt = "";
    const brand = link(el("span","",stay.name),"home","brand");
    brand.prepend(mark);
    const shortcuts = box("desk-nav");
    if (host) {
      for (const [slug,label] of [["",overview()],["bookings",bookings()],["calendar",calendarTitle()]]) {
        const a = link(label,slug?"host/"+slug:"host");
        if (slug === page || (slug === "bookings" && Number(page))) a.setAttribute("aria-current","page");
        shortcuts.append(a);
      }
    } else shortcuts.append(link(L("Back to villa","Kembali ke vila"),"home","","left"));
    const tools = box("desk-tools");
    if (stay.bilingual) {
      const language = action(lang==="en"?"EN":"BM",()=>{ $("#lang").click(); route(); },"");
      language.prepend(icon("globe"));
      language.ariaLabel = $("#lang").ariaLabel;
      tools.append(language);
    }
    tools.append(action(L("Reset demo","Set semula"),reset,"secondary"));
    desk.replaceChildren(box("mast",box("wrap",brand,shortcuts,tools)));
  }
  function heading(title,extra="") {
    const titleEl = el("h1","",title);
    titleEl.tabIndex = -1;
    document.title = title+" | "+stay.name;
    return box("desk-heading",titleEl,extra);
  }
  function stats() {
    const list = data.bookings;
    function stat(label,value,symbol) {
      return box("metric",icon(symbol),box("",muted(label),make("strong",value)));
    }
    return box("metrics",
      stat(L("Awaiting approval","Menunggu kelulusan"),list.filter(r=>r.state===0).length,"guests"),
      stat(L("Upcoming stays","Penginapan akan datang"),list.filter(r=>[1,2].includes(r.state) && r.first>=today()).length,"calendar"),
      stat(L("Payments received","Bayaran diterima"),money(list.filter(paid).reduce((sum,r)=>sum+total(r),0)),"wallet"));
  }
  function row(r,host) {
    const a = link("",(host?"host/":"trips/")+r.id,"booking-row");
    const initials = r.name.split(/\s+/).slice(0,2).map(s=>Array.from(s)[0]).join("").toUpperCase();
    a.append(el("span","initials",initials),box("who",make("b",r.name),muted(ref(r)+" · "+guests(r.size)),muted(local(roomById(r.room).name))),
      box("when",make("span",period(r)),muted(nights(r.last-r.first)+" · "+money(total(r)))),
      badge(r),icon("right"));
    return a;
  }
  function listPanel(host,preview=false) {
    const panel = box("panel list-panel");
    if (preview) panel.append(box("panel-head",make("h2",bookings()),link(L("View all","Lihat semua"),"host/bookings","more","right")));
    const rows = box("rows");
    const full = host && !preview;
    function update() {
      const q = search.trim().toLowerCase();
      const records = data.bookings.filter(r => {
        if (!host) return r.mine;
        if (preview) return r.state < 4;
        return (filter === "all" || r.state === Number(filter)) && (r.name+" "+ref(r)+" "+local(roomById(r.room).name)).toLowerCase().includes(q);
      });
      records.sort((a,b)=>b.id-a.id);
      if (preview) records.sort((a,b)=>Number(b.state===0)-Number(a.state===0));
      rows.replaceChildren(...records.slice(0,preview?5:records.length).map(r=>row(r,host)));
      if (!records.length) rows.append(el("p","empty",L("No matching reservations.","Tiada tempahan sepadan.")));
    }
    if (full) {
      const input = make("input");
      input.type = "search";
      input.placeholder = L("Search guest, room or reference","Cari tetamu, bilik atau rujukan");
      input.ariaLabel = input.placeholder;
      input.value = search;
      input.oninput = () => { search=input.value; update(); };
      const select = make("select");
      select.add(new Option(L("All statuses","Semua status"),"all"));
      statuses().forEach((item,i)=>select.add(new Option(item,i)));
      select.ariaLabel = L("Booking status","Status tempahan");
      select.value = filter;
      select.onchange = () => { filter=select.value; update(); };
      panel.append(box("filters",input,select));
    }
    update();
    panel.append(rows);
    return panel;
  }

  // Each day represents the night starting on that date. Departures leave it open.
  function availability(full) {
    const panel = box("panel availability");
    function paint() {
      function arrow(dir) {
        const btn = action(icon(dir<0?"left":"right"),()=>{showing=moveMonth(showing,dir);paint();},"round");
        btn.ariaLabel = t(dir<0?"prevMonth":"nextMonth");
        return btn;
      }
      const head = box("panel-head",make("h2",fmt(showing,{month:"long",year:"numeric"})),box("arrows",arrow(-1),arrow(1)));
      const selector=make("select");
      roomSelect(selector,stay.rooms,hostRoom);
      selector.onchange=()=>{hostRoom=selector.value;paint();};
      const picker=el("label","room-filter",make("span",t("roomType")),selector);
      const room=roomById(hostRoom);
      const grid = box("night-grid");
      const held = L("Requested","Dimohon"), reserved = L("Booked","Ditempah"), closed = L("Blocked","Disekat");
      const open = L("Available","Tersedia");
      const legend = box("legend",el("span","held",held),el("span","reserved",reserved),el("span","closed",closed));
      for (let i=0;i<7;i++) grid.append(make("small",fmt(4+i,{weekday:"short"})));
      for (let i=0;i<(dateOf(showing).getUTCDay()+6)%7;i++) grid.append(make("span"));
      for (let day=showing;day<moveMonth(showing,1);day++) {
        const r = data.bookings.find(item => overlaps(item.room,hostRoom) && includes(item,day));
        const off = inventory.get(hostRoom).has(day);
        const cls = r ? (r.state===0?"held":"reserved") : off?"closed":"open";
        const label = r ? local(roomById(r.room).name)+" · "+r.name+" · "+statuses()[r.state] : off?closed:open;
        const btn = action(make("span",dateOf(day).getUTCDate()),()=>{
          if (r) { location.hash="host/"+r.id; return; }
          const title = off?L("Reopen night","Buka semula malam"):L("Block night","Sekat malam");
          ask(title+"?",local(room.name)+" · "+fmt(day)+" · "+(off?L("Guests can select this night again.","Tetamu boleh memilih malam ini semula."):
            L("This night will be unavailable on the guest site.","Malam ini tidak boleh ditempah di laman tetamu.")),title,()=>{
              if (off) data.closures=data.closures.filter(c=>c.room!==hostRoom || c.day!==day);
              else data.closures.push({room:hostRoom,day});
              sync();
              paint();
            });
        },cls);
        const manual = data.closures.some(c=>c.room===hostRoom && c.day===day);
        btn.disabled = !r && (day<today() || (off && !manual));
        if (day===today()) btn.setAttribute("aria-current","date");
        btn.title = fmt(day)+" · "+label;
        btn.ariaLabel = btn.title;
        if (full) btn.append(make("small",r?(r.room==="villa"?local(villa.name):r.name):off?closed:day<today()?"":money(cost(day,day+1,room).total-room.cleaning)));
        grid.append(btn);
      }
      panel.replaceChildren(head,picker,grid,legend,muted(L("Select a booking to view it, or a free night to block it.","Pilih tempahan untuk butiran atau malam kosong untuk menyekatnya.")));
      if (!full) panel.append(link(L("Full calendar","Kalendar penuh"),"host/calendar","more","right"));
    }
    paint();
    return panel;
  }

  function summaryPanel(r) {
    const img = make("img");
    const room=roomById(r.room);
    img.src = (stay.photos[room.photo] || stay.photos[0]).file;
    img.alt = "";
    const panel = box("panel receipt",img,box("panel-head",make("h2",stay.name),badge(r)));
    function line(key,value) { panel.append(box("receipt-line",make("span",key),make("b",value))); }
    line(t("roomType"),local(room.name));
    line(t("arrival"),fmt(r.first)+" · "+local(stay.arrival));
    line(t("departure"),fmt(r.last)+" · "+local(stay.departure));
    line(t("guests"),r.size+" · "+nights(r.last-r.first));
    const quote=cost(r.first,r.last,room);
    for (const key of ["standard","weekend"]) {
      if (quote[key]) line(t(key)+" · "+quote[key]+" × "+money(room[key]),money(room[key]*quote[key]));
    }
    if (room.cleaning) line(t("fee"),money(room.cleaning));
    line(L("Stay total","Jumlah"),money(total(r)));
    return panel;
  }
  function detail(r,host) {
    function change(state) {
      r.state=state;
      sync();
      route();
    }
    const subtitles = [
      L("Booking request","Permohonan tempahan"),L("Booking confirmed","Tempahan disahkan"),L("Payment received","Bayaran diterima"),
      L("Guest checked in","Tetamu sudah masuk"),L("Stay completed","Penginapan selesai"),L("Booking cancelled","Tempahan dibatalkan")
    ];
    const main = box("panel progress");
    const guest = box("guest-note",make("b",r.name),muted(ref(r)+" · "+local(roomById(r.room).name)+" · "+guests(r.size)),
      el("span","mobile-period",period(r)+" · "+money(total(r))));
    if (r.note) guest.append(el("p","note",r.note));
    main.append(guest);
    if (r.state!==5) {
      const track = el("ol","track");
      statuses().slice(0,5).forEach((title,i)=>{
        const item = el("li",i<=r.state?"done":"",el("span","",i<=r.state?icon("check"):String(i+1)),title);
        if (i===r.state) item.setAttribute("aria-current","step");
        track.append(item);
      });
      main.append(track);
    }
    const help = [
      host?L("Review the stay and approve it to let the guest pay.","Semak dan luluskan tempahan supaya tetamu boleh membayar."):
        L("Your dates are on hold. Switch to the host to approve your request.","Tarikh ditempah sementara. Beralih kepada hos untuk kelulusan."),
      host?L("The guest can now pay. Try the guest view or record a sample payment here.","Tetamu boleh membayar sekarang. Cuba paparan tetamu atau rekod bayaran contoh di sini."):
        L("Your host approved the stay. Try a sample payment below.","Hos telah meluluskan tempahan. Cuba bayaran contoh di bawah."),
      host?L("Simulate the guest’s arrival, even if the stay is in the future.","Simulasikan ketibaan tetamu walaupun tarikhnya belum tiba."):
        L("Your stay is paid in full. Switch to the host to try check-in.","Bayaran penuh diterima. Beralih kepada hos untuk daftar masuk."),
      host?L("The guest is in the villa. Try check-out to complete the stay.","Tetamu berada di vila. Cuba daftar keluar untuk melengkapkan penginapan."):
        L("Welcome to the villa. Switch to the host to try check-out.","Selamat datang ke vila. Beralih kepada hos untuk daftar keluar."),
      L("The full stay is recorded in the reservation history.","Penginapan ini direkodkan dalam sejarah tempahan."),
      L("The dates are available for another booking.","Tarikh ini tersedia untuk tempahan lain.")
    ];
    const actions = box("actions");
    const asGuest = link(L("View as guest","Paparan tetamu"),"trips/"+r.id,"secondary");
    const asHost = link(L("View as host","Paparan hos"),"host/"+r.id,"pill");
    const pay = () => ask(L("Simulate payment?","Simulasi bayaran?"),
      money(total(r))+" · "+L("No card details needed. No money will move.","Tiada butiran kad diperlukan. Tiada wang akan dipindahkan."),
      L("Confirm demo payment","Sahkan bayaran demo"),()=>change(2));
    if (host) {
      if (r.state===0) actions.append(action(L("Approve booking","Luluskan tempahan"),()=>change(1)));
      if (r.state===1) actions.append(action(L("Record payment","Rekod bayaran"),pay));
      if (r.state===2) actions.append(action(L("Check in guest","Daftar masuk tetamu"),()=>change(3)));
      if (r.state===3) actions.append(action(L("Check out guest","Daftar keluar tetamu"),()=>change(4)));
      actions.append(asGuest);
    } else {
      if (r.state===1) {
        actions.append(action(L("Pay ","Bayar ")+money(total(r))+L(" · Demo"," · Demo"),pay));
        asHost.className="secondary";
      }
      if (r.state>=4) actions.append(action(t("book"),newStay));
      else actions.append(asHost);
    }
    main.append(box("next-action",make("h2",subtitles[r.state]),muted(help[r.state]),actions));
    if (r.state<2) {
      const cancel=L("Cancel booking","Batalkan tempahan");
      main.append(action(cancel,()=>ask(cancel+"?",L("Release these nights and keep a cancelled record?","Buka semula tarikh ini dan simpan rekod pembatalan?"),cancel,()=>change(5)),"cancel"));
    }
    return box("detail-layout",main,summaryPanel(r));
  }
  function newStay() {
    roomFilter="";
    start = end = null;
    renderBooking();
    location.hash = "home";
    openCalendar();
  }
  function route() {
    const [section,page=""] = location.hash.slice(1).split("/");
    const host = section==="host";
    const property = !host && section!=="trips";
    if (planner.open && !property) planner.close();
    $("#property").hidden = $("footer").hidden = !property;
    desk.hidden = property;
    bar(property?"home":section);
    if (property) {
      desk.replaceChildren();
      document.title = stay.name+" | "+stay.location;
      if (section==="home" || !section) window.scrollTo({top:0,behavior:"instant"});
      else document.getElementById(section)?.scrollIntoView();
      return;
    }
    header(host,page);
    const area = box("wrap workspace");
    const r = data.bookings.find(item=>item.id===Number(page));
    if (r) {
      if (!host && !r.mine) { r.mine = true; sync(); }
      const back = host?link(bookings(),"host/bookings","more","left"):link(trips(),"trips","more","left");
      area.append(heading(L("Reservation ","Tempahan ")+ref(r),back),detail(r,host));
    } else if (!host) {
      area.append(heading(trips(),action(t("book"),newStay)),muted(L("Your requests and sample stays in this demo. Select one to follow its progress.","Permohonan dan contoh penginapan anda. Pilih satu untuk melihat statusnya.")),listPanel(false));
    } else if (page==="calendar") {
      const now = action(L("Today","Hari ini"),()=>{showing=monthOf(today());route();},"secondary");
      area.classList.add("full-calendar");
      area.append(heading(calendarTitle(),now),availability(true));
    } else if (page==="bookings") {
      area.append(heading(bookings(),action(L("New booking","Tempahan baharu"),newStay)),listPanel(true));
    } else {
      const date = box("today",icon("calendar"),fmt(today(),{weekday:"long",day:"numeric",month:"long",year:"numeric"}));
      area.append(heading(L("Host overview","Ringkasan hos"),date),stats(),box("dashboard",listPanel(true,true),availability(false)));
    }
    area.append(el("p","footnote",L("Interactive demo · Sample data in this tab only. No real payments or bookings.","Demo interaktif · Data contoh dalam tab ini sahaja. Tiada bayaran atau tempahan sebenar.")));
    desk.append(area);
    window.scrollTo({top:0,behavior:"instant"});
    desk.querySelector("h1").focus({preventScroll:true});
  }
  icons.wallet = "M20 8V6H5a2 2 0 0 1 0-4h12v4M3 4v15q0 2 2 2h15V8H5M21 12h-5a2 2 0 0 0 0 4h5z";
  icons.check = "m5 12 4 4 10-10";
  const toggle = $("#lang").onclick;
  $("#lang").onclick = () => {toggle();bar("home");};
  renderSite();
  sync();
  window.addEventListener("hashchange",route);
  route();
  return {step,suggest,offer};
})();
