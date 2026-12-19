const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const link = (url, label, cls = "btn") => url ? `<a class="${cls}" href="${esc(url)}"${/^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ""}>${label}</a>` : "";
const img = (src, alt) => `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`;
const marks = { Web: "</>", Mobile: "APP", AI: "✳", Desktop: "PC", Game: "◆" };
const cover = p => `<div class="cover ${esc(p.category.toLowerCase())}"><span aria-hidden="true">${esc(marks[p.category] || "◇")}</span>${p.cover ? img(p.cover, p.title + " cover") : ""}</div>`;

$("headline").textContent = profile.headline;
$("intro").textContent = `Hi, I’m ${profile.name}. ${profile.intro}`;
$("actions").innerHTML = link(profile.github, "View GitHub") + link("#contact", "Contact me", "btn alt");
$("aboutText").innerHTML = (profile.photo ? img(profile.photo, profile.name) : "") + profile.about.map(t => `<p>${esc(t)}</p>`).join("");
$("skillList").innerHTML = Object.entries(skills).map(([k, v]) => `<div><h3>${esc(k)}</h3><ul>${v.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>`).join("");
const sorted = [...projects].sort((a, b) => a.displayOrder - b.displayOrder);
$("projectList").innerHTML = sorted.map(p => `<article class="${p.featured ? "featured" : ""}">${cover(p)}<div><h3>${esc(p.title)}</h3><p>${esc(p.category)}${p.status === "placeholder" ? ' <em class="tag">To complete</em>' : ""}</p><p>${esc(p.shortDescription)}</p><button data-id="${esc(p.id)}" aria-label="Details: ${esc(p.title)}">View details</button></div></article>`).join("");
$("eduList").innerHTML = profile.education.map(e => `<h3>${esc(e.degree)}</h3><p>${[e.field, e.school, e.year].filter(Boolean).map(esc).join(", ")}</p>`).join("");
$("contactText").textContent = profile.contactText;
$("contactLinks").innerHTML = link(profile.github, "GitHub") + link(profile.email && "mailto:" + profile.email, "Email") + link(profile.linkedin, "LinkedIn");
const navHtml = navigation.map(n => `<a href="#${n.toLowerCase()}">${n}</a>`).join("");
$("nav").innerHTML = $("footNav").innerHTML = navHtml;
$("copy").textContent = `© ${new Date().getFullYear()} ${profile.name}`;

// A missing image is removed so the designed placeholder shows instead.
document.addEventListener("error", e => { if (e.target.tagName === "IMG") e.target.remove(); }, true);

const setMenu = open => { $("menu").setAttribute("aria-expanded", open); $("nav").classList.toggle("open", open); };
$("menu").onclick = () => setMenu($("menu").getAttribute("aria-expanded") !== "true");
$("nav").onclick = e => { if (e.target.tagName === "A") setMenu(false); };
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

$("projectList").onclick = e => {
  const p = projects.find(x => x.id === e.target.dataset.id);
  if (!p) return;
  $("detail").innerHTML = `<form method="dialog"><button>Close</button></form><h2 id="dTitle">${esc(p.title)}</h2><p>${esc(p.description)}</p>
  <ul class="chips">${p.technologies.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
  <p class="actions">${link(p.github, "Source code")}${link(p.demo, "Watch demo")}</p>
  ${p.screenshots.length ? `<div class="shots">${p.screenshots.map((s, i) => img(s, `${p.title} screenshot ${i + 1}`)).join("")}</div>` : ""}
  ${p.architecture ? img(p.architecture, p.title + " architecture diagram") : ""}
  ${p.video ? `<video controls preload="metadata" src="${esc(p.video)}"></video>` : ""}`;
  $("detail").showModal();
};
$("detail").addEventListener("close", () => $("detail").innerHTML = "");
