"use strict";
// Keep calendar dates as integer days, independent of the visitor's UTC offset.
const dayMs = 86400000;
const dayOf = iso => Date.parse(iso + "T00:00:00Z") / dayMs;
const dateOf = day => new Date(day * dayMs);
const today = () => dayOf(new Intl.DateTimeFormat("sv-SE", {timeZone:"Asia/Kuala_Lumpur"}).format(new Date()));
const blocked = new Set(stay.blocked.map(dayOf));
const monthOf = day => Date.UTC(dateOf(day).getUTCFullYear(),dateOf(day).getUTCMonth(),1) / dayMs;
const moveMonth = (month,step) => Date.UTC(dateOf(month).getUTCFullYear(),dateOf(month).getUTCMonth()+step,1) / dayMs;
const fmt = (day,options={day:"numeric",month:"short",year:"numeric"}) =>
  dateOf(day).toLocaleDateString(lang === "ms" ? "ms-MY" : "en-GB",{...options,timeZone:"UTC"});
const money = value => "RM " + value.toLocaleString("en-MY",{maximumFractionDigits:2});
const nights = n => count(n,"night","malam");
const phone = stay.whatsapp.replace(/\D/g,"");
const email = stay.email.trim();
const planner = $("#planner");
let start = null, end = null, party = Math.min(2,stay.guests);
let month, selectingEnd;

// A whole-villa stay and a single bedroom share the same physical inventory.
const villa = {id:"villa",name:["Entire villa","Seluruh vila"],beds:[stay.bedrooms+" bedrooms",stay.bedrooms+" bilik tidur"],
  guests:stay.guests,standard:stay.standard,weekend:stay.weekend,cleaning:stay.cleaning,photo:0};
const roomTypes = [...stay.rooms,villa];
const roomById = id => roomTypes.find(room=>room.id===id);
const overlaps = (a,b) => a === b || a === villa.id || b === villa.id;
const inventory = new Map();
let selectedRoom = null, roomFilter = "";
function clearInventory() {
  for (const room of roomTypes) inventory.set(room.id,new Set(blocked));
  for (const room of stay.rooms) {
    for (const iso of room.blocked || []) {
      const day=dayOf(iso);
      hold(room.id,day,day+1);
    }
  }
}
function hold(roomId,first,last) {
  for (const room of roomTypes) {
    if (!overlaps(room.id,roomId)) continue;
    for (let d=first;d<last;d++) inventory.get(room.id).add(d);
  }
}
function roomOpen(room,first,last) {
  for (const night of inventory.get(room.id)) if (night>=first && night<last) return false;
  return true;
}
function fits(first,last,id=roomFilter,size=party) {
  return roomTypes.some(room=>(!id || room.id===id) && room.guests>=size && roomOpen(room,first,last));
}
function nextFree(first,length,id=roomFilter,size=party) {
  if (!roomTypes.some(room=>(!id || room.id===id) && room.guests>=size)) return null;
  while (!fits(first,first+length,id,size)) first++;
  return first;
}
clearInventory();

function displayPeriod(first,last) {
  const sameYear = dateOf(first).getUTCFullYear()===dateOf(last).getUTCFullYear();
  return (sameYear?fmt(first,{day:"numeric",month:"short"}):fmt(first))+" – "+fmt(last);
}
function roomSelect(select,rooms,value,any=false) {
  select.replaceChildren();
  if (any) select.add(new Option(t("anyRoom"),""));
  for (const room of rooms) {
    const option = new Option(local(room.name)+" · "+guests(room.guests),room.id);
    option.disabled = any && room.guests<party;
    select.add(option);
  }
  select.value=value;
}
function roomList(container,first,last) {
  const cards = roomTypes.map(room=>{
    const card = make("article");
    card.dataset.room=room.id;
    const img=make("img");
    img.alt="";
    img.src=(photos[room.photo] || photos[0]).file;
    const info=make("div");
    const free=roomOpen(room,first,last);
    const small=party>room.guests;
    const status=make("span",t(!free?"sold":small?"tooSmall":"open"));
    status.className="room-status "+(!free?"sold":small?"small":"open");
    info.append(status,make("h3",local(room.name)),make("p",local(room.beds)+" · "+t("max")+" "+guests(room.guests)));
    const price=make("div");
    const total=cost(first,last,room).total;
    if (!free) {
      const next=nextFree(first+1,last-first,room.id,1);
      const alternate=make("button",t("nextFree")+" · "+fmt(next));
      alternate.className="alternative";
      alternate.disabled=small;
      if (small) alternate.textContent=t("tooSmall");
      alternate.onclick=()=>{
        start=next;
        end=next+last-first;
        roomFilter=room.id;
        renderBooking();
        compareRooms();
      };
      price.append(alternate);
    } else if (small) {
      price.append(make("small",guests(party)+" "+t("selected")));
    } else {
      const button=make("button",t("choose"));
      button.ariaLabel=t("choose")+" "+local(room.name);
      button.className="pill";
      button.onclick=()=>{
        start=first;
        end=last;
        selectedRoom=room;
        roomFilter=room.id;
        renderBooking();
        summary();
      };
      price.append(make("b",money(total)),button);
    }
    card.append(img,info,price);
    return card;
  });
  container.replaceChildren(...cards);
}
function roomPreview() {
  const first=start ?? today(), last=end ?? first+stay.minNights;
  const eligible=roomTypes.filter(room=>room.guests>=party);
  $(".price b").textContent=money(Math.min(...eligible.flatMap(room=>[room.standard,room.weekend])));
  const button=$("#room-dates");
  button.textContent=displayPeriod(first,last)+" · "+guests(party);
  button.prepend(draw(make("i"),"calendar"));
  button.onclick=()=>{ roomFilter="";openCalendar(); };
  roomList($("#room-types .room-list"),first,last);
}
function compareRooms() {
  if (start===null || end===null || start<today()) return openCalendar();
  selectedRoom=null;
  if (stay.reservationDemo) demo.step(1);
  $("#summary").hidden=$("#dates").hidden=$("#request").hidden=true;
  $("#compare").hidden=false;
  $("#plan-title").textContent=t("chooseRoom");
  $("#compare-dates").textContent=displayPeriod(start,end)+" · "+nights(end-start);
  $("#compare-dates").onclick=()=>{roomFilter="";openCalendar();};
  roomList($("#compare .room-list"),start,end);
  if (!planner.open) planner.showModal();
  planner.scrollTop=0;
  if (document.activeElement!==$("#compare-guests")) $("#compare-dates").focus({preventScroll:true});
}
$("#change-room").onclick=compareRooms;
$("#room-filter").onchange=event=>{
  roomFilter=event.target.value;
  if (start!==null && !fits(start,end ?? start+stay.minNights)) {
    start=end=null;
    selectingEnd=false;
    renderBooking();
  }
  calendar();
};

// The check-out day is not billed. A guest may leave on the first blocked date.
function available(day) {
  if (!selectingEnd) return day>=today() && fits(day,day+stay.minNights);
  return day>=start+stay.minNights && fits(start,day);
}
function renderBooking() {
  if (roomFilter && roomById(roomFilter).guests<party) roomFilter="";
  roomPreview();
  $("#compare-guests").ariaLabel=t("guests");
  $("#arrival strong").textContent = start === null ? t("dates") : fmt(start);
  $("#departure strong").textContent = end === null ? t("dates") : fmt(end);
  for (const select of [$("#guests"),$("#party"),$("#compare-guests")]) {
    select.replaceChildren(...Array.from({length:stay.guests},(_,i) => new Option(guests(i+1),i+1)));
    select.value = party;
    select.onchange = () => {
      party = Number(select.value);
      renderBooking();
      if (planner.open && !$("#compare").hidden) compareRooms();
      if (planner.open && !$("#summary").hidden) summary();
    };
  }
}
function openCalendar(checkout=false) {
  if (stay.reservationDemo) demo.step(0);
  if (start !== null && start < today()) start = end = null;
  selectingEnd = checkout && start !== null;
  month = monthOf(selectingEnd ? end ?? start + stay.minNights : start ?? today());
  if (selectingEnd && !fits(start,start+stay.minNights)) selectingEnd=false;
  $("#compare").hidden = true;
  roomSelect($("#room-filter"),roomTypes,roomFilter,true);
  $("#dates").hidden = false;
  $("#summary").hidden = true;
  calendar();
  if (!planner.open) planner.showModal();
  planner.scrollTop = 0;
  const focus = $(".days .selected:not(:disabled)") || $(".days button:not(:disabled)") || $("#next");
  focus.focus({preventScroll:true});
}
function calendar() {
  $("#plan-title").textContent = t(selectingEnd ? "end" : "start");
  $(".month b").textContent = fmt(month,{month:"long",year:"numeric"});
  $("#prev").ariaLabel = t("prevMonth");
  $("#next").ariaLabel = t("nextMonth");
  $("#prev").disabled = month <= monthOf(selectingEnd ? start+stay.minNights : today());
  $("#next").disabled = selectingEnd && !available(moveMonth(month,1));
  const grid = $(".days");
  grid.replaceChildren();
  for (let i=0;i<7;i++) grid.append(make("small",fmt(4+i,{weekday:"short"})));
  const offset = (dateOf(month).getUTCDay()+6)%7;
  for (let i=0;i<offset;i++) grid.append(make("span"));
  for (let day=month;day<moveMonth(month,1);day++) {
    const button = make("button",dateOf(day).getUTCDate());
    button.ariaLabel = fmt(day);
    button.disabled = !available(day);
    if (day === start || day === end) button.className = "selected";
    else if (start !== null && end !== null && day > start && day < end) button.className = "range";
    button.onclick = () => {
      if (!available(day)) return;
      if (selectingEnd) {
        end = day;
        renderBooking();
        compareRooms();
      } else {
        start = day;
        end = null;
        renderBooking();
        openCalendar(true);
      }
    };
    grid.append(button);
  }
  const rate=roomById(roomFilter);
  $(".hint").textContent = (selectingEnd ? t("arrival")+" · "+fmt(start)+"\n" : "") +
    t("minimum")+" · "+nights(stay.minNights)+(rate?"\n"+t("standard")+" "+money(rate.standard)+"   /   "+t("weekend")+" "+money(rate.weekend):" · "+guests(party));
  $("#clear").hidden = start === null;
  if (stay.reservationDemo) demo.suggest();
}
$("#prev").onclick = () => { month = moveMonth(month,-1); calendar(); };
$("#next").onclick = () => { month = moveMonth(month,1); calendar(); };
$("#clear").onclick = () => { start = end = null; renderBooking(); openCalendar(); };
$("#arrival").onclick = $("#edit").onclick = () => openCalendar();
$("#departure").onclick = () => openCalendar(true);

function cost(first,last,room) {
  let weekend = 0;
  for (let day=first;day<last;day++) {
    if ([5,6].includes(dateOf(day).getUTCDay())) weekend++;
  }
  const standard = last-first-weekend;
  return {standard,weekend,total:standard*room.standard + weekend*room.weekend + room.cleaning};
}
function summary() {
  if (start === null || start < today() || end === null) {
    openCalendar(start !== null);
    return;
  }
  if (!selectedRoom || !fits(start,end,selectedRoom.id)) return compareRooms();
  const quote = cost(start,end,selectedRoom);
  $("#compare").hidden=true;
  $("#change-room").textContent=local(selectedRoom.name)+" · "+t("changeRoom");
  if (stay.reservationDemo) demo.step(2);
  $("#dates").hidden = true;
  $("#summary").hidden = false;
  $("#plan-title").textContent = t("stay");
  const period = fmt(start)+" – "+fmt(end)+" · "+nights(end-start);
  $(".chosen").textContent = period;
  const bill = $(".bill");
  bill.replaceChildren();
  function line(label,value) {
    const row = make("div");
    row.append(make("span",label),make("b",money(value)));
    bill.append(row);
  }
  for (const key of ["standard","weekend"]) {
    if (quote[key]) line(t(key)+" · "+quote[key]+" × "+money(selectedRoom[key]),quote[key]*selectedRoom[key]);
  }
  if (selectedRoom.cleaning) line(t("fee"),selectedRoom.cleaning);
  line(t("total"),quote.total);
  $(".notice").textContent = t(phone || email ? "notice" : "demo");
  const draft = [t("inquiry")+" "+stay.name+"?",local(selectedRoom.name),period,guests(party),t("total")+" · "+money(quote.total)].join("\n");
  const channels = $(".send");
  channels.replaceChildren();
  function channel(type,url) {
    const link = make("a",t(type));
    link.className = "pill";
    link.href = url;
    if (type === "whatsapp") { link.target = "_blank"; link.rel = "noopener noreferrer"; }
    channels.append(link);
  }
  if (stay.reservationDemo) demo.offer(channels);
  else {
    if (phone) channel("whatsapp","https://wa.me/"+phone+"?text="+encodeURIComponent(draft));
    if (email) channel("email","mailto:"+email+"?subject="+encodeURIComponent(stay.name+" · "+period)+"&body="+encodeURIComponent(draft));
  }
  if (!planner.open) planner.showModal();
  if (document.activeElement !== $("#party")) {
    planner.scrollTop = 0;
    $("#party").focus({preventScroll:true});
  }
}
all("[data-book],#estimate").forEach(el => el.onclick = () => {roomFilter="";compareRooms();});
renderBooking();
