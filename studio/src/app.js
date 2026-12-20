(() => {
const B = window.BRAND, SEED = window.SEED_DATA;
const KEY = "studio:" + B.short.toLowerCase();
const RM = matchMedia("(prefers-reduced-motion: reduce)");
const t = (k) => B.copy[k] ?? k;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const uid = (p) => p + Math.random().toString(36).slice(2, 8);
const money = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: B.currency, maximumFractionDigits: 0 }).format(n);
const DAY = 864e5;
const today = new Date(new Date().toDateString());
const dateOf = (offset) => new Date(today.getTime() + offset * DAY);
const fmtDay = (o) => o === 0 ? "Today" : o === 1 ? "Tomorrow" : o === -1 ? "Yesterday" : dateOf(o).toLocaleDateString("en-US", { month: "short", day: "numeric" });
const weekday = (o) => dateOf(o).toLocaleDateString("en-US", { weekday: "short", day: "numeric" });

let S = load();
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY) ?? (B.legacyKeys ?? []).map((k) => localStorage.getItem(k)).find(Boolean)); if (s && s.v === 1) return { content: structuredClone(SEED.content), ...s, ...(s.base === B.defaultTheme ? {} : { scheme: B.defaultTheme, base: B.defaultTheme }) }; } catch {}
  return { v: 1, ...structuredClone(SEED), stages: structuredClone(B.stages), views: [], theme: null, scheme: B.defaultTheme, base: B.defaultTheme };
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} }

const contact = (id) => S.contacts.find((c) => c.id === id);
const fullName = (c) => `${c.first} ${c.last}`.trim();
const email = (c) => `${c.first}.${c.last}`.toLowerCase() + "@example.com";
const company = (c) => S.companies.find((x) => x.id === c.companyId)?.name ?? "";
const user = (id) => S.users.find((u) => u.id === id)?.name ?? "";
const dealOf = (cid) => S.deals.find((d) => d.contactId === cid);
const stageIx = (id) => S.stages.findIndex((s) => s.id === id);
const stageOf = (cid) => S.stages[Math.max(0, stageIx(dealOf(cid)?.stage))];
const progress = (cid) => S.stages.length > 1 ? stageIx(dealOf(cid)?.stage) / (S.stages.length - 1) : 1;
const lastStage = () => S.stages[S.stages.length - 1].id;

const ICON = {
  overview: "M3 12h4l3-7 4 14 3-7h4",
  pipeline: "M4 5h4v14H4zM10 5h4v9h-4zM16 5h4v5h-4z",
  contacts: "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-3 3-5 6-5s6 2 6 5M16 7h6M16 11h6M16 15h4",
  tasks: "M4 6l2 2 3-3M4 13l2 2 3-3M12 7h8M12 14h8M12 20h8",
  forms: "M5 3h14v18H5zM8 8h8M8 12h8M8 16h5",
  reports: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2",
  components: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM16.5 13l3.5 3.5-3.5 3.5-3.5-3.5z",
  menu: "M3 6h18M3 12h18M3 18h18",
  search: "M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15zM16 16l5 5",
  close: "M5 5l14 14M19 5L5 19",
  studio: "M4 11l8-6 8 6M6 10v10h12V10M10 20v-5h4v5",
  brain: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 3v18M3 12h18M5.5 6.5c4 2 9 2 13 0M5.5 17.5c4-2 9-2 13 0",
  insights: "M3 17l5-5 4 3 8-9M15 6h5v5",
  calendar: "M4 6h16v14H4zM4 10h16M9 3v5M15 3v5",
  scripts: "M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h5",
  edit: "M3 7h18v10H3zM3 12h18M8 7v10M14 9v6",
  footage: "M3 7h6l2 2h10v10H3zM7 14h10",
  trials: "M5 4v16M5 5h11l-2 4 2 4H5",
};
const icon = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;
const NAV_GROUPS = [["crm", ["overview", "pipeline", "contacts", "tasks", "forms", "reports"]], ["content", ["studio", "brain", "insights", "calendar", "scripts", "edit", "footage", "trials"]], ["", ["settings", "components"]]];
const NAV = NAV_GROUPS.flatMap(([, k]) => k);

const ui = {
  btn: (label, o = {}) => `<button class="btn ${o.kind ? "btn-" + o.kind : ""} ${o.sm ? "btn-sm" : ""}" ${o.act ? `data-act="${o.act}"` : ""} ${o.arg != null ? `data-arg="${esc(o.arg)}"` : ""} ${o.disabled ? "disabled" : ""} type="${o.type || "button"}">${esc(label)}</button>`,
  tag: (s, sky) => `<span class="tag ${sky ? "tag-sky" : ""}">${esc(s)}</span>`,
  input: (label, o = {}) => `<label class="field"><span>${esc(label)}${o.required ? " *" : ""}</span><input class="input" name="${o.name || ""}" type="${o.type || "text"}" placeholder="${esc(o.placeholder || "")}" value="${esc(o.value || "")}" ${o.required ? "required" : ""} ${o.invalid ? 'aria-invalid="true"' : ""}>${o.error ? `<small class="err">${esc(o.error)}</small>` : ""}</label>`,
  select: (label, name, opts, val, o = {}) => `<label class="${label ? "field" : ""}">${label ? `<span>${esc(label)}</span>` : ""}<select class="select" name="${name}" ${o.act ? `data-change="${o.act}"` : ""} ${o.arg ? `data-arg="${esc(o.arg)}"` : ""} aria-label="${esc(o.aria || label)}">${opts.map((x) => { const [v, l] = Array.isArray(x) ? x : [x, x]; return `<option value="${esc(v)}" ${v === val ? "selected" : ""}>${esc(l)}</option>`; }).join("")}</select></label>`,
  kpi: (label, value, fmt, series, glow) => `<div class="card kpi ${glow ? "glow" : ""}"><span class="label">${esc(label)}</span><span class="num" data-count="${value}" data-fmt="${fmt}">${fmtNum(value, fmt)}</span>${ui.spark(series)}</div>`,
  spark: (pts) => { const max = Math.max(...pts), min = Math.min(...pts), w = 100, h = 32; const xy = pts.map((p, i) => [(i / (pts.length - 1)) * w, h - ((p - min) / (max - min || 1)) * (h - 4) - 2]); const [lx, ly] = xy[xy.length - 1]; return `<svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="M${xy.map((p) => p.map((n) => n.toFixed(1)).join(" ")).join("L")}" vector-effect="non-scaling-stroke"/><circle cx="${lx}" cy="${ly}" r="2.5"/></svg>`; },
  dial: (p, size = 120, label) => { const r = 44, c = 2 * Math.PI * r, ang = -225 + 270 * p, rad = (ang * Math.PI) / 180; const ticks = Array.from({ length: 28 }, (_, i) => { const a = ((-225 + (270 / 27) * i) * Math.PI) / 180; return `<line x1="${50 + 48 * Math.cos(a)}" y1="${50 + 48 * Math.sin(a)}" x2="${50 + (i % 9 === 0 ? 43 : 45.5) * Math.cos(a)}" y2="${50 + (i % 9 === 0 ? 43 : 45.5) * Math.sin(a)}"/>`; }).join(""); return `<svg class="dial" width="${size}" height="${size}" viewBox="0 0 100 100" role="img" aria-label="${esc(label || Math.round(p * 100) + "% complete")}"><g class="ticks">${ticks}</g><circle class="ring" cx="50" cy="50" r="${r}" transform="rotate(135 50 50)" stroke-dasharray="${c * 0.75} ${c}"/><circle class="arc" cx="50" cy="50" r="${r}" transform="rotate(135 50 50)" stroke-dasharray="${c * 0.75} ${c}" stroke-dashoffset="${c * 0.75}" data-to="${c * 0.75 * (1 - p)}"/><line class="hand" x1="50" y1="50" x2="${50 + 30 * Math.cos(rad)}" y2="${50 + 30 * Math.sin(rad)}"/><circle cx="50" cy="50" r="2" fill="var(--ink)"/><text x="50" y="76" text-anchor="middle" font-size="13">${Math.round(p * 100)}%</text></svg>`; },
  slip: (d) => { const c = contact(d.contactId), ix = stageIx(d.stage), done = d.stage === lastStage(); return `<article class="slip" draggable="true" data-deal="${d.id}" aria-label="${esc(fullName(c))}, ${esc(S.stages[ix].name)}"><div class="slip-head"><a href="#/contact/${c.id}">${esc(fullName(c))}</a>${done ? `<span class="stamp">${esc(S.stages[ix].name)}</span>` : ""}</div><dl><dt>Service</dt><dd>${esc(d.service)}</dd><dt>${d.date >= 0 ? "Next" : "Since"}</dt><dd>${fmtDay(d.date)}</dd><dt>Owner</dt><dd>${esc(user(c.ownerId))}</dd>${d.amount ? `<dt>Value</dt><dd>${money(d.amount)}</dd>` : ""}</dl><div class="slip-track" aria-hidden="true">${S.stages.map((_, i) => `<i class="${i <= ix ? "on" : ""}" style="animation-delay:${i * 60}ms"></i>`).join("")}</div>${ui.select("", "move", S.stages.map((s) => [s.id, s.name]), d.stage, { act: "move", arg: d.id, aria: "Move " + fullName(c) })}</article>`; },
  themes: () => `<fieldset class="themes"><legend>Colour theme</legend>${B.themes.map((th) => `<label class="theme-opt"><input type="radio" name="scheme" value="${th.id}" data-change="scheme" ${(S.scheme || B.defaultTheme) === th.id ? "checked" : ""}><span class="theme-dots" aria-hidden="true">${[th.bg, th.ink, th.sky, th.action].map((c) => `<i style="background:${c}"></i>`).join("")}</span>${esc(th.name)}</label>`).join("")}</fieldset>`,
  timeline: (items) => `<ul class="plain timeline">${items.map((a) => `<li class="${a.type === "STAGE_CHANGE" ? "stage" : ""}"><small>${fmtDay(a.day)} · ${esc(a.type.replace("_", " ").toLowerCase())}</small>${esc(a.text)}</li>`).join("")}</ul>`,
  empty: (title, hint, action) => `<div class="state">${ui.dial(0, 56, "Empty")}<h3>${esc(title)}</h3>${hint ? `<p class="muted">${esc(hint)}</p>` : ""}${action || ""}</div>`,
  error: () => `<div class="state" role="alert"><svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="26" fill="none" stroke="currentColor"/><path d="M28 14v18" stroke="var(--action)" stroke-width="1.5" stroke-linecap="round"/><circle cx="28" cy="40" r="1.5" fill="currentColor"/></svg><h3>${esc(t("error.title"))}</h3><p class="muted">${esc(t("error.body"))}</p>${ui.btn(t("error.retry"), { act: "retry" })}</div>`,
  skeleton: () => `<div class="card grid" aria-busy="true" aria-label="Loading">${[70, 45, 90, 60].map((w) => `<span class="skel" style="width:${w}%"></span>`).join("")}</div>`,
};
function fmtNum(v, f) { return f === "pct" ? Math.round(v) + "%" : f === "h" ? (Math.round(v * 10) / 10) + "h" : String(Math.round(v)); }

function page(key, inner, cta) {
  const ix = NAV.indexOf(key);
  return `<div class="head">${ix < 0 ? "" : `<p class="kicker" aria-hidden="true"><span>${String(ix + 1).padStart(2, "0")} / ${NAV.length}</span>${esc(t("nav." + key))}</p>`}<h1>${esc(t(key + ".title"))}</h1>${cta ? ui.btn(cta[0], { kind: "primary", act: cta[1] }) : ""}</div>${inner}${cta ? `<div class="cta-bar">${ui.btn(cta[0], { kind: "primary", act: cta[1] })}</div>` : ""}`;
}

const R = {};
R.overview = () => {
  const n = S.contacts.length, recent = S.contacts.filter((c) => c.created >= -30).length;
  const active = S.deals.filter((d) => d.stage === lastStage()).length;
  const replies = S.contacts.map((c) => c.replyHours).filter((h) => h > 0).sort((a, b) => a - b);
  const median = replies[Math.floor(replies.length / 2)] || 0;
  const counts = S.stages.map((s) => S.deals.filter((d) => d.stage === s.id).length);
  const due = S.tasks.filter((x) => x.due <= 0 && !x.done);
  const shades = S.stages.map((_, i) => `color-mix(in srgb, var(--ink) ${Math.round(100 - (i / Math.max(1, S.stages.length - 1)) * 82)}%, var(--sky))`);
  return page("overview", `
  <section class="grid kpis" aria-label="Key numbers">
    ${ui.kpi(t("kpi.leads"), recent, "n", [3, 5, 4, 6, 5, 7, recent])}
    ${ui.kpi(t("kpi.active"), active, "n", [2, 2, 3, 3, 4, 4, active], true)}
    ${ui.kpi(t("kpi.conversion"), n ? (active / n) * 100 : 0, "pct", [18, 22, 20, 25, 27, 30, n ? (active / n) * 100 : 0])}
    ${ui.kpi(t("kpi.response"), median, "h", [5, 4.2, 4.5, 3.6, 3, 2.8, median])}
  </section>
  <div class="grid cols" style="margin-top:16px">
    <section class="card"><h2>${esc(t("overview.pipeline"))}</h2>
      <div class="stackbar" role="img" aria-label="${S.stages.map((s, i) => `${s.name} ${counts[i]}`).join(", ")}">${counts.map((c, i) => c ? `<span style="flex:${c};background:${shades[i]};animation-delay:${i * 80}ms"></span>` : "").join("")}</div>
      <ul class="plain legend">${S.stages.map((s, i) => `<li><i style="background:${shades[i]}"></i><a href="#/pipeline">${esc(s.name)}</a><b class="num">${counts[i]}</b></li>`).join("")}</ul>
    </section>
    <section class="card"><h2>${esc(t("overview.tasks"))}</h2>${due.length ? `<ul class="plain list">${due.map(taskRow).join("")}</ul>` : ui.empty(t("tasks.empty"))}</section>
  </div>
  <section class="card" style="margin-top:16px"><h2>${esc(t("overview.activity"))}</h2>${ui.timeline([...S.activities].sort((a, b) => b.day - a.day).slice(0, 6).map((a) => ({ ...a, text: `${fullName(contact(a.contactId))}: ${a.text}` })))}</section>
  `, [t("overview.cta"), "add-contact"]);
};
function taskRow(x) { const c = contact(x.contactId); return `<li><input type="checkbox" class="check" data-change="task" data-arg="${x.id}" ${x.done ? "checked" : ""} aria-label="Mark ${esc(x.title)} done"><div><div class="${x.done ? "done-text" : ""}">${esc(x.title)}</div><small class="muted">${c ? `<a href="#/contact/${c.id}">${esc(fullName(c))}</a> · ` : ""}${fmtDay(x.due)} · ${esc(user(x.ownerId))}</small></div></li>`; }

R.pipeline = () => page("pipeline", `<p class="muted" style="margin:-12px 0 20px">Drag a card, or use its menu, to move it. The last stage stamps the card.</p><div class="board">${S.stages.map((s) => { const ds = S.deals.filter((d) => d.stage === s.id); return `<section class="lane" data-lane="${s.id}" aria-label="${esc(s.name)}"><h2>${esc(s.name)} <span class="num muted">${ds.length}</span></h2>${ds.map(ui.slip).join("") || `<p class="empty-lane">${esc(t("pipeline.empty"))}</p>`}</section>`; }).join("")}</div>`, [t("pipeline.cta"), "add-contact"]);

const F = { q: "", stage: "", tag: "", source: "", view: "all", sel: new Set() };
const BUILTIN_VIEWS = [["all", "All"], ["new", "New this week"], ["reply", "Needs reply"], ["active", "Active clients"]];
function filtered() {
  const q = F.q.toLowerCase();
  return S.contacts.filter((c) => {
    if (q && !`${fullName(c)} ${email(c)} ${c.phone} ${company(c)}`.toLowerCase().includes(q)) return false;
    if (F.stage && dealOf(c.id)?.stage !== F.stage) return false;
    if (F.tag && !c.tags.includes(F.tag)) return false;
    if (F.source && c.source !== F.source) return false;
    if (F.view === "new" && c.created < -7) return false;
    if (F.view === "reply" && !c.tags.includes("Needs reply")) return false;
    if (F.view === "active" && dealOf(c.id)?.stage !== lastStage()) return false;
    return true;
  }).sort((a, b) => b.created - a.created);
}
R.contacts = () => {
  const rows = filtered(), all = rows.length && rows.every((c) => F.sel.has(c.id));
  const views = [...BUILTIN_VIEWS, ...S.views.map((v) => [v.id, v.name])];
  return page("contacts", `
  <div class="chips" role="group" aria-label="Saved views">${views.map(([id, name]) => `<button class="chip" data-act="view" data-arg="${id}" aria-pressed="${F.view === id}">${esc(name)}</button>`).join("")}${ui.btn("Save view", { kind: "ghost", sm: true, act: "save-view" })}</div>
  <div class="toolbar"><label class="sr" for="q">${esc(t("contacts.search"))}</label><input id="q" class="input" type="search" data-input="q" placeholder="${esc(t("contacts.search"))}" value="${esc(F.q)}">
    ${ui.select("", "stage", [["", "All stages"], ...S.stages.map((s) => [s.id, s.name])], F.stage, { act: "filter", arg: "stage", aria: "Filter by stage" })}
    ${ui.select("", "tag", [["", "All tags"], ...B.tags], F.tag, { act: "filter", arg: "tag", aria: "Filter by tag" })}
    ${ui.select("", "source", [["", "All sources"], ...B.sources], F.source, { act: "filter", arg: "source", aria: "Filter by source" })}</div>
  ${F.sel.size ? `<div class="bulk" role="region" aria-label="Bulk actions"><b>${F.sel.size} selected</b>${ui.select("", "bulktag", [["", "Add tag…"], ...B.tags], "", { act: "bulk-tag", aria: "Add tag to selected" })}${ui.select("", "bulkstage", [["", "Move to…"], ...S.stages.map((s) => [s.id, s.name])], "", { act: "bulk-stage", aria: "Move selected" })}${ui.btn("Delete", { sm: true, kind: "ghost btn-danger", act: "bulk-delete" })}${ui.btn("Clear", { sm: true, kind: "ghost", act: "bulk-clear" })}</div>` : ""}
  <div id="contacts-table">${rows.length ? `<div class="table-wrap"><table class="table"><thead><tr><th><input type="checkbox" class="check" data-change="sel-all" ${all ? "checked" : ""} aria-label="Select all"></th><th>Name</th><th>Stage</th><th>Tags</th><th>Source</th><th>Owner</th><th>Added</th></tr></thead><tbody>${rows.map((c) => `<tr aria-selected="${F.sel.has(c.id)}"><td><input type="checkbox" class="check" data-change="sel" data-arg="${c.id}" ${F.sel.has(c.id) ? "checked" : ""} aria-label="Select ${esc(fullName(c))}"></td><td><a href="#/contact/${c.id}">${esc(fullName(c))}</a><br><small class="muted">${esc(c.phone)}</small></td><td>${ui.tag(stageOf(c.id).name, true)}</td><td><span class="tags">${c.tags.map((x) => ui.tag(x)).join("")}</span></td><td data-hide-sm>${esc(c.source)}</td><td data-hide-sm>${esc(user(c.ownerId))}</td><td data-hide-sm>${fmtDay(c.created)}</td></tr>`).join("")}</tbody></table></div>` : ui.empty(t("contacts.empty"), t("contacts.emptyHint"), ui.btn("Clear filters", { act: "clear-filters" }))}</div>
  `, [t("contacts.cta"), "add-contact"]);
};

R.contact = (id) => {
  const c = contact(id);
  if (!c) return ui.empty("Contact not found", "It may have been deleted.", `<a class="btn" href="#/contacts">Back to contacts</a>`);
  const st = stageOf(id), d = dealOf(id), p = progress(id);
  const acts = S.activities.filter((a) => a.contactId === id).sort((a, b) => b.day - a.day);
  const tasks = S.tasks.filter((x) => x.contactId === id), notes = S.notes.filter((n) => n.contactId === id), files = S.files.filter((f) => f.contactId === id);
  return `<p style="margin-bottom:16px"><a href="#/contacts" class="muted">Contacts</a></p>
  <section class="card profile" style="margin-bottom:16px">${ui.dial(p, 112, `${Math.round(p * 100)}% through the pipeline`)}
    <div><h1>${esc(fullName(c))}</h1><p class="muted">${esc([c.title, company(c)].filter(Boolean).join(", ") || c.source)}</p><div class="tags" style="margin-top:8px">${ui.tag(st.name, true)}${c.tags.map((x) => ui.tag(x)).join("")}</div></div>
    <div class="grid" style="justify-items:start">${ui.btn(st.next, { kind: "primary", act: "advance", arg: id })}<small class="muted">Next step in ${esc(st.name)}</small></div></section>
  <div class="grid cols">
    <div class="grid">
      <section class="card"><h2>${esc(t("detail.timeline"))}</h2>${acts.length ? ui.timeline(acts) : ui.empty("No activity yet")}</section>
      <section class="card"><h2>${esc(t("detail.notes"))}</h2><form class="grid" data-form="note" data-arg="${id}"><label class="sr" for="note">Note</label><textarea id="note" name="text" class="textarea" placeholder="${esc(t("detail.notePlaceholder"))}" required></textarea><div>${ui.btn("Save note", { type: "submit" })}</div></form>${notes.length ? `<ul class="plain list" style="margin-top:12px">${notes.map((n) => `<li><div>${esc(n.text)}<br><small class="muted">${fmtDay(n.day)}</small></div></li>`).join("")}</ul>` : ""}</section>
    </div>
    <div class="grid" style="align-content:start">
      <section class="card"><h2>${esc(t("detail.details"))}</h2><dl class="grid" style="grid-template-columns:auto 1fr;gap:6px 16px;margin:0"><dt class="muted">Email</dt><dd style="margin:0">${esc(email(c))}</dd><dt class="muted">Phone</dt><dd style="margin:0">${esc(c.phone)}</dd><dt class="muted">Service</dt><dd style="margin:0">${esc(d?.service)}</dd>${d?.amount ? `<dt class="muted">Value</dt><dd style="margin:0">${money(d.amount)}</dd>` : ""}<dt class="muted">Source</dt><dd style="margin:0">${esc(c.source)}</dd><dt class="muted">Owner</dt><dd style="margin:0">${esc(user(c.ownerId))}</dd></dl></section>
      <section class="card"><h2>${esc(t("detail.tasks"))}</h2>${tasks.length ? `<ul class="plain list">${tasks.map(taskRow).join("")}</ul>` : `<p class="muted">No tasks for this contact.</p>`}</section>
      <section class="card"><h2>${esc(t("detail.files"))}</h2>${files.length ? `<ul class="plain list">${files.map((f) => `<li><div>${esc(f.name)}<br><small class="muted">${esc(f.size)} · ${fmtDay(f.day)}</small></div></li>`).join("")}</ul>` : `<p class="muted">No files yet. File storage is not connected in this template.</p>`}</section>
    </div>
  </div>`;
};

let taskMode = "list";
R.tasks = () => {
  const open = S.tasks.filter((x) => !x.done).sort((a, b) => a.due - b.due), done = S.tasks.filter((x) => x.done);
  const days = Array.from({ length: 7 }, (_, i) => i - ((today.getDay() + 6) % 7));
  return page("tasks", `<div class="chips" role="group" aria-label="View">${["list", "week"].map((m) => `<button class="chip" data-act="task-mode" data-arg="${m}" aria-pressed="${taskMode === m}">${m === "list" ? "List" : "Week"}</button>`).join("")}</div>
  ${taskMode === "list" ? `<div class="grid cols-even"><section class="card"><h2>Open</h2>${open.length ? `<ul class="plain list">${open.map(taskRow).join("")}</ul>` : ui.empty(t("tasks.empty"))}</section><section class="card"><h2>Done</h2>${done.length ? `<ul class="plain list">${done.map(taskRow).join("")}</ul>` : `<p class="muted">Nothing finished yet.</p>`}</section></div>`
  : `<div class="week">${days.map((o) => `<section class="day ${o === 0 ? "today" : ""}" aria-label="${weekday(o)}"><h3>${weekday(o)}</h3>${S.tasks.filter((x) => x.due === o).map((x) => `<p class="${x.done ? "done-text" : ""}">${esc(x.title)}</p>`).join("")}</section>`).join("")}</div>`}`, [t("tasks.cta"), "add-task"]);
};

let formSource = B.sources[0];
R.forms = () => {
  const on = S.formFields.filter((f) => f.on);
  const subs = S.contacts.filter((c) => c.source === "Website form" || c.formSource).sort((a, b) => b.created - a.created).slice(0, 5);
  const code = `<script src="https://your-domain.com/intake.js"\n  data-form="intake"\n  data-source="${formSource.toLowerCase().replace(/\s+/g, "-")}"\n  data-stage="${S.stages[0].id}" async></script>`;
  return page("forms", `<div class="grid cols-even">
    <section class="card"><h2>Fields</h2><ul class="plain list">${S.formFields.map((f) => `<li><input type="checkbox" class="check" data-change="field-on" data-arg="${f.key}" ${f.on ? "checked" : ""} aria-label="Show ${esc(f.label)}"><div style="flex:1">${esc(f.label)}<br><small class="muted">Placeholder: ${esc(f.placeholder)}</small></div><label class="muted" style="font-size:13px;display:flex;gap:6px;align-items:center"><input type="checkbox" data-change="field-req" data-arg="${f.key}" ${f.required ? "checked" : ""}> Required</label></li>`).join("")}</ul>
      <div style="margin-top:16px">${ui.select("Tag new leads with source", "source", B.sources, formSource, { act: "form-source" })}</div>
      <h3 style="margin:20px 0 8px">Embed code</h3><pre class="embed" id="embed">${esc(code)}</pre></section>
    <section class="card well"><h2>${esc(t("forms.preview"))}</h2><form class="grid" data-form="lead" novalidate>${on.map((f) => f.key === "message" ? `<label class="field"><span>${esc(f.label)}</span><textarea class="textarea" name="message" placeholder="${esc(f.placeholder)}"></textarea></label>` : f.key === "service" ? ui.select(f.label, "service", B.services, B.services[0]) : ui.input(f.label, { name: f.key, placeholder: f.placeholder, required: f.required, type: f.key === "email" ? "email" : f.key === "phone" ? "tel" : "text" })).join("")}<div>${ui.btn(t("forms.submit"), { type: "submit" })}</div><small class="muted">Test submissions land in ${esc(S.stages[0].name)}, tagged ${esc(formSource)}.</small></form></section>
  </div>
  <section class="card" style="margin-top:16px"><h2>${esc(t("forms.submissions"))}</h2>${subs.length ? `<ul class="plain list">${subs.map((c) => `<li><div style="flex:1"><a href="#/contact/${c.id}">${esc(fullName(c))}</a><br><small class="muted">${fmtDay(c.created)}</small></div>${ui.tag(c.formSource || c.source)}</li>`).join("")}</ul>` : ui.empty("No submissions yet")}</section>`, [t("forms.cta"), "copy-embed"]);
};

R.reports = () => {
  const counts = S.stages.map((s, i) => S.deals.filter((d) => stageIx(d.stage) >= i).length), top = counts[0] || 1;
  const src = B.sources.map((s) => { const cs = S.contacts.filter((c) => c.source === s); return [s, cs.length, cs.filter((c) => dealOf(c.id)?.stage === lastStage()).length]; });
  const smax = Math.max(1, ...src.map((x) => x[1]));
  const weeks = [0, 1, 2, 3, 4, 5].map((w) => { const hs = S.contacts.filter((c) => c.created <= -w * 7 + 6 - 6 && c.created > -(w + 1) * 7 && c.replyHours > 0).map((c) => c.replyHours); return [w, hs.length ? hs.reduce((a, b) => a + b, 0) / hs.length : 0]; }).reverse();
  const wmax = Math.max(1, ...weeks.map((w) => w[1]));
  return page("reports", `<div class="grid cols-even">
    <section class="card"><h2>${esc(t("reports.conversion"))}</h2><div class="bars">${S.stages.map((s, i) => `<div class="bar"><span>${esc(s.name)}</span><span class="track" role="img" aria-label="${esc(s.name)}: ${counts[i]} of ${top}"><span class="fill" style="display:block;width:${(counts[i] / top) * 100}%;animation-delay:${i * 70}ms"></span></span><b class="num">${Math.round((counts[i] / top) * 100)}%</b></div>`).join("")}</div></section>
    <section class="card"><h2>${esc(t("reports.sources"))}</h2><div class="bars">${src.map(([s, n, w], i) => `<div class="bar"><span>${esc(s)}</span><span class="track" role="img" aria-label="${esc(s)}: ${n} leads, ${w} active"><span class="fill" style="display:block;width:${(n / smax) * 100}%;animation-delay:${i * 70}ms"></span></span><b class="num">${n} / ${w}</b></div>`).join("")}</div><p class="muted" style="margin-top:12px;font-size:13px">Leads / active clients per source.</p></section>
  </div>
  <section class="card" style="margin-top:16px"><h2>${esc(t("reports.response"))}</h2><div class="cols-chart" role="img" aria-label="Average first reply by week: ${weeks.map(([w, h]) => `${w ? w + " weeks ago" : "this week"} ${h.toFixed(1)} hours`).join(", ")}">${weeks.map(([w, h], i) => `<div><b class="num">${h ? h.toFixed(1) : "–"}</b><span style="height:${Math.max(2, (h / wmax) * 100)}%;animation-delay:${i * 70}ms"></span><small class="muted">${w ? "W-" + w : "This wk"}</small></div>`).join("")}</div></section>`, [t("reports.cta"), "export"]);
};

R.settings = () => page("settings", `<div class="grid cols-even">
  <section class="card"><h2>Brand</h2><div class="grid">${ui.input("Business name", { name: "brandName", value: B.name })}
    ${ui.themes()}
    <div class="grid" style="grid-template-columns:1fr 1fr">${[["action", "Action colour"], ["sky", "Well colour"]].map(([k, l]) => `<label class="field"><span>${l}</span><input type="color" class="input" data-input="color" data-arg="${k}" value="${(B.themes.find((x) => x.id === S.scheme) || B.colors)[k]}" style="padding:4px;height:44px"></label>`).join("")}</div>
    <label class="field"><span>Theme</span><select class="select" data-change="theme" aria-label="Theme">${[["", "Match device"], ["light", "Light"], ["dark", "Dark"]].map(([v, l]) => `<option value="${v}" ${(S.theme || "") === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
    <p class="muted" style="font-size:13px">These preview live. To make them permanent, edit brand.json and rebuild.</p></div></section>
  <section class="card"><h2>Pipeline stages</h2><ul class="plain grid">${S.stages.map((s, i) => `<li class="grid" style="grid-template-columns:1fr 1fr auto;gap:8px;align-items:center"><input class="input" data-input="stage-name" data-arg="${i}" value="${esc(s.name)}" aria-label="Stage ${i + 1} name"><input class="input" data-input="stage-next" data-arg="${i}" value="${esc(s.next)}" aria-label="Stage ${i + 1} next action"><button class="icon-btn" data-act="stage-del" data-arg="${i}" aria-label="Remove ${esc(s.name)}" ${S.stages.length < 3 ? "disabled" : ""}>${icon("close")}</button></li>`).join("")}</ul><div style="margin-top:12px">${ui.btn("Add stage", { sm: true, act: "stage-add" })}</div></section>
  <section class="card"><h2>Custom fields</h2><div class="table-wrap"><table class="table"><thead><tr><th>Field</th><th>Type</th><th>On</th></tr></thead><tbody>${B.fields.map((f) => `<tr><td>${esc(f.label)}</td><td>${esc(f.type)}</td><td>${esc(f.entity)}</td></tr>`).join("")}</tbody></table></div></section>
  <section class="card"><h2>Users and roles</h2><ul class="plain list">${S.users.map((u) => `<li><div style="flex:1">${esc(u.name)}<br><small class="muted">${esc(B.roles.find((r) => r.name === u.role)?.can)}</small></div>${ui.tag(u.role)}</li>`).join("")}</ul></section>
  <section class="card"><h2>Integrations</h2><ul class="plain list">${B.integrations.map((n) => `<li><div style="flex:1">${esc(n)}</div>${ui.tag("Not connected")}</li>`).join("")}</ul></section>
  <section class="card"><h2>Sample data</h2><p class="muted" style="margin-bottom:12px">Everything here is stored in this browser only.</p>${ui.btn("Reset sample data", { kind: "ghost btn-danger", act: "reset" })}</section>
</div>`, [t("settings.cta"), "save-settings"]);

R.components = () => {
  const d = S.deals[1], sw = Object.entries(B.colors).filter(([, v]) => v.startsWith("#"));
  const ex = (name, desc, html) => `<section><h2>${name}</h2><p class="muted">${desc}</p><div class="row">${html}</div></section>`;
  return `<div class="head"><h1>${esc(t("components.title"))}</h1></div><div class="doc">
  ${ex("Colour tokens", "Generated from brand.json into tokens.css. Action colour appears once per screen.", sw.map(([k, v]) => `<div class="swatch"><i style="background:${v}"></i>${k}<code>${v}</code></div>`).join(""))}
  ${ex("Colour themes", "Eight palettes from brand.json themes. Each keeps one action colour with AA contrast. Switch here, in Settings, or with cmd-K.", ui.themes())}
  ${ex("Type", "Mona Sans, one family. Wide cut for headings and numerals. Scale " + B.type.scale.join(" / ") + ".", `<div class="grid"><span class="num" style="font-size:var(--f1)">56</span><h1>Heading 28</h1><h2>Heading 17</h2><p>Body 14. Plain, short sentences.</p></div>`)}
  ${ex("Button", "Primary (one per screen), secondary, ghost, small, disabled.", `<button class="btn btn-primary" type="button" tabindex="-1" aria-hidden="true" data-demo>Primary</button>${ui.btn("Secondary")}${ui.btn("Ghost", { kind: "ghost" })}${ui.btn("Small", { sm: true })}${ui.btn("Disabled", { disabled: true })}`)}
  ${ex("Input and select", "Default, filled, invalid. Placeholders read like real data.", `<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr));width:100%">${ui.input("Full name", { placeholder: "Jordan Ellis" })}${ui.input("Email", { value: "youremail@gmail.com" })}${ui.input("Phone", { placeholder: "(727) 555-0142", invalid: true, error: "Add a 10 digit number." })}${ui.select("Service", "svc", B.services, B.services[0])}</div>`)}
  ${ex("Tag", "Neutral and sky (stage).", `${ui.tag("VIP")}${ui.tag(S.stages[2].name, true)}`)}
  ${ex("KPI tile", "Number ticks up on load. Gold glow marks the one highlighted tile.", `<div class="grid kpis" style="width:100%">${ui.kpi("Default", 24, "n", [3, 4, 6, 5, 8, 9])}${ui.kpi("Highlighted", 12, "n", [2, 3, 3, 5, 6, 7], true)}</div>`)}
  ${ex("Dial", "Hairline instrument. Arc fills to progress; the accent hand points at it.", [0, 0.4, 1].map((p) => ui.dial(p, 112)).join(""))}
  ${ex("Stage card", "The living slip: fields fill as it moves, the track fills per stage, and the last stage stamps it.", `<div style="width:280px">${ui.slip({ ...d, stage: S.stages[2].id })}</div><div style="width:280px">${ui.slip({ ...d, stage: lastStage() })}</div>`)}
  ${ex("Table", "Sticky header on desktop, stacked rows under 700px.", `<div class="table-wrap" style="width:100%"><table class="table"><thead><tr><th>Name</th><th>Stage</th></tr></thead><tbody><tr><td>${esc(fullName(S.contacts[0]))}</td><td>${ui.tag(stageOf(S.contacts[0].id).name, true)}</td></tr></tbody></table></div>`)}
  ${ex("Timeline", "Stage changes use the action dot.", `<div style="width:100%">${ui.timeline(S.activities.slice(0, 3))}</div>`)}
  ${ex("Card and well", "Card for content, sky well for a highlighted area.", `<div class="card" style="flex:1">Card</div><div class="well" style="flex:1">Well</div>`)}
  ${ex("Modal, toast, command palette", "Esc closes. Focus returns to the trigger.", `${ui.btn("Open modal", { act: "demo-modal" })}${ui.btn("Show toast", { act: "demo-toast" })}${ui.btn("Open palette", { act: "cmdk" })}<span class="kbd">⌘K</span>`)}
  ${ex("Empty, loading, error", "Every list has all three.", `<div class="card" style="flex:1">${ui.empty("Nothing here yet", "Add the first one.")}</div><div style="flex:1">${ui.skeleton()}</div><div class="card" style="flex:1">${ui.error()}</div>`)}
  </div>`;
};

const K = () => S.content;
const brainPct = () => { const all = K().brain.flatMap((s) => s.items); return all.filter((i) => i[1]).length / all.length; };
const brainText = () => K().brain.map((s) => `${s.label}:\n${s.items.map(([l, v]) => `- ${l}: ${v || "TBC"}`).join("\n")}`).join("\n") + (K().notes.length ? "\nNotes:\n" + K().notes.map((n) => "- " + n.text).join("\n") : "");
const promptFor = (screen, task) => `Use the ${B.agents[screen]} agent from .claude/agents. Read this brief first, then do the task. Mark anything you cannot know as TBC.\n\nBRIEF\n${brainText()}\n\nTASK\n${task}`;
const copyText = (txt, msg) => (navigator.clipboard?.writeText(txt) ?? Promise.reject()).then(() => toast(msg), () => modal(`<div class="dialog" role="dialog" aria-modal="true" aria-label="Copy"><textarea class="input" rows="12" readonly>${esc(txt)}</textarea><div class="actions">${ui.btn("Close", { act: "close" })}</div></div>`));
const script = (id) => K().scripts.find((x) => x.id === id);
const scriptCard = (x) => `<a class="card script" href="#/scripts/${x.id}"><span class="label">${esc(x.status)} · ${fmtDay(x.day)}</span><h3>${esc(x.title)}</h3><p class="muted">${esc(x.hook)}</p></a>`;
const fmtK = (n) => n >= 1000 ? (Math.round(n / 100) / 10) + "k" : String(n);
const secs = (n) => `0:${String(n).padStart(2, "0")}`;

R.studio = () => { const up = K().calendar.filter((k) => k.day >= 0).sort((a, b) => a.day - b.day); return page("studio", `<p class="lead">Good ${["morning", "afternoon", "evening"][Math.min(2, Math.max(0, Math.floor((new Date().getHours() - 6) / 6)))]}, ${esc(S.users[0].name.split(" ")[0])}.</p>
  <form class="card idea" data-form="idea"><label class="field"><span>${esc(t("studio.ask"))}</span><textarea class="input" name="idea" rows="3" placeholder="${esc(t("studio.placeholder"))}"></textarea></label></form>
  <div class="row quick">${[["Fill in your brain", "brain"], ["See what's working", "insights"], ["Plan the week", "calendar"], ["Sort footage", "footage"]].map(([l, r]) => `<a class="btn btn-sm" href="#/${r}">${esc(l)}</a>`).join("")}</div>
  <div class="grid cols-even"><section><h2>Recent scripts</h2><div class="scripts">${K().scripts.slice(0, 3).map(scriptCard).join("")}</div></section>
  <section class="card"><h2>Coming up</h2><div class="dial-row">${ui.dial(brainPct(), 96, "Brain complete")}<div><p>Brain complete</p><a href="#/brain">Teach it more</a></div></div><ul class="plain list">${up.map((k) => `<li><span>${esc(k.title)}</span><small class="muted">${esc(k.format)} · ${fmtDay(k.day)}</small></li>`).join("") || `<li class="muted">Nothing planned</li>`}</ul></section></div>`, [t("studio.cta"), "idea-go"]); };

R.brain = () => page("brain", `<p class="lead">${esc(t("brain.lead"))}</p><div class="grid brain-grid"><section class="card brain-dial">${ui.dial(brainPct(), 140, "Brain complete")}<p>Brain complete</p><p class="muted">Tap a line to teach it. Empty lines go to Claude as TBC.</p>${ui.btn("Copy brain for Claude", { sm: true, act: "copy-brain" })}</section>
  <div class="grid cols-even">${K().brain.map((s, si) => `<section class="card"><h2>${esc(s.label)} <span class="num muted">${s.items.filter((i) => i[1]).length}/${s.items.length}</span></h2><ul class="plain list">${s.items.map(([l, v], ii) => `<li><button class="row-btn" data-act="brain-edit" data-arg="${si}.${ii}"><span>${esc(l)}</span><small class="${v ? "" : "muted"}">${esc(v || "Add this")}</small></button></li>`).join("")}</ul></section>`).join("")}</div></div>
  <form class="card" data-form="brain-note" style="margin-top:16px"><label class="field"><span>Quick note</span><textarea class="input" name="text" rows="2" placeholder="${esc(t("brain.placeholder"))}"></textarea></label><ul class="plain list">${K().notes.map((n) => `<li><span>${esc(n.text)}</span><small class="muted">${fmtDay(n.day)}</small></li>`).join("")}</ul></form>`, [t("brain.cta"), "brain-save"]);

R.insights = () => { const st = K().stats, col = (v) => `<section class="card"><h2>${esc(t("insights." + v))}</h2><ul class="plain list">${K().posts.filter((p) => p.verdict === v).map((p) => `<li><span>${esc(p.title)}</span><small class="muted num">${fmtK(p.views)} views · ${fmtK(p.saves)} saves · ${p.follows} follows</small></li>`).join("") || `<li class="muted">None yet</li>`}</ul></section>`;
  return page("insights", `<div class="grid kpis">${ui.kpi("Views, last 14 days", st.views.reduce((a, b) => a + b, 0) * 1000, "n", st.views, true)}${ui.kpi("Followers", st.followers.at(-1), "n", st.followers)}${ui.kpi("Posts", st.posts, "n", st.views.map((v, i) => i))}${ui.kpi("Saves", st.saves, "n", st.views.slice().reverse())}</div>
  <p class="muted">Sample numbers. Connect an account to replace them (TBC).</p><div class="grid cols-3">${["again", "hook", "never"].map(col).join("")}</div>`, [t("insights.cta"), "copy-review"]); };

R.calendar = () => { const first = new Date(today.getFullYear(), today.getMonth(), 1), n = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate(), lead = (first.getDay() + 6) % 7, off0 = Math.round((first - today) / DAY);
  const cells = Array.from({ length: n }, (_, i) => { const o = off0 + i, posts = K().calendar.filter((k) => k.day === o); return `<div class="day ${posts.length ? "has" : ""} ${o === 0 ? "today" : ""}" data-day="${o}" aria-label="${esc(dateOf(o).toDateString())}"><span class="d">${dateOf(o).getDate()}<span class="wd"> ${dateOf(o).toLocaleDateString("en-US", { weekday: "short" })}</span></span>${posts.map((k) => `<button class="post" draggable="true" data-post="${k.id}" data-act="post-move" data-arg="${k.id}"><b>${esc(k.format)}</b>${esc(k.title)}</button>`).join("")}</div>`; });
  return page("calendar", `<p class="muted" style="margin:-12px 0 16px">${esc(today.toLocaleDateString("en-US", { month: "long", year: "numeric" }))}. Drag a post to another day, or tap it to move it.</p><div class="cal"><div class="dow">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((x) => `<span>${x}</span>`).join("")}</div>${'<div class="pad"></div>'.repeat(lead)}${cells.join("")}</div>`, [t("calendar.cta"), "post-add"]); };

R.scripts = (id) => { const x = script(id);
  if (!x) return page("scripts", `<div class="scripts wide">${K().scripts.map(scriptCard).join("")}</div>`, [t("scripts.new"), "script-new"]);
  return page("scripts", `<a class="back" href="#/scripts">All scripts</a><article class="card doc-card"><span class="label">${esc(x.status)} · ${fmtDay(x.day)}</span><h2>${esc(x.title)}</h2><p class="hook">${esc(x.hook)}</p><ol class="beats">${x.body.map((b) => `<li>${esc(b)}</li>`).join("")}</ol><div class="row">${ui.btn("Copy prompt for Claude", { sm: true, act: "copy-script", arg: x.id })}${ui.btn("Send to edit room", { sm: true, kind: "ghost", act: "to-edit", arg: x.id })}</div></article>`, [t("scripts.cta"), "carousel:" + x.id]); };

R.edit = () => { const e = K().edit, x = script(e.scriptId), st = K().styles.find((s) => s.id === e.styleId);
  return page("edit", `<div class="grid cols-even"><section class="card"><span class="label">${e.approved ? "Approved" : "In review"} · ${e.cuts} cuts · ${secs(e.length)}</span><h2>${esc(x?.title || "No script")}</h2>
  <div class="clipview" aria-hidden="true">${ui.dial(e.approved ? 1 : 0.6, 64)}</div>
  <div class="tl" role="list" aria-label="Notes on the timeline">${e.notes.map((n) => `<span class="mark" role="listitem" style="left:${(n.t / e.length) * 100}%" title="${esc(n.text)}">${secs(n.t)}</span>`).join("")}</div>
  <ul class="plain list">${e.notes.map((n) => `<li><span>${esc(n.text)}</span><small class="num muted">${secs(n.t)}</small></li>`).join("")}</ul>
  <form class="note-form" data-form="edit-note"><input class="input" name="t" type="number" min="0" max="${e.length}" placeholder="12" aria-label="Second"><input class="input" name="text" placeholder="Zoom on the logo here" aria-label="Note" required>${ui.btn("Add note", { sm: true, type: "submit" })}</form></section>
  <section class="card"><h2>${esc(t("edit.styles"))}</h2><ul class="plain list">${K().styles.map((s) => `<li class="style"><label class="row-btn"><input type="radio" name="style" value="${s.id}" data-change="style" ${s.id === e.styleId ? "checked" : ""}><span><b>${esc(s.name)}</b><small class="muted">${esc(s.source)}</small><small>${s.notes.map(esc).join(" · ")}</small></span></label></li>`).join("")}</ul>
  <form class="note-form" data-form="style-learn"><input class="input" name="url" type="url" placeholder="${esc(t("edit.learnPlaceholder"))}" aria-label="${esc(t("edit.learn"))}" required>${ui.btn("Learn style", { sm: true, type: "submit" })}</form><p class="muted">Style learning needs a video model. Here it saves the link with notes marked TBC.</p></section></div>`, e.approved ? null : [t("edit.cta"), "edit-approve"]); };

R.footage = () => { const f = footF || "", cl = K().clips.filter((c) => !f || c.folder === f);
  return page("footage", `<div class="chips" role="group" aria-label="Folders"><button class="chip" data-act="folder" data-arg="" aria-pressed="${!f}">All ${K().clips.length}</button>${K().folders.map((x) => `<button class="chip" data-act="folder" data-arg="${esc(x)}" aria-pressed="${f === x}">${esc(x)} ${K().clips.filter((c) => c.folder === x).length}</button>`).join("")}</div>
  <div class="clips">${cl.map((c) => `<figure class="card clip"><div class="still" aria-hidden="true"><span class="num">${secs(c.secs)}</span></div><figcaption>${esc(c.name)}</figcaption>${ui.select("", "folder", K().folders, c.folder, { act: "clip-folder", arg: c.id, aria: "Folder for " + c.name })}</figure>`).join("") || ui.empty("No clips in this folder", "Move a clip here with its folder menu.")}</div>`, [t("footage.cta"), "footage-sort"]); };

R.trials = () => page("trials", `<p class="lead">${esc(t("trials.lead"))}</p>${K().trials.map((tr) => `<section class="card"><h2>${esc(tr.video)}</h2><ul class="plain list hooks">${tr.hooks.map(([h, s], i) => `<li><span><small class="label">Hook ${"ABC"[i]}</small>${esc(h)}</span>${s === "approved" ? ui.tag("Approved", true) : ui.btn("Approve", { sm: true, act: "hook-yes", arg: tr.id + "." + i })}</li>`).join("")}</ul></section>`).join("") || ui.empty("No trial reels yet", "Approve an edit and it gets 3 hooks here.")}`, K().trials.some((tr) => tr.hooks.some((h) => h[1] === "ready")) ? [t("trials.cta"), "hooks-all"] : null);

let footF = "";

function shell() {
  document.body.innerHTML = `<div class="movement" aria-hidden="true">${movement()}</div><div class="leak" aria-hidden="true"></div><div class="app"><header class="side"><a class="brand" href="#/overview">${B.wordmark}<span aria-hidden="true">${esc(B.name).replace(/\.$/, '<b class="dot">.</b>')}</span><span class="sr">${esc(B.spoken ?? B.name)}</span></a><button class="icon-btn kbd-btn" data-act="cmdk" aria-label="Open command palette">${icon("search")}</button><button class="icon-btn menu-btn" data-act="menu" aria-label="Menu" aria-expanded="false">${icon("menu")}</button><nav class="nav" aria-label="Main">${NAV_GROUPS.map(([g, ks]) => `${g ? `<span class="nav-group">${esc(t("nav.group." + g))}</span>` : `<span class="nav-group" aria-hidden="true"></span>`}${ks.map((k) => `<a href="#/${k}">${icon(k)}${esc(t("nav." + k))}</a>`).join("")}`).join("")}</nav></header><main class="main" id="main" tabindex="-1"></main></div><div class="toasts" role="status" aria-live="polite"></div>`;
}
function route() {
  const [name, arg] = location.hash.replace(/^#\/?/, "").split("/");
  const r = R[name] ? name : "overview";
  const main = $("#main");
  try { main.innerHTML = R[r](arg); } catch (e) { console.error(e); main.innerHTML = ui.error(); }
  const here = "#/" + (r === "contact" ? "contacts" : r);
  $$(".nav a").forEach((a) => a.getAttribute("href") === here ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  document.title = `${t("nav." + (r === "contact" ? "contacts" : r))} · ${B.name}`;
  $(".side").classList.remove("menu-open");
  animate(main);
  bindDrag(main);
  const mark = $(".brand svg");
  if (mark) mark.style.transform = `rotate(${++ticks * 22.5}deg)`;
}
let ticks = 0;
function movement() {
  const track = Array.from({ length: 60 }, (_, i) => { const a = (i * Math.PI) / 30, r1 = i % 5 ? 270 : 258; return `M${(r1 * Math.sin(a)).toFixed(1)} ${(-r1 * Math.cos(a)).toFixed(1)}L${(280 * Math.sin(a)).toFixed(1)} ${(-280 * Math.cos(a)).toFixed(1)}`; }).join("");
  return `<svg viewBox="-300 -300 600 600"><circle r="284"/><path d="${track}"/><g class="mv-a"><path d="${gearPath(206, 32, 12)}"/><circle r="150"/><circle r="22"/><path d="M0-22V-150M0 22V150M-22 0H-150M22 0H150"/></g><g transform="translate(-194.5 194.5)"><g class="mv-b"><path d="${gearPath(81, 12, 12)}"/><circle r="14"/></g></g></svg>`;
}
function pointerLeak() {
  if (RM.matches || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const leak = $(".leak");
  let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf = 0, card = null, rect = null;
  const step = () => { x += (tx - x) * 0.14; y += (ty - y) * 0.14; leak.style.transform = `translate3d(${x - 260}px,${y - 260}px,0)`; raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(step) : 0; };
  addEventListener("pointermove", (e) => {
    tx = e.clientX; ty = e.clientY; leak.classList.add("on");
    const c = e.target.closest?.(".card:not(.glow)");
    if (c !== card) { card = c; rect = c?.getBoundingClientRect(); }
    if (card) { card.style.setProperty("--mx", tx - rect.left + "px"); card.style.setProperty("--my", ty - rect.top + "px"); }
    if (!raf) raf = requestAnimationFrame(step);
  }, { passive: true });
  addEventListener("scroll", () => { card = null; }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => leak.classList.remove("on"));
}
function animate(root) {
  $$(".dial .arc", root).forEach((el) => { if (RM.matches) el.style.transition = "none"; requestAnimationFrame(() => requestAnimationFrame(() => el.setAttribute("stroke-dashoffset", el.dataset.to))); });
  if (RM.matches) return;
  $$(".head,.card,.lane,.table-wrap", root).slice(0, 10).forEach((el, i) => el.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 600, delay: i * 40, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }));
  $$(".spark path", root).forEach((el, i) => { const L = el.getTotalLength(); el.animate([{ strokeDasharray: L, strokeDashoffset: L }, { strokeDasharray: L, strokeDashoffset: 0 }], { duration: 1100, delay: 200 + i * 60, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }); });
  $$("[data-count]", root).forEach((el) => { const to = +el.dataset.count, f = el.dataset.fmt, t0 = performance.now(), dur = 900; const step = (now) => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = fmtNum(to * e, f); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); });
}
function rerender() { const y = scrollY; route(); scrollTo(0, y); }

function moveDeal(id, stage) {
  const d = S.deals.find((x) => x.id === id); if (!d || d.stage === stage) return;
  d.stage = stage; const s = S.stages[stageIx(stage)];
  S.activities.push({ contactId: d.contactId, type: "STAGE_CHANGE", text: "Moved to " + s.name, day: 0 });
  save(); rerender(); toast(`${fullName(contact(d.contactId))} moved to ${s.name}`);
}
function bindDrag(root) {
  $$(".slip[draggable]", root).forEach((el) => {
    el.addEventListener("dragstart", (e) => { e.dataTransfer.setData("text/plain", el.dataset.deal); el.classList.add("dragging"); });
    el.addEventListener("dragend", () => el.classList.remove("dragging"));
  });
  $$(".lane", root).forEach((lane) => {
    lane.addEventListener("dragover", (e) => { e.preventDefault(); lane.classList.add("over"); });
    lane.addEventListener("dragleave", () => lane.classList.remove("over"));
    lane.addEventListener("drop", (e) => { e.preventDefault(); lane.classList.remove("over"); moveDeal(e.dataTransfer.getData("text/plain"), lane.dataset.lane); });
  });
  $$(".post[draggable]", root).forEach((el) => el.addEventListener("dragstart", (e) => e.dataTransfer.setData("text/post", el.dataset.post)));
  $$(".day", root).forEach((day) => {
    day.addEventListener("dragover", (e) => { if (e.dataTransfer.types.includes("text/post")) { e.preventDefault(); day.classList.add("over"); } });
    day.addEventListener("dragleave", () => day.classList.remove("over"));
    day.addEventListener("drop", (e) => { e.preventDefault(); day.classList.remove("over"); const k = K().calendar.find((x) => x.id === e.dataTransfer.getData("text/post")); if (!k) return; k.day = +day.dataset.day; save(); rerender(); toast("Post moved to " + fmtDay(k.day)); });
  });
}

function toast(msg) { const el = document.createElement("div"); el.className = "toast"; el.textContent = msg; $(".toasts").append(el); setTimeout(() => el.remove(), 3200); }

let lastFocus;
function modal(html, onOpen) {
  closeModal(); lastFocus = document.activeElement;
  const o = document.createElement("div"); o.className = "overlay"; o.innerHTML = html; document.body.append(o);
  o.addEventListener("mousedown", (e) => { if (e.target === o) closeModal(); });
  o.addEventListener("keydown", (e) => { if (e.key !== "Tab") return; const f = $$("button,input,select,textarea,a[href],[tabindex='0']", o).filter((x) => !x.disabled); if (!f.length) return; const [a, z] = [f[0], f[f.length - 1]]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } });
  (onOpen?.(o)) ?? $("input,select,textarea,button", o)?.focus();
}
function closeModal() { const o = $(".overlay"); if (!o) return; o.remove(); lastFocus?.focus?.(); }
function formDialog(title, kind, fields, submit) { modal(`<div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dlg-t"><h2 id="dlg-t">${esc(title)}</h2><form class="grid" data-form="${kind}">${fields}<div class="actions">${ui.btn("Cancel", { kind: "ghost", act: "close" })}${ui.btn(submit, { type: "submit" })}</div></form></div>`); }

function addContact(v, source) {
  const [first, ...rest] = (v.name || "New contact").trim().split(/\s+/);
  const c = { id: uid("c"), first, last: rest.join(" "), phone: v.phone || "", companyId: null, title: "", source: source || v.source || B.sources[0], tags: ["New"], ownerId: S.users[0].id, created: 0, replyHours: 0 };
  S.contacts.push(c);
  S.deals.push({ id: uid("d"), contactId: c.id, service: v.service || B.services[0], stage: S.stages[0].id, amount: 0, date: 1 });
  S.activities.push({ contactId: c.id, type: source ? "FORM" : "NOTE", text: source ? "Submitted the intake form" : "Added by hand", day: 0 });
  save(); return c;
}

let cmdIx = 0;
function commands(q) {
  const base = [...NAV.map((k) => ({ label: "Go to " + t("nav." + k), hint: "Page", run: () => (location.hash = "#/" + k) })), { label: "Add contact", hint: "Action", run: () => act("add-contact") }, { label: "Add task", hint: "Action", run: () => act("add-task") }, { label: "Replay intro", hint: "Action", run: () => setTimeout(() => intro(true), 60) }, { label: "Switch light or dark", hint: "Action", run: () => { S.theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; applyTheme(); save(); } }, ...B.themes.map((th) => ({ label: "Theme: " + th.name, hint: "Colour", run: () => { applyScheme(th.id); save(); rerender(); toast("Theme: " + th.name); } }))];
  const people = S.contacts.map((c) => ({ label: fullName(c), hint: stageOf(c.id).name, run: () => (location.hash = "#/contact/" + c.id) }));
  const s = q.trim().toLowerCase();
  return (s ? [...base, ...people].filter((x) => x.label.toLowerCase().includes(s)) : base).slice(0, 9);
}
function openCmdk() {
  cmdIx = 0;
  modal(`<div class="dialog cmdk" role="dialog" aria-modal="true" aria-label="Command palette"><input class="input" id="cmdk-q" role="combobox" aria-expanded="true" aria-controls="cmdk-list" aria-autocomplete="list" placeholder="${esc(t("cmdk.placeholder"))}" autocomplete="off"><ul class="plain" id="cmdk-list" role="listbox"></ul></div>`, (o) => { const q = $("#cmdk-q", o); q.focus(); drawCmdk(); return true; });
}
function drawCmdk() {
  const q = $("#cmdk-q"); if (!q) return; const list = commands(q.value); cmdIx = Math.min(cmdIx, Math.max(0, list.length - 1));
  $("#cmdk-list").innerHTML = list.length ? list.map((c, i) => `<li role="option" id="cmd-${i}" data-ix="${i}" aria-selected="${i === cmdIx}"><span>${esc(c.label)}</span><small class="muted">${esc(c.hint)}</small></li>`).join("") : `<li class="muted">No matches</li>`;
  q.setAttribute("aria-activedescendant", list.length ? "cmd-" + cmdIx : "");
  return list;
}
function runCmd(i) { const c = commands($("#cmdk-q").value)[i]; if (!c) return; closeModal(); c.run(); }

function applyScheme(id) { S.scheme = B.themes.some((x) => x.id === id) ? id : B.defaultTheme; document.documentElement.dataset.scheme = S.scheme; const th = B.themes.find((x) => x.id === S.scheme); document.documentElement.toggleAttribute("data-glass", !!th?.glass); document.documentElement.dataset.style = th?.style ?? ""; document.documentElement.style.removeProperty("--action"); document.documentElement.style.removeProperty("--sky"); }
function applyTheme() { applyScheme(S.scheme); const dark = S.theme ? S.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; document.documentElement.dataset.theme = dark ? "dark" : "light"; }

function csv() { const rows = [["Name", "Email", "Phone", "Stage", "Source", "Tags"], ...S.contacts.map((c) => [fullName(c), email(c), c.phone, stageOf(c.id).name, c.source, c.tags.join("; ")])]; return rows.map((r) => r.map((x) => `"${String(x).replace(/"/g, '""')}"`).join(",")).join("\n"); }
function download(name, text, type) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }

function act(name, arg, el) {
  const A = {
    menu: () => { const s = $(".side"); const open = s.classList.toggle("menu-open"); el?.setAttribute("aria-expanded", open); },
    cmdk: openCmdk, close: closeModal, retry: rerender,
    "add-contact": () => formDialog("Add contact", "contact", `${ui.input("Full name", { name: "name", placeholder: "Jordan Ellis", required: true })}${ui.input("Email", { name: "email", type: "email", placeholder: "youremail@gmail.com" })}${ui.input("Phone", { name: "phone", type: "tel", placeholder: "(727) 555-0142" })}${ui.select("Service", "service", B.services, B.services[0])}${ui.select("Source", "source", B.sources, B.sources[0])}`, "Add contact"),
    "add-task": () => formDialog("Add task", "task", `${ui.input("Task", { name: "title", placeholder: "Call back about availability", required: true })}${ui.select("Contact", "contactId", S.contacts.map((c) => [c.id, fullName(c)]), S.contacts[0]?.id)}${ui.select("Due", "due", [[0, "Today"], [1, "Tomorrow"], [2, "In 2 days"], [7, "Next week"]].map(([v, l]) => [String(v), l]), "0")}`, "Add task"),
    advance: () => { const d = dealOf(arg), i = stageIx(d.stage); if (i < S.stages.length - 1) moveDeal(d.id, S.stages[i + 1].id); else { S.activities.push({ contactId: arg, type: "CALL", text: "Check-in logged", day: 0 }); save(); rerender(); toast("Check-in logged"); } },
    view: () => { F.view = arg; const v = S.views.find((x) => x.id === arg); if (v) Object.assign(F, v.f); else if (BUILTIN_VIEWS.some(([id]) => id === arg)) Object.assign(F, { q: "", stage: "", tag: "", source: "" }); F.view = arg; rerender(); },
    "save-view": () => formDialog("Save this view", "view", ui.input("View name", { name: "name", placeholder: "Referrals this month", required: true }), "Save view"),
    "clear-filters": () => { Object.assign(F, { q: "", stage: "", tag: "", source: "", view: "all" }); rerender(); },
    "bulk-clear": () => { F.sel.clear(); rerender(); },
    "bulk-delete": () => modal(`<div class="dialog" role="alertdialog" aria-modal="true" aria-labelledby="del-t"><h2 id="del-t">Delete ${F.sel.size} contacts?</h2><p class="muted">Their tasks and activity go too. This cannot be undone.</p><div class="actions">${ui.btn("Keep them", { kind: "ghost", act: "close" })}${ui.btn("Delete contacts", { act: "bulk-delete-yes" })}</div></div>`),
    "bulk-delete-yes": () => { const ids = F.sel; S.contacts = S.contacts.filter((c) => !ids.has(c.id)); S.deals = S.deals.filter((d) => !ids.has(d.contactId)); S.tasks = S.tasks.filter((x) => !ids.has(x.contactId)); S.activities = S.activities.filter((x) => !ids.has(x.contactId)); const n = ids.size; F.sel = new Set(); save(); closeModal(); rerender(); toast(`${n} contacts deleted`); },
    "task-mode": () => { taskMode = arg; rerender(); },
    "copy-embed": () => { const txt = $("#embed")?.textContent || ""; (navigator.clipboard?.writeText(txt) ?? Promise.reject()).then(() => toast("Embed code copied"), () => toast("Select the code and copy it")); },
    export: () => { download("contacts.csv", csv(), "text/csv"); toast("CSV downloaded"); },
    "save-settings": () => { save(); download("brand.json", JSON.stringify({ ...B, name: $("[name=brandName]")?.value || B.name, stages: S.stages, defaultTheme: S.scheme }, null, 2), "application/json"); toast("Saved. brand.json downloaded"); },
    "stage-add": () => { S.stages.splice(S.stages.length - 1, 0, { id: uid("s"), name: "New stage", next: "Move forward" }); save(); rerender(); },
    "stage-del": () => { const i = +arg, gone = S.stages[i], to = S.stages[i ? i - 1 : 1]; S.deals.forEach((d) => { if (d.stage === gone.id) d.stage = to.id; }); S.stages.splice(i, 1); save(); rerender(); toast(`${gone.name} removed. Its cards moved to ${to.name}`); },
    reset: () => { localStorage.removeItem(KEY); S = load(); applyTheme(); rerender(); toast("Sample data reset"); },
    "copy-slides": () => { const x = script(arg); copyText([x.hook, ...x.body].map((s, i) => `Slide ${i + 1}: ${s}`).join("\n"), "Slides copied"); },
    "demo-modal": () => modal(`<div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dm-t"><h2 id="dm-t">Modal</h2><p class="muted">One task per modal. Esc or Cancel closes it.</p><div class="actions">${ui.btn("Cancel", { kind: "ghost", act: "close" })}${ui.btn("Done", { act: "close" })}</div></div>`),
    "demo-toast": () => toast("Saved"),
    "idea-go": () => { const v = $("[name=idea]")?.value.trim(); if (!v) { $("[name=idea]")?.focus(); toast("Type an idea first"); return; } const x = { id: uid("s"), title: v.slice(0, 60), hook: "Hook TBC. Copy the prompt and let Claude write it.", body: ["Beat 1 TBC", "Beat 2 TBC", "Beat 3 TBC"], status: "draft", day: 0 }; K().scripts.unshift(x); save(); location.hash = "#/scripts/" + x.id; toast("Draft made. Copy the prompt to write it with Claude"); },
    "brain-edit": () => { const [si, ii] = arg.split(".").map(Number), [l, v] = K().brain[si].items[ii]; formDialog(l, "brain-item", `<input type="hidden" name="at" value="${arg}"><label class="field"><span>${esc(l)}</span><textarea class="input" name="v" rows="3">${esc(v)}</textarea></label>`, "Save"); },
    "brain-save": () => { const f = $("[data-form=brain-note]"); if (f) submit("brain-note", f); },
    "copy-brain": () => copyText(brainText(), "Brain copied"),
    "copy-review": () => copyText(promptFor("insights", "Review these posts. Say what to make again, what needs a new hook and what to stop.\n" + K().posts.map((p) => `- ${p.title}: ${p.views} views, ${p.saves} saves, ${p.follows} follows`).join("\n")), "Review prompt copied"),
    "copy-script": () => { const x = script(arg); copyText(promptFor("scripts", `Write a 30 second Reel script in my voice.\nTitle: ${x.title}\nCurrent hook: ${x.hook}\nBeats: ${x.body.join("; ")}`), "Script prompt copied"); },
    "to-edit": () => { K().edit = { ...K().edit, scriptId: arg, notes: [], approved: false }; save(); location.hash = "#/edit"; },
    "post-add": () => formDialog("Add post", "post", `${ui.input("Title", { name: "title", placeholder: "Client Q&A, part 2", required: true })}${ui.select("Format", "format", ["Reel", "Carousel", "Story", "Post"], "Reel")}${ui.select("Day", "day", dayOpts(), "1")}`, "Add post"),
    "post-move": () => { const k = K().calendar.find((x) => x.id === arg); formDialog("Move " + k.title, "post-move", `<input type="hidden" name="id" value="${k.id}">${ui.select("Day", "day", dayOpts(), String(k.day))}`, "Move post"); },
    "edit-approve": () => { const e = K().edit, x = script(e.scriptId); e.approved = true; K().trials.unshift({ id: uid("tr"), video: x?.title || "Approved edit", hooks: [[x?.hook || "Hook A TBC", "ready"], ["Hook B TBC. Ask the hook-writer agent.", "ready"], ["Hook C TBC. Ask the hook-writer agent.", "ready"]] }); save(); location.hash = "#/trials"; toast("Approved. 3 trial hooks are waiting for your yes"); },
    "script-new": () => { location.hash = "#/studio"; setTimeout(() => $("[name=idea]")?.focus(), 0); },
    folder: () => { footF = arg || ""; rerender(); },
    "footage-sort": () => { const rules = [[/take|intro|outro|retake/i, "Talking head"], [/close|wide|reveal|desk/i, "B-roll"], [/green|reaction/i, "Green screen"]]; let n = 0; K().clips.forEach((c) => { if (c.folder !== "Unsorted") return; const hit = rules.find(([re]) => re.test(c.name)); if (hit) { c.folder = hit[1]; n++; } }); save(); rerender(); toast(n ? `${n} clips sorted by name` : "Nothing left to sort"); },
    "hook-yes": () => { const [id, i] = arg.split("."); K().trials.find((x) => x.id === id).hooks[+i][1] = "approved"; save(); rerender(); toast("Hook approved. Posting is TBC until an account is connected"); },
    "hooks-all": () => { K().trials.forEach((tr) => tr.hooks.forEach((h) => { if (h[1] === "ready") h[1] = "approved"; })); save(); rerender(); toast("All ready hooks approved"); },
  };
  if (name.startsWith("carousel:")) return carousel(name.slice(9));
  A[name]?.();
}
function dayOpts() { return Array.from({ length: 31 }, (_, i) => [String(i - 3), fmtDay(i - 3)]); }
function carousel(id) { const x = script(id), slides = [x.hook, ...x.body, "Save this for later. Follow for more (TBC)"]; modal(`<div class="dialog wide" role="dialog" aria-modal="true" aria-labelledby="car-t"><h2 id="car-t">Carousel draft, ${slides.length} slides</h2><ol class="slides">${slides.map((s, i) => `<li><small class="num muted">${i + 1}/${slides.length}</small>${esc(s)}</li>`).join("")}</ol><div class="actions">${ui.btn("Close", { kind: "ghost", act: "close" })}${ui.btn("Copy slides", { act: "copy-slides", arg: id })}</div></div>`); }

function change(name, arg, el) {
  const C = {
    move: () => moveDeal(arg, el.value),
    task: () => { const x = S.tasks.find((k) => k.id === arg); x.done = el.checked; save(); rerender(); if (x.done) toast("Task done"); },
    filter: () => { F[arg] = el.value; F.sel.clear(); rerender(); },
    sel: () => { el.checked ? F.sel.add(arg) : F.sel.delete(arg); rerender(); },
    "sel-all": () => { filtered().forEach((c) => (el.checked ? F.sel.add(c.id) : F.sel.delete(c.id))); rerender(); },
    "bulk-tag": () => { if (!el.value) return; S.contacts.forEach((c) => { if (F.sel.has(c.id) && !c.tags.includes(el.value)) c.tags.push(el.value); }); save(); toast(`Tagged ${F.sel.size} as ${el.value}`); rerender(); },
    "bulk-stage": () => { if (!el.value) return; S.deals.forEach((d) => { if (F.sel.has(d.contactId)) d.stage = el.value; }); save(); toast(`Moved ${F.sel.size} contacts`); rerender(); },
    "field-on": () => { S.formFields.find((f) => f.key === arg).on = el.checked; save(); rerender(); },
    "field-req": () => { S.formFields.find((f) => f.key === arg).required = el.checked; save(); rerender(); },
    "form-source": () => { formSource = el.value; rerender(); },
    theme: () => { S.theme = el.value || null; applyTheme(); save(); },
    "clip-folder": () => { K().clips.find((c) => c.id === arg).folder = el.value; save(); rerender(); toast("Moved to " + el.value); },
    style: () => { K().edit.styleId = el.value; save(); },
    scheme: () => { applyScheme(el.value); save(); rerender(); toast(`Theme: ${B.themes.find((x) => x.id === el.value).name}`); },
  };
  C[name]?.();
}

function input(name, arg, el) {
  if (name === "q") { F.q = el.value; const pos = el.selectionStart; rerender(); const n = $("#q"); n.focus(); n.setSelectionRange(pos, pos); }
  if (name === "color") document.documentElement.style.setProperty(arg === "action" ? "--action" : "--sky", el.value);
  if (name === "stage-name" || name === "stage-next") { S.stages[+arg][name === "stage-name" ? "name" : "next"] = el.value; save(); }
}

function submit(kind, form) {
  const v = Object.fromEntries(new FormData(form));
  if (kind === "contact") { const c = addContact(v); closeModal(); toast(`${fullName(c)} added to ${S.stages[0].name}`); rerender(); }
  if (kind === "task") { S.tasks.push({ id: uid("t"), title: v.title, contactId: v.contactId, due: +v.due, done: false, ownerId: S.users[0].id }); save(); closeModal(); toast("Task added"); rerender(); }
  if (kind === "view") { const id = uid("v"); S.views.push({ id, name: v.name, f: { q: F.q, stage: F.stage, tag: F.tag, source: F.source } }); F.view = id; save(); closeModal(); toast("View saved"); rerender(); }
  if (kind === "note") { S.notes.unshift({ contactId: form.dataset.arg, text: v.text, day: 0 }); S.activities.push({ contactId: form.dataset.arg, type: "NOTE", text: v.text, day: 0 }); save(); toast("Note saved"); rerender(); }
  if (kind === "idea") return act("idea-go");
  if (kind === "brain-item") { const [si, ii] = v.at.split(".").map(Number); K().brain[si].items[ii][1] = v.v.trim(); save(); closeModal(); rerender(); toast("Brain updated"); }
  if (kind === "brain-note") { if (!v.text?.trim()) { $("[name=text]", form)?.focus(); toast("Type a note first"); return; } K().notes.unshift({ text: v.text.trim(), day: 0 }); save(); rerender(); toast("Saved to brain"); }
  if (kind === "post") { K().calendar.push({ id: uid("k"), title: v.title, format: v.format, day: +v.day }); save(); closeModal(); rerender(); toast("Post added"); }
  if (kind === "post-move") { K().calendar.find((x) => x.id === v.id).day = +v.day; save(); closeModal(); rerender(); toast("Post moved to " + fmtDay(+v.day)); }
  if (kind === "edit-note") { const e = K().edit; e.notes.push({ t: Math.min(e.length, Math.max(0, +v.t || 0)), text: v.text }); e.notes.sort((a, b) => a.t - b.t); save(); rerender(); toast("Note added"); }
  if (kind === "style-learn") { K().styles.push({ id: uid("st"), name: "Learned style " + (K().styles.length + 1), source: v.url, notes: ["Cuts TBC", "Captions TBC", "Music TBC"] }); save(); rerender(); toast("Link saved. Style notes are TBC"); }
  if (kind === "lead") {
    let bad = null;
    $$("[required]", form).forEach((i) => { const ok = i.type === "email" ? /^\S+@\S+\.\S+$/.test(i.value) : i.value.trim(); i.setAttribute("aria-invalid", !ok); if (!ok && !bad) bad = i; });
    if (bad) { bad.focus(); toast("Fill the marked fields"); return; }
    const c = addContact(v, formSource); c.formSource = formSource; save(); toast(`Lead added to ${S.stages[0].name}, source ${formSource}`); rerender();
  }
}

document.addEventListener("click", (e) => { const el = e.target.closest("[data-act]"); if (el) { e.preventDefault(); act(el.dataset.act, el.dataset.arg, el); } const li = e.target.closest("#cmdk-list [data-ix]"); if (li) runCmd(+li.dataset.ix); });
document.addEventListener("change", (e) => { const el = e.target.closest("[data-change]"); if (el) change(el.dataset.change, el.dataset.arg, el); });
document.addEventListener("input", (e) => { const el = e.target; if (el.id === "cmdk-q") { cmdIx = 0; drawCmdk(); return; } if (el.dataset.input) input(el.dataset.input, el.dataset.arg, el); if (el.getAttribute("aria-invalid") === "true" && el.value.trim()) el.removeAttribute("aria-invalid"); });
document.addEventListener("submit", (e) => { const f = e.target.closest("[data-form]"); if (f) { e.preventDefault(); submit(f.dataset.form, f); } });
document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); $("#cmdk-q") ? closeModal() : openCmdk(); return; }
  if (e.key === "Escape" && $(".overlay")) { closeModal(); return; }
  if (e.target.id === "cmdk-q") { const n = commands(e.target.value).length; if (e.key === "ArrowDown") { e.preventDefault(); cmdIx = (cmdIx + 1) % Math.max(1, n); drawCmdk(); } if (e.key === "ArrowUp") { e.preventDefault(); cmdIx = (cmdIx - 1 + n) % Math.max(1, n); drawCmdk(); } if (e.key === "Enter") { e.preventDefault(); runCmd(cmdIx); } }
});
function gearPath(r, n, d) {
  const pts = [];
  for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n - Math.PI / 2, w = Math.PI / n; [[-0.5, r - d], [-0.28, r], [0.28, r], [0.5, r - d]].forEach(([k, rr]) => pts.push(`${(rr * Math.cos(a + k * w)).toFixed(2)} ${(rr * Math.sin(a + k * w)).toFixed(2)}`)); }
  return "M" + pts.join("L") + "Z";
}
function intro(again) {
  const flag = KEY + ":intro";
  if (RM.matches || $(".intro")) return;
  try { if (!again && sessionStorage.getItem(flag)) return; sessionStorage.setItem(flag, "1"); } catch {}
  const TOTAL = 3400, HAND = 2600, R = 124.7;
  const el = document.createElement("div");
  el.className = "intro";
  el.innerHTML = `<div class="intro-bg"></div><div class="intro-stage" aria-hidden="true"><div class="intro-gear"><svg viewBox="-153.5 -153.5 307 307"><g class="intro-rot"><path class="ghost" d="${gearPath(R, 16, 11.25)}"/><path class="draw" d="${gearPath(R, 16, 11.25)}"/><path class="beam" d="${gearPath(R, 16, 11.25)}"/><circle class="hub" r="48"/><path class="tick" d="M0 -48V-81"/><circle class="dot" r="11.5"/></g><circle class="ripple" r="48"/><circle class="drop" r="5" cy="0"/></svg></div></div><p class="intro-word" aria-hidden="true">${[...B.name].map((c) => `<span>${esc(c)}</span>`).join("")}</p><button class="btn btn-sm btn-ghost intro-skip">Skip intro</button>`;
  document.body.append(el);
  document.body.classList.add("intro-on");
  const runs = [], A = (node, kf, o) => { const a = node.animate(kf, { fill: "both", easing: "cubic-bezier(.2,.7,.1,1)", ...o }); runs.push(a); return a; };
  const q = (s) => $(s, el), gear = q(".intro-gear"), draw = q(".draw"), beam = q(".beam"), L = draw.getTotalLength();
  A(q(".intro-rot"), [{ transform: "rotate(-360deg)" }, { transform: "rotate(0deg)" }], { duration: TOTAL, easing: "cubic-bezier(.3,.55,.3,1)" });
  A(q(".drop"), [{ transform: "translateY(-62vh)", opacity: 1 }, { transform: "translateY(0)", opacity: 1, offset: 0.92 }, { transform: "translateY(0) scale(0)", opacity: 0 }], { duration: 600, easing: "cubic-bezier(.55,0,.9,.4)" });
  A(q(".ripple"), [{ transform: "scale(.4)", opacity: 0.9 }, { transform: "scale(3.2)", opacity: 0 }], { duration: 900, delay: 560, easing: "cubic-bezier(.1,.6,.2,1)" });
  A(q(".hub"), [{ transform: "scale(.2)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 500, delay: 560 });
  A(q(".dot"), [{ transform: "scale(0)" }, { transform: "scale(1)" }], { duration: 400, delay: 560 });
  A(q(".tick"), [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 1500 });
  A(draw, [{ strokeDasharray: L, strokeDashoffset: L }, { strokeDasharray: L, strokeDashoffset: 0 }], { duration: 1000, delay: 620, easing: "cubic-bezier(.45,0,.2,1)" });
  A(beam, [{ strokeDasharray: `${L * 0.1} ${L}`, strokeDashoffset: L * 0.1, opacity: 1 }, { strokeDasharray: `${L * 0.1} ${L}`, strokeDashoffset: -L * 0.9, opacity: 1, offset: 0.9 }, { strokeDasharray: `${L * 0.1} ${L}`, strokeDashoffset: -L, opacity: 0 }], { duration: 1000, delay: 620, easing: "cubic-bezier(.45,0,.2,1)" });
  const spans = $$("span", q(".intro-word")), mid = (spans.length - 1) / 2;
  spans.forEach((s, i) => A(s, [{ transform: `translateX(${(mid - i) * 0.9}em)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 800, delay: 1150, easing: "cubic-bezier(.16,1,.3,1)" }));
  let done = false;
  const finish = () => { if (done) return; done = true; clearTimeout(tHand); clearTimeout(tEnd); runs.forEach((a) => a.cancel()); el.remove(); document.body.classList.remove("intro-on"); removeEventListener("keydown", finish); };
  const tHand = setTimeout(() => {
    el.style.pointerEvents = "none";
    $$("path,circle", gear).forEach((n) => (n.style.vectorEffect = "non-scaling-stroke"));
    const from = gear.getBoundingClientRect(), to = $(".brand svg").getBoundingClientRect();
    const dx = to.left + to.width / 2 - (from.left + from.width / 2), dy = to.top + to.height / 2 - (from.top + from.height / 2), k = to.width / from.width;
    const o = { duration: TOTAL - HAND, easing: "cubic-bezier(.65,0,.35,1)" };
    A(gear, [{ transform: "none", opacity: 1 }, { transform: `translate(${dx}px,${dy}px) scale(${k})`, opacity: 1, offset: 0.75 }, { transform: `translate(${dx}px,${dy}px) scale(${k})`, opacity: 0 }], o);
    A(q(".intro-bg"), [{ opacity: 1 }, { opacity: 0 }], o);
    document.body.classList.remove("intro-on");
    [q(".intro-word"), q(".intro-skip")].forEach((n) => A(n, [{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: "ease-out" }));
  }, HAND);
  const tEnd = setTimeout(finish, TOTAL + 40);
  el.addEventListener("click", finish);
  addEventListener("keydown", finish);
}

addEventListener("hashchange", () => { route(); $("#main").focus({ preventScroll: true }); scrollTo(0, 0); });
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme);

applyTheme(); shell(); route(); pointerLeak(); intro();
})();
