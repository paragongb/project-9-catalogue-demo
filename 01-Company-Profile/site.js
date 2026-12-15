"use strict";

// Interface labels. Business content lives in config.js.
const labels = {
  home: ["Home", "Utama"], about: ["About Us", "Tentang Kami"],
  services: ["Services", "Perkhidmatan"], projects: ["Projects", "Projek"],
  expertise: ["What we do", "Kepakaran kami"], portfolio: ["Selected work", "Hasil kerja terpilih"],
  ourServices: ["Our Services", "Khidmat Kami"], ourProjects: ["Our Projects", "Projek Kami"],
  contact: ["Get in Touch", "Hubungi Kami"], top: ["Back to top", "Kembali ke atas"],
  skip: ["Skip to content", "Terus ke kandungan"], menu: ["Menu", "Menu"],
  prev: ["Previous project", "Projek sebelumnya"], next: ["Next project", "Projek seterusnya"],
  close: ["Close", "Tutup"], name: ["Your name", "Nama anda"],
  reply: ["Email address", "Alamat e-mel"], service: ["Service", "Perkhidmatan"],
  other: ["General enquiry", "Pertanyaan umum"], message: ["Project details", "Butiran projek"],
  review: ["Review enquiry", "Semak pertanyaan"], edit: ["Edit", "Sunting"],
  subject: ["Project enquiry", "Pertanyaan projek"],
  draft: ["Choose how to send your draft after reviewing it.", "Semak draf anda sebelum memilih cara penghantaran."],
  demo: ["Demo mode. You can preview your enquiry here. Nothing will be sent.", "Mod demo. Anda boleh menyemak pertanyaan di sini. Tiada mesej akan dihantar."],
  whatsapp: ["Open WhatsApp", "Buka WhatsApp"], email: ["Open email app", "Buka aplikasi e-mel"],
  empty: ["Please enter your project details.", "Sila masukkan butiran projek anda."]
};

const paths = {
  out: "M5 19 19 5M6 5h13v13", down: "M12 3v18m-8-8 8 8 8-8",
  up: "M12 21V3m-8 8 8-8 8 8", right: "M3 12h18m-8-8 8 8-8 8",
  left: "M21 12H3m8-8-8 8 8 8", close: "m5 5 14 14M19 5 5 19",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20",
  chevron: "m5 9 7 7 7-7", menu: "M2 6h20M2 12h20M2 18h20",
  tower: "M2 22h20M4 22V6l10-4v20m0-13 6 2v11M7.5 8v1M11 7v1m-3.5 4v1M11 11v1m-3.5 4v1M11 15v1m6-2v1m0 3v1",
  medal: "M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0M9 15l-2 7 5-3 5 3-2-7M9 9l2 2 4-4",
  people: "M15.5 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M6 20v-1a6 5 0 0 1 12 0v1M5 6a3 3 0 0 0 0 6m14-6a3 3 0 0 1 0 6M1 19v-1q0-3 4-3m18 4v-1q0-3-4-3",
  pin: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0"
};
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const node = (tag, text = "", style = "") => {
  const el = document.createElement(tag);
  el.textContent = text;
  el.className = style;
  return el;
};
function draw(el, name) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", paths[name] || paths.out);
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.append(path);
  el.replaceChildren(svg);
  return el;
}

let lang = company.language;
let current = 0;
const translate = value => Array.isArray(value) ? value[lang === "ms" ? 1 : 0] || value[0] : value;
const t = key => translate(labels[key]);
const pad = n => String(n).padStart(2, "0");
const projects = company.projects;
const number = company.whatsapp.replace(/\D/g, "");
const email = company.email.trim();
const mode = number || email ? "draft" : "demo";
const dialog = $("dialog");
const form = $("form");
const menu = $("#menu");

document.documentElement.style.setProperty("--accent", company.accent);
$("link[rel=icon]").href = company.logo;
all("[data-icon]").forEach(el => draw(el, el.dataset.icon));
all(".brand").forEach(el => {
  el.querySelector("img").src = company.logo;
  el.querySelector("span").textContent = company.name;
});
$("footer small").textContent = "© " + new Date().getFullYear() + " " + company.legalName;
$("figure").hidden = !company.testimonial;
$(".team").src = company.about.image;
$("#language").hidden = !company.showLanguageSwitch;
$("#phone").hidden = !number;
$("#phone").textContent = company.whatsapp;
$("#phone").href = "tel:+" + number;
$("#email").hidden = !email;
$("#email").textContent = email;
$("#email").href = "mailto:" + email;

projects.forEach((project, i) => {
  const img = node("img");
  img.fetchPriority = i ? "low" : "high";
  img.alt = "";
  img.src = project.image;
  $(".photos").append(img);

  const card = node("button");
  card.setAttribute("aria-haspopup", "dialog");
  const photo = img.cloneNode();
  photo.loading = "lazy";
  const title = node("strong", project.name);
  title.append(draw(node("i"), "out"));
  card.append(photo, title, node("span"));
  card.addEventListener("click", () => showProject(i));
  $(".gallery").append(card);
});

function showSlide(index) {
  current = (index + projects.length) % projects.length;
  const project = projects[current];
  all(".photos img").forEach((img, i) => img.classList.toggle("active", i === current));
  $(".featured strong").textContent = project.name;
  $(".featured small").textContent = project.location;
  $(".progress strong").textContent = pad(current + 1);
  $(".progress > span").textContent = pad(projects.length);
  $(".progress div span").style.width = (current + 1) / projects.length * 100 + "%";
}
$(".controls").hidden = projects.length === 1;
$("#prev").onclick = () => showSlide(current - 1);
$("#next").onclick = () => showSlide(current + 1);
$(".featured").onclick = () => showProject(current);
showSlide(0);

// Keep entered form data, open service and slide when changing languages.
function render() {
  document.documentElement.lang = lang;
  document.title = company.name + " | " + translate(company.industry);
  $("meta[name=description]").content = translate(company.intro);
  all("[data-text]").forEach(el => el.textContent = t(el.dataset.text));
  all("[data-field]").forEach(el => {
    const data = el.dataset.field.split(".").reduce((object, key) => object?.[key], company);
    el.textContent = translate(data) || "";
  });
  $("#language span").textContent = lang === "en" ? "EN" : "BM";
  $("#language").ariaLabel = lang === "en" ? "Tukar ke Bahasa Melayu" : "Switch to English";
  for (const name of ["prev", "next", "menu"]) $("#" + name).ariaLabel = t(name);
  $(".close").ariaLabel = t("close");
  $(".team").alt = translate(company.about.alt);
  $(".note").textContent = t(mode);
  $(".stats").replaceChildren(...company.stats.map(stat => {
    const item = node("li");
    item.append(draw(node("i"), stat.icon), node("strong", stat.value), node("span", translate(stat.label)));
    return item;
  }));
  all(".gallery button").forEach((card, i) => {
    card.querySelector("span").textContent = translate(projects[i].sector) + "  ·  " + projects[i].location;
  });
  const selected = $("select").selectedIndex;
  const opened = all("details").map(entry => entry.open);
  $("select").replaceChildren(new Option(t("other")));
  $(".service-list").replaceChildren(...company.services.map((service, i) => {
    const title = translate(service.name);
    $("select").add(new Option(title));
    const entry = node("details");
    entry.open = opened[i] ?? i === 0;
    const heading = node("summary", title);
    heading.prepend(node("small", pad(i + 1)));
    entry.append(heading, node("p", translate(service.text)));
    return entry;
  }));
  $("select").selectedIndex = Math.max(selected, 0);
}
$("#language").onclick = () => {
  lang = lang === "en" ? "ms" : "en";
  render();
};
render();

function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  $("nav").classList.toggle("open", open);
  draw(menu, open ? "close" : "menu");
}
menu.onclick = () => toggleMenu(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", event => {
  if (!event.composedPath().includes(menu) && $("nav").classList.contains("open")) toggleMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && $("nav").classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});
function markSection() {
  const visible = all("main section").filter(section => section.getBoundingClientRect().top < innerHeight * 0.35);
  const active = innerHeight + scrollY >= document.documentElement.scrollHeight - 3 ? "contact" : visible.at(-1)?.id || "home";
  all("nav a").forEach(link => {
    if (link.hash === "#" + active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", markSection, {passive: true});
markSection();

$(".close").onclick = () => dialog.close();
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
function showDialog(kicker, title, text, buttons, project) {
  $(".detail-photo").hidden = !project;
  if (project) {
    $(".detail-photo").src = project.image;
    $(".detail-photo").alt = translate(project.alt);
  }
  $(".detail .eyebrow").textContent = kicker;
  $("#dialog-title").textContent = title;
  $(".detail-text").textContent = text;
  $(".detail .actions").replaceChildren(...buttons);
  dialog.showModal();
  dialog.scrollTop = 0;
}
function action(label, url) {
  const el = node(url ? "a" : "button", t(label), "btn " + (url ? "primary" : "outline"));
  if (url) {
    el.href = url;
    el.append(draw(node("i"), "out"));
  }
  return el;
}
function showProject(index) {
  const project = projects[index];
  const link = action("contact", "#contact");
  link.onclick = () => dialog.close();
  showDialog(translate(project.sector) + "  /  " + project.year, project.name,
    project.location + "\n\n" + translate(project.text), [link], project);
}

// No data leaves the page until a visitor selects their preferred messaging app.
form.elements.message.oninput = event => event.target.setCustomValidity("");
form.onsubmit = event => {
  event.preventDefault();
  const fields = new FormData(form);
  if (!fields.get("message").trim()) {
    form.elements.message.setCustomValidity(t("empty"));
    form.reportValidity();
    return;
  }
  const message = ["client", "reply", "service", "message"].map((key, i) =>
    t(["name", "reply", "service", "message"][i]) + ": " + fields.get(key).trim()).join("\n");
  const encoded = encodeURIComponent(message);
  const buttons = [];
  if (number) {
    const chat = action("whatsapp", "https://wa.me/" + number + "?text=" + encoded);
    chat.target = "_blank";
    chat.rel = "noopener noreferrer";
    buttons.push(chat);
  }
  if (email) buttons.push(action("email", "mailto:" + email + "?subject=" + encodeURIComponent(t("subject")) + "&body=" + encoded));
  const edit = action("edit");
  edit.onclick = () => dialog.close();
  buttons.push(edit);
  showDialog(company.name, t("subject"), message + (mode === "demo" ? "\n\n" + t("demo") : ""), buttons);
};
