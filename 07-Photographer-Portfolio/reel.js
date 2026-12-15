const $ = selector => document.querySelector(selector);
const collections = artist.collections.filter(item => item.photos.length);
const number = n => String(n).padStart(2, "0");
const wrap = (i, total) => (i + total) % total;
const url = item => "#collection/" + item.slug;
const count = item => item.photos.length + (item.photos.length === 1 ? " photograph" : " photographs");
const file = photo => "assets/" + encodeURIComponent(photo.file);
const reel = $("#reel");
const viewer = $("#print");
const info = $("#info");
let current = 0;
let frame = 0;

function element(tag, value) {
  const node = document.createElement(tag);
  if (value != null) node.textContent = value;
  return node;
}

function title(node, text) {
  const split = text.lastIndexOf(" ") + 1;
  node.replaceChildren(text.slice(0, split), element("em", text.slice(split)));
}

function cover(image, item) {
  image.alt = "";
  image.src = file(item.photos[0]);
  image.style.objectPosition = item.photos[0].focus || "center";
}

function showCover(step = 0) {
  current = wrap(current + step, collections.length);
  const item = collections[current];
  cover($(".frame img"), item);
  $(".frame").href = $("#open").href = url(item);
  $(".frame").setAttribute("aria-label", "View " + item.title);
  title($("#reel h1"), item.title);
  $(".credit").replaceChildren(element("b", item.category), element("span", count(item)));
  $(".counter b").textContent = number(current + 1);
  $(".counter small").textContent = number(collections.length);
  $(".counter i").style.width = 100 * (current + 1) / collections.length + "%";
  for (const side of document.querySelectorAll(".side")) {
    const offset = side.classList.contains("next") ? 1 : -1;
    cover(side.querySelector("img"), collections[wrap(current + offset, collections.length)]);
  }
}

function buildIndex() {
  $("#index small").textContent = collections.reduce((n, item) => n + item.photos.length, 0) + " photographs";
  for (const item of collections) {
    const card = element("a");
    card.href = url(item);
    const picture = element("div");
    const img = element("img");
    img.loading = "lazy";
    cover(img, item);
    picture.append(img);
    card.append(picture, element("h2", item.title), element("small", item.category + " / " + count(item)));
    $(".covers").append(card);
  }
}

function showAlbum(item) {
  $(".rail small").textContent = item.category + " / " + count(item);
  title($("#album h1"), item.title);
  $("#album p").textContent = item.intro;
  $(".photos").replaceChildren();
  item.photos.forEach((photo, i) => {
    const button = element("button");
    const img = element("img");
    img.alt = photo.alt;
    img.loading = i < 2 ? "eager" : "lazy";
    img.src = file(photo);
    const caption = element("span");
    caption.append(element("strong", photo.title), element("small", [photo.place, photo.year].filter(Boolean).join(", ")));
    button.append(img, caption);
    button.addEventListener("click", () => {
      frame = i;
      showPhoto(0);
      viewer.showModal();
    });
    $(".photos").append(button);
  });
  const next = collections[wrap(current + 1, collections.length)];
  $("#forward").href = next === item ? "#collections" : url(next);
  $("#forward").replaceChildren(element("small", next === item ? "All collections" : "Next collection"),
    element("em", next === item ? "Index ↗" : next.title + " →"));
}

function showPhoto(step) {
  const photos = collections[current].photos;
  frame = wrap(frame + step, photos.length);
  const photo = photos[frame];
  $("#print img").src = file(photo);
  $("#print img").alt = photo.alt;
  $("#print span").textContent = number(frame + 1) + " / " + number(photos.length) + "   ·   " +
    [photo.title, photo.place, photo.year].filter(Boolean).join(", ");
  for (const button of viewer.querySelectorAll("div button")) button.hidden = photos.length === 1;
}

function route() {
  viewer.close();
  info.close();
  const match = collections.findIndex(item => url(item) === location.hash);
  const index = location.hash === "#collections";
  const featured = match < 0 && !index;
  document.body.classList.toggle("paper", !featured);
  reel.hidden = $("footer").hidden = !featured;
  $("#album").hidden = match < 0;
  $("#index").hidden = !index;
  $("#featuredLink").toggleAttribute("data-active", featured);
  $("#allLink").toggleAttribute("data-active", !featured);
  if (match >= 0) {
    current = match;
    showAlbum(collections[current]);
  } else if (featured) {
    showCover();
  }
  document.title = (match >= 0 ? collections[current].title : index ? "Collections" : "Photography") + " — " + artist.name;
  $("main").focus({preventScroll:true});
  window.scrollTo(0, 0);
}

function swipe(node, move) {
  let start;
  node.addEventListener("touchstart", event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  node.addEventListener("touchend", event => {
    if (!start) return;
    const dx = start.clientX - event.changedTouches[0].clientX;
    const dy = start.clientY - event.changedTouches[0].clientY;
    start = null;
    if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.5)) {
      if (event.cancelable) event.preventDefault();
      move(Math.sign(dx));
    }
  }, {passive:false});
}

$(".artist b").textContent = $("#name").textContent = artist.name;
$(".location span").textContent = artist.location;
const clock = new Intl.DateTimeFormat("en-GB", {timeZone:artist.zone, hour:"2-digit", minute:"2-digit"});
function time() { $("time").textContent = clock.format(new Date()); }
time();
setInterval(time, 10000);
for (const paragraph of artist.bio) $("#info article div").append(element("p", paragraph));
if (artist.email) {
  const email = element("a", artist.email);
  email.href = "mailto:" + artist.email;
  $("#info article").append(email);
}
$("#about").onclick = () => info.showModal();
for (const dialog of [info, viewer]) {
  dialog.querySelector(".close").onclick = () => dialog.close();
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
}
for (const btn of document.querySelectorAll(".previous, .next")) {
  const move = btn.closest("#print") ? showPhoto : showCover;
  btn.onclick = () => move(btn.classList.contains("next") ? 1 : -1);
  if (move === showCover && collections.length < 2) btn.hidden = true;
}
document.addEventListener("keydown", event => {
  if (info.open || event.altKey || event.metaKey || event.ctrlKey) return;
  const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!step || event.repeat) return;
  if (viewer.open) showPhoto(step);
  else if (!reel.hidden) showCover(step);
});
swipe(reel, showCover);
swipe(viewer, showPhoto);
if (collections.length) {
  buildIndex();
  route();
  window.addEventListener("hashchange", route);
} else {
  $("main").replaceChildren(element("p", "No collections published yet."));
  $("footer").hidden = true;
}
