"use strict";

// ---------------- Texte ----------------
const L = {
  de: {
    locale: "de-DE",
    hello: ["Guten Morgen", "Hallo", "Guten Abend"],
    today: "Heute", week: "Woche", all: "Alle",
    tasks: "Aufgaben", calendar: "Kalender", settings: "Einstellungen",
    give: "＋ Aufgabe geben",
    from: "von", forWho: "für", me: "Ich", byMe: "von mir", everyone: "Alle",
    due: "Bis", dueToday: "Heute", dueTomorrow: "Morgen", overdue: "Überfällig",
    doneAt: "Erledigt",
    emptyToday: "Heute ist nichts zu tun", emptyWeek: "Diese Woche ist nichts zu tun", emptyAll: "Keine offenen Aufgaben",
    doneSection: "Erledigt",
    newTask: "Neue Aufgabe", editTask: "Aufgabe ändern",
    what: "Was soll erledigt werden?", whatPh: "z. B. Tabletten abholen",
    forWhom: "Für wen?", when: "Wann?", time: "Uhrzeit (optional)", date: "Datum",
    dayAfter: "Übermorgen",
    send: "Senden ➜", save: "Speichern", cancel: "Abbrechen",
    speak: "Zum Sprechen drücken", listening: "Ich höre zu …", processing: "Wird erkannt …", micError: "Mikrofon geht nicht",
    markDone: "✓ Erledigt", markUndone: "Doch nicht erledigt", edit: "Ändern", del: "Löschen", confirmDel: "Wirklich löschen?",
    language: "Sprache", reminders: "Erinnerungen", remindBefore: "Am Tag vorher (18 Uhr)", remindDay: "Am Tag selbst (8 Uhr)",
    fontSize: "Schriftgröße", account: "Konto", loggedIn: "Angemeldet als", staysLoggedIn: "Du bleibst dauerhaft angemeldet.",
    logout: "Abmelden",
    pushTitle: "Benachrichtigungen", pushOn: "Benachrichtigungen sind an ✓", pushOff: "Benachrichtigungen sind aus.",
    pushEnable: "Benachrichtigungen einschalten", pushTest: "Test senden", pushBlocked: "Benachrichtigungen sind im Browser blockiert. Bitte in den Chrome-Einstellungen für diese Seite erlauben.",
    pushHint: "Damit du Erinnerungen bekommst, bitte einmal einschalten:",
    installHint: "Tipp: Im Chrome-Menü ⋮ auf „Zum Startbildschirm hinzufügen“ tippen, dann ist die App wie eine normale App da.",
    install: "Als App installieren",
    editMember: "Person bearbeiten", phone: "Telefonnummer", call: "anrufen", orCall: "Oder direkt anrufen:", nickTitle: "So sehen die anderen diese Person", nickFor: "Für", nickHint: "Leer lassen = normaler Name",
    family: "Familie", addMember: "Person hinzufügen", name: "Name", email: "E-Mail", loginLink: "Login-Link",
    linkCopied: "Link kopiert. Er gilt 24 Stunden und nur einmal.", remove: "Entfernen", logoutDevices: "Auf allen Geräten abmelden?", loggedOut: "Abgemeldet ✓",
    loginTitle: "Familie", loginText: "Gib deine E-Mail-Adresse ein. Du bekommst einen Code.",
    sendCode: "Code schicken", codeText: "Wir haben dir einen Code per E-Mail geschickt.", code: "Code",
    login: "Anmelden", back: "Zurück",
    errUnknown: "Diese E-Mail ist nicht freigeschaltet. Frag Hasan.", errCode: "Der Code stimmt nicht.", errMail: "E-Mail konnte nicht gesendet werden.",
    errGeneric: "Etwas ist schiefgelaufen. Bitte nochmal versuchen.", errLink: "Der Link ist abgelaufen.",
    saved: "Gespeichert ✓", sent: "Gesendet ✓", offline: "Keine Verbindung", testSent: "Test gesendet",
    oclock: "Uhr", allDay: "ganztägig",
    addPhoto: "📷 Foto hinzufügen", photoUploading: "Foto wird hochgeladen …", photo: "Foto",
    helpBtn: "🆘 Ich brauche Hilfe", helpTitle: "Hilfe holen?", helpText: "Alle anderen in der Familie bekommen sofort eine Nachricht.",
    helpYes: "🆘 Ja, Hilfe holen", helpSent: "Alle wurden benachrichtigt ✓", helpNone: "Niemand hat Benachrichtigungen an. Bitte anrufen!",
    weekdays: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
    speechWords: { today: ["heute"], tomorrow: ["morgen"], dayAfter: ["übermorgen"], days: ["montag", "dienstag", "mittwoch", "donnerstag", "freitag", "samstag", "sonntag"] },
  },
  tr: {
    locale: "tr-TR",
    hello: ["Günaydın", "Merhaba", "İyi akşamlar"],
    today: "Bugün", week: "Hafta", all: "Hepsi",
    tasks: "Görevler", calendar: "Takvim", settings: "Ayarlar",
    give: "＋ Görev ver",
    from: "veren:", forWho: "kime:", me: "Ben", byMe: "benden", everyone: "Herkes",
    due: "Son gün", dueToday: "Bugün", dueTomorrow: "Yarın", overdue: "Gecikti",
    doneAt: "Tamamlandı",
    emptyToday: "Bugün yapılacak bir şey yok", emptyWeek: "Bu hafta yapılacak bir şey yok", emptyAll: "Açık görev yok",
    doneSection: "Tamamlananlar",
    newTask: "Yeni görev", editTask: "Görevi değiştir",
    what: "Ne yapılacak?", whatPh: "örn. İlaçları al",
    forWhom: "Kimin için?", when: "Ne zaman?", time: "Saat (isteğe bağlı)", date: "Tarih",
    dayAfter: "Öbür gün",
    send: "Gönder ➜", save: "Kaydet", cancel: "Vazgeç",
    speak: "Konuşmak için bas", listening: "Dinliyorum …", processing: "Anlaşılıyor …", micError: "Mikrofon çalışmıyor",
    markDone: "✓ Tamamlandı", markUndone: "Tamamlanmadı", edit: "Değiştir", del: "Sil", confirmDel: "Gerçekten silinsin mi?",
    language: "Dil", reminders: "Hatırlatmalar", remindBefore: "Bir gün önce (18:00)", remindDay: "O gün (08:00)",
    fontSize: "Yazı boyutu", account: "Hesap", loggedIn: "Giriş yapan:", staysLoggedIn: "Hep giriş yapmış kalırsın.",
    logout: "Çıkış yap",
    pushTitle: "Bildirimler", pushOn: "Bildirimler açık ✓", pushOff: "Bildirimler kapalı.",
    pushEnable: "Bildirimleri aç", pushTest: "Test gönder", pushBlocked: "Bildirimler tarayıcıda engellenmiş. Lütfen Chrome ayarlarından bu site için izin ver.",
    pushHint: "Hatırlatma almak için lütfen bir kere aç:",
    installHint: "İpucu: Chrome menüsünde ⋮ „Ana ekrana ekle“ye dokun, uygulama normal bir uygulama gibi açılır.",
    install: "Uygulama olarak yükle",
    editMember: "Kişiyi düzenle", phone: "Telefon numarası", call: "ara", orCall: "Veya hemen ara:", nickTitle: "Diğerleri bu kişiyi böyle görür", nickFor: "İçin:", nickHint: "Boş bırak = normal isim",
    family: "Aile", addMember: "Kişi ekle", name: "İsim", email: "E-posta", loginLink: "Giriş linki",
    linkCopied: "Link kopyalandı. 24 saat ve sadece bir kez geçerli.", remove: "Kaldır", logoutDevices: "Tüm cihazlardan çıkış yapılsın mı?", loggedOut: "Çıkış yapıldı ✓",
    loginTitle: "Familie", loginText: "E-posta adresini yaz. Sana bir kod göndereceğiz.",
    sendCode: "Kod gönder", codeText: "E-posta ile bir kod gönderdik.", code: "Kod",
    login: "Giriş yap", back: "Geri",
    errUnknown: "Bu e-posta kayıtlı değil. Hasan'a sor.", errCode: "Kod yanlış.", errMail: "E-posta gönderilemedi.",
    errGeneric: "Bir hata oldu. Lütfen tekrar dene.", errLink: "Linkin süresi dolmuş.",
    saved: "Kaydedildi ✓", sent: "Gönderildi ✓", offline: "Bağlantı yok", testSent: "Test gönderildi",
    oclock: "", allDay: "tüm gün",
    addPhoto: "📷 Fotoğraf ekle", photoUploading: "Fotoğraf yükleniyor …", photo: "Fotoğraf",
    helpBtn: "🆘 Yardıma ihtiyacım var", helpTitle: "Yardım çağrılsın mı?", helpText: "Ailedeki herkese hemen bildirim gider.",
    helpYes: "🆘 Evet, yardım çağır", helpSent: "Herkese haber verildi ✓", helpNone: "Kimsenin bildirimi açık değil. Lütfen telefon et!",
    weekdays: ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"],
    speechWords: { today: ["bugün"], tomorrow: ["yarın"], dayAfter: ["öbür gün", "ertesi gün"], days: ["pazartesi", "salı", "çarşamba", "perşembe", "cuma", "cumartesi", "pazar"] },
  },
};

// ---------------- Zustand ----------------
const S = {
  me: null, users: [], tasks: [], today: null, vapidKey: null,
  view: "tasks", tab: "today", calMonth: null, selDay: null,
  lang: localStorage.getItem("lang") || (navigator.language || "de").startsWith("tr") ? "tr" : "de",
  online: true,
};
S.lang = localStorage.getItem("lang") || ((navigator.language || "de").startsWith("tr") ? "tr" : "de");
const t = () => L[S.lang];
const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

async function api(path, opts = {}) {
  const res = await fetch(path, {
    method: opts.method || "GET",
    headers: opts.body && !(opts.body instanceof Blob) ? { "Content-Type": "application/json" } : {},
    body: opts.body ? (opts.body instanceof Blob ? opts.body : JSON.stringify(opts.body)) : undefined,
    credentials: "same-origin",
  });
  let data = {};
  try { data = await res.json(); } catch {}
  if (!res.ok) { const e = new Error(data.error || "http"); e.status = res.status; e.data = data; throw e; }
  return data;
}

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => el.classList.add("hidden"), 2600);
}

// ---------------- Datum ----------------
function addDays(dateStr, n) {
  const d = new Date(dateStr + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
function fmtDate(dateStr, opts = { weekday: "long", day: "numeric", month: "long" }) {
  return new Date(dateStr + "T12:00:00Z").toLocaleDateString(t().locale, { ...opts, timeZone: "UTC" });
}
function weekdayIndex(dateStr) { return (new Date(dateStr + "T12:00:00Z").getUTCDay() + 6) % 7; } // Mo=0
function dueLabel(task) {
  const time = task.due_time ? ` ${task.due_time}${t().oclock ? " " + t().oclock : ""}` : "";
  if (task.due_date < S.today && !task.done_at) return `⚠️ ${t().overdue} · ${fmtDate(task.due_date, { day: "numeric", month: "short" })}${time}`;
  if (task.due_date === S.today) return `⏰ ${t().dueToday}${time}`;
  if (task.due_date === addDays(S.today, 1)) return `${t().dueTomorrow}${time}`;
  return `${fmtDate(task.due_date, { weekday: "short", day: "numeric", month: "short" })}${time}`;
}
const userName = (id) => (id === S.me?.id ? t().me : S.users.find((u) => u.id === id)?.name || "?");

// ---------------- Laden ----------------
async function loadAll() {
  const [me, tasks] = await Promise.all([api("/api/me"), api("/api/tasks")]);
  S.me = me.me; S.users = me.users; S.vapidKey = me.vapidPublicKey; S.today = tasks.today; S.tasks = tasks.tasks;
  if (S.me.lang !== S.lang) { S.lang = S.me.lang; localStorage.setItem("lang", S.lang); }
  document.documentElement.style.setProperty("--fs", [0.9, 1, 1.18][S.me.font_size] ?? 1);
  document.documentElement.lang = S.lang;
  if (!S.calMonth) S.calMonth = S.today.slice(0, 7);
  if (!S.selDay) S.selDay = S.today;
}
async function refresh() {
  try {
    const tasks = await api("/api/tasks");
    S.tasks = tasks.tasks; S.today = tasks.today;
    render();
  } catch (e) { if (e.status === 401) location.reload(); }
}

// ---------------- Live-Verbindung ----------------
let ws, wsRetry = 1000, pingTimer;
function connectLive() {
  try { ws?.close(); } catch {}
  ws = new WebSocket(`${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/api/live`);
  ws.onopen = () => { wsRetry = 1000; setOnline(true); refresh(); clearInterval(pingTimer); pingTimer = setInterval(() => ws.readyState === 1 && ws.send("ping"), 25000); };
  ws.onmessage = (ev) => { if (ev.data === "changed") { refresh(); loadUsersQuiet(); } };
  ws.onclose = () => { clearInterval(pingTimer); setOnline(false); setTimeout(connectLive, wsRetry); wsRetry = Math.min(wsRetry * 2, 30000); };
}
async function loadUsersQuiet() { try { const me = await api("/api/me"); S.users = me.users; } catch {} }
function setOnline(v) { S.online = v; }
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") { if (!ws || ws.readyState > 1) connectLive(); else refresh(); }
});

// ---------------- Rendering ----------------
const VIEWS = ["tasks", "cal", "settings"];
let lastView = null, lastIdx = 0;
function render() {
  if (!S.me) return;
  const app = $("#app");
  const idx = VIEWS.indexOf(S.view);
  const changed = lastView !== S.view;
  const dir = lastView === null ? "start" : idx > lastIdx ? "right" : "left";
  let html = `<div class="page ${changed ? "anim anim-" + dir : ""}">`;
  if (S.view === "tasks") html += renderTasks();
  if (S.view === "cal") html += renderCalendar();
  if (S.view === "settings") html += renderSettings();
  html += `</div>`;
  if (S.view !== "settings") html += `<button class="fab" data-act="new">${t().give}</button>`;
  html += `<div class="fade-bottom"></div><nav class="nav ${lastView === null ? "nav-in" : ""}"><span class="nav-pill" style="transform:translateX(${(changed ? lastIdx : idx) * 100}%)"></span>
    <button class="ni ${S.view === "tasks" ? "on" : ""}" data-view="tasks"><span class="ic">✅</span>${t().tasks}</button>
    <button class="ni ${S.view === "cal" ? "on" : ""}" data-view="cal"><span class="ic">📅</span>${t().calendar}</button>
    <button class="ni ${S.view === "settings" ? "on" : ""}" data-view="settings"><span class="ic">⚙️</span>${t().settings}</button>
  </nav>`;
  app.innerHTML = html;
  if (changed) {
    const pill = $(".nav-pill");
    requestAnimationFrame(() => requestAnimationFrame(() => { if (pill) pill.style.transform = `translateX(${idx * 100}%)`; }));
  }
  lastView = S.view; lastIdx = idx;
  hideSplash();
}
let splashStart = Date.now();
function hideSplash() {
  const sp = $("#splash");
  if (!sp || sp.classList.contains("out")) return;
  setTimeout(() => { sp.classList.add("out"); setTimeout(() => sp.remove(), 600); }, Math.max(0, 900 - (Date.now() - splashStart)));
}

function taskCard(task, showAssignee) {
  const late = !task.done_at && task.due_date < S.today;
  const urgent = !task.done_at && task.due_date === S.today;
  const parts = [`<b>${esc(dueLabel(task))}</b>`];
  if (task.photo_id) parts.push("📷");
  if (showAssignee || task.assignee_id !== S.me.id) parts.push(`${t().forWho} <span class="who-tag">${esc(userName(task.assignee_id))}</span>`);
  if (task.created_by !== task.assignee_id) parts.push(task.created_by === S.me.id ? t().byMe : `${t().from} ${esc(userName(task.created_by))}`);
  return `<div class="task ${task.done_at ? "done" : ""} ${late ? "late" : urgent ? "urgent" : ""}">
    <button class="check" data-toggle="${task.id}" aria-label="done">${task.done_at ? "✓" : ""}</button>
    <button class="body" data-open="${task.id}"><div class="t">${esc(task.title)}</div><div class="m">${parts.join(" · ")}</div></button>
  </div>`;
}

function renderTasks() {
  const hour = new Date().getHours();
  const greet = t().hello[hour < 11 ? 0 : hour < 18 ? 1 : 2];
  let html = `<div class="hello">${greet} ${esc(S.me.name)} 👋</div><div class="date">${fmtDate(S.today)}</div>`;
  html += pushHintHtml();
  html += `<button class="help-btn" data-act="help">${t().helpBtn}</button>`;
  html += `<div class="tabs">
    <button class="tab ${S.tab === "today" ? "on" : ""}" data-tab="today">${t().today}</button>
    <button class="tab ${S.tab === "week" ? "on" : ""}" data-tab="week">${t().week}</button>
    <button class="tab ${S.tab === "all" ? "on" : ""}" data-tab="all">${t().all}</button>
  </div>`;

  const mine = S.tasks.filter((x) => x.assignee_id === S.me.id);
  let open, done, empty;
  if (S.tab === "today") {
    open = mine.filter((x) => !x.done_at && x.due_date <= S.today);
    done = mine.filter((x) => x.done_at && x.due_date === S.today);
    empty = t().emptyToday;
  } else if (S.tab === "week") {
    const end = addDays(S.today, 7);
    open = mine.filter((x) => !x.done_at && x.due_date <= end);
    done = mine.filter((x) => x.done_at && x.due_date >= S.today && x.due_date <= end);
    empty = t().emptyWeek;
  } else {
    open = S.tasks.filter((x) => !x.done_at);
    done = S.tasks.filter((x) => x.done_at && x.done_at > Date.now() - 3 * 864e5);
    empty = t().emptyAll;
  }
  const showAll = S.tab === "all";
  html += `<div class="list">`;
  if (!open.length) html += `<div class="empty"><span class="big">🌿</span>${empty}</div>`;
  html += open.map((x) => taskCard(x, showAll)).join("");
  if (done.length) html += `<div class="section-title">${t().doneSection}</div>` + done.map((x) => taskCard(x, showAll)).join("");
  html += `</div>`;
  return html;
}

function renderCalendar() {
  const [y, m] = S.calMonth.split("-").map(Number);
  const first = `${S.calMonth}-01`;
  const startOffset = weekdayIndex(first);
  const start = addDays(first, -startOffset);
  const monthName = new Date(Date.UTC(y, m - 1, 15)).toLocaleDateString(t().locale, { month: "long", year: "numeric", timeZone: "UTC" });
  const daysWith = new Set(S.tasks.map((x) => x.due_date));
  let html = `<div class="mh"><button class="arr" data-month="-1">‹</button><div class="mn">${esc(monthName)}</div><button class="arr" data-month="1">›</button></div>`;
  html += `<div class="grid">` + t().weekdays.map((w) => `<div class="wd">${w}</div>`).join("");
  for (let i = 0; i < 42; i++) {
    const d = addDays(start, i);
    if (i >= 35 && d.slice(0, 7) !== S.calMonth) break;
    const cls = [d.slice(0, 7) !== S.calMonth ? "mute" : "", d === S.today ? "today" : "", d === S.selDay ? "sel" : ""].join(" ");
    html += `<button class="d ${cls}" data-day="${d}">${+d.slice(8)}${daysWith.has(d) ? '<span class="dot"></span>' : ""}</button>`;
  }
  html += `</div>`;
  const dayTasks = S.tasks.filter((x) => x.due_date === S.selDay);
  html += `<div class="dayh">${S.selDay === S.today ? t().today + ", " : ""}${fmtDate(S.selDay)}</div><div class="list">`;
  if (!dayTasks.length) html += `<div class="empty" style="padding:16px">—</div>`;
  html += dayTasks.map((x) => taskCard(x, true)).join("") + `</div>`;
  return html;
}

function pushState() {
  if (!("Notification" in window) || !("serviceWorker" in navigator) || !("PushManager" in window)) return "unsupported";
  if (Notification.permission === "denied") return "blocked";
  if (Notification.permission === "granted" && localStorage.getItem("pushOk") === "1") return "on";
  return "off";
}
function pushHintHtml() {
  const st = pushState();
  if (st !== "off") return "";
  return `<div class="hint">🔔 ${t().pushHint}<button class="btn" data-act="push">${t().pushEnable}</button></div>`;
}

function renderSettings() {
  const me = S.me;
  const st = pushState();
  let html = `<h2>${t().settings}</h2>`;
  html += `<div class="sec"><h3>Sprache / Dil</h3><div class="lang">
    <button class="lb ${S.lang === "de" ? "on" : ""}" data-lang="de"><span class="flag">🇩🇪</span>Deutsch</button>
    <button class="lb ${S.lang === "tr" ? "on" : ""}" data-lang="tr"><span class="flag">🇹🇷</span>Türkçe</button></div></div>`;
  html += `<div class="sec"><h3>${t().pushTitle}</h3>`;
  if (st === "on") html += `<div class="acc" style="margin-bottom:10px">${t().pushOn}</div><button class="btn secondary" data-act="pushtest">${t().pushTest}</button>`;
  else if (st === "blocked") html += `<div class="acc">${t().pushBlocked}</div>`;
  else if (st === "unsupported") html += `<div class="acc">${t().installHint}</div>`;
  else html += `<div class="acc" style="margin-bottom:10px">${t().pushOff}</div><button class="btn" data-act="push">${t().pushEnable}</button>`;
  html += `</div>`;
  html += `<div class="sec"><h3>${t().reminders}</h3>
    <button class="sw" data-pref="remind_before">${t().remindBefore}<span class="tg ${me.remind_before ? "on" : ""}"></span></button>
    <button class="sw" data-pref="remind_day">${t().remindDay}<span class="tg ${me.remind_day ? "on" : ""}"></span></button></div>`;
  html += `<div class="sec"><h3>${t().fontSize}</h3><div class="sz">
    ${[0, 1, 2].map((i) => `<button class="${me.font_size === i ? "on" : ""}" data-font="${i}" style="font-size:${[18, 24, 30][i]}px">A</button>`).join("")}</div></div>`;
  if (!window.matchMedia("(display-mode: standalone)").matches) {
    html += `<div class="sec"><h3>App</h3>${deferredInstall ? `<button class="btn" data-act="install">${t().install}</button>` : `<div class="acc">${t().installHint}</div>`}</div>`;
  }
  if (me.is_admin) {
    html += `<div class="sec"><h3>${t().family}</h3>`;
    html += S.users.map((u) => `<div class="member"><div><div class="nm">${esc(u.realName || u.name)}</div><div class="em">${esc(u.email || "")} · ${u.lang === "tr" ? "🇹🇷" : "🇩🇪"}</div></div>
      <div style="display:flex;gap:6px"><button class="small-btn" data-editu="${u.id}">✏️</button>${u.id !== me.id ? `<button class="small-btn" data-link="${u.id}">🔗 ${t().loginLink}</button><button class="small-btn" data-out="${u.id}">🚪</button><button class="small-btn" data-rm="${u.id}">✕</button>` : ""}</div></div>`).join("");
    html += `<button class="btn secondary" style="margin-top:12px" data-act="addmember">${t().addMember}</button></div>`;
  }
  html += `<div class="sec"><h3>${t().account}</h3><div class="acc">${t().loggedIn} ${esc(me.email)}<br>${t().staysLoggedIn}</div>
    <button class="btn danger" style="margin-top:12px" data-act="logout">${t().logout}</button></div>`;
  return html;
}

// ---------------- Bottom Sheet ----------------
function openSheet(html) {
  $("#sheet").innerHTML = `<div class="grab"></div>` + html;
  $("#sheet").classList.remove("hidden");
  $("#sheet-bg").classList.remove("hidden");
  document.body.classList.add("sheet-open");
}
function closeSheet() {
  stopSpeech();
  $("#sheet").classList.add("hidden");
  $("#sheet-bg").classList.add("hidden");
  document.body.classList.remove("sheet-open");
  $("#sheet").innerHTML = "";
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  resetViewport();
}
$("#sheet-bg").addEventListener("click", closeSheet);

function openDetail(id) {
  const task = S.tasks.find((x) => x.id === id);
  if (!task) return;
  const canEdit = task.created_by === S.me.id || S.me.is_admin;
  const time = task.due_time ? `${task.due_time}${t().oclock ? " " + t().oclock : ""}` : t().allDay;
  openSheet(`<div class="detail-title">${esc(task.title)}</div>
    <div class="detail-meta">📅 ${fmtDate(task.due_date)} · ${time}<br>👤 ${t().forWho} ${esc(userName(task.assignee_id))} · ${task.created_by === S.me.id ? t().byMe : `${t().from} ${esc(userName(task.created_by))}`}
    ${task.done_at ? `<br>✅ ${t().doneAt} ${new Date(task.done_at).toLocaleString(t().locale, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}` : ""}</div>
    ${task.photo_id ? `<a href="/api/photos/${task.photo_id}" target="_blank"><img class="photo" src="/api/photos/${task.photo_id}" alt=""></a>` : ""}
    <button class="btn ${task.done_at ? "secondary" : ""}" data-toggle="${task.id}">${task.done_at ? t().markUndone : t().markDone}</button>
    ${canEdit ? `<div class="row2" style="margin-top:8px"><button class="btn secondary" data-edit="${task.id}">✏️ ${t().edit}</button><button class="btn danger" data-del="${task.id}">🗑 ${t().del}</button></div>` : ""}`);
}

// Formular: neue Aufgabe oder ändern
let form = null;
function openForm(task) {
  form = task
    ? { id: task.id, title: task.title, date: task.due_date, time: task.due_time || "", assignees: [task.assignee_id] }
    : { id: null, title: "", date: S.calDate || S.today, time: "", assignees: [S.me.id], photo_id: null, photoUrl: null, uploading: false };
  S.calDate = null;
  renderForm();
}
function renderForm() {
  const f = form;
  const dates = [[S.today, t().dueToday], [addDays(S.today, 1), t().dueTomorrow], [addDays(S.today, 2), t().dayAfter]];
  const isQuick = dates.some(([d]) => d === f.date);
  const people = S.users.map((u) => `<button class="chip ${f.assignees.includes(u.id) ? "on" : ""}" data-who="${u.id}">${esc(u.id === S.me.id ? t().me : u.name)}</button>`).join("");
  const allOn = S.users.length > 1 && f.assignees.length === S.users.length;
  openSheet(`<h2>${f.id ? t().editTask : t().newTask}</h2>
    <div class="fl">${t().what}</div>
    <textarea class="inp" id="f-title" rows="2" placeholder="${esc(t().whatPh)}">${esc(f.title)}</textarea>
    <div class="mic-wrap"><button class="mic" id="mic" aria-label="mic"><svg viewBox="0 0 24 24" fill="#fff"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z"/></svg></button><div class="mict" id="mict">${t().speak}</div></div>
    ${f.id ? "" : `<div class="fl">${t().forWhom}</div><div class="chips">${people}${S.users.length > 1 ? `<button class="chip ${allOn ? "on" : ""}" data-who="all">${t().everyone}</button>` : ""}</div>`}
    ${f.id ? "" : f.photoUrl ? `<div class="photo-wrap"><img class="photo" src="${f.photoUrl}" alt=""><button class="photo-x" data-act="rmphoto">✕</button>${f.uploading ? `<div class="mict">${t().photoUploading}</div>` : ""}</div>`
      : `<label class="btn secondary" style="margin:0 0 18px">${t().addPhoto}<input type="file" id="f-photo" accept="image/*" hidden></label>`}
    <div class="fl">${t().when}</div>
    <div class="chips">${dates.map(([d, l]) => `<button class="chip ${f.date === d ? "on" : ""}" data-date="${d}">${l}</button>`).join("")}
      <label class="chip ${isQuick ? "" : "on"}">📅 <input type="date" id="f-date" value="${f.date}"></label></div>
    <div class="fl">${t().time}</div>
    <div class="chips"><label class="chip ${f.time ? "on" : ""}">⏰ <input type="time" id="f-time" value="${f.time}"></label>
      ${f.time ? `<button class="chip" data-notime="1">✕</button>` : ""}</div>
    <button class="btn" id="f-send">${f.id ? t().save : t().send}</button>
    <button class="btn secondary" data-act="close">${t().cancel}</button>`);
  $("#f-title").addEventListener("input", (e) => (form.title = e.target.value));
  $("#f-date").addEventListener("change", (e) => { if (e.target.value) { form.date = e.target.value; renderForm(); } });
  $("#f-time").addEventListener("change", (e) => { form.time = e.target.value; renderForm(); });
  $("#mic").addEventListener("click", toggleSpeech);
  $("#f-photo")?.addEventListener("change", (e) => e.target.files[0] && addPhoto(e.target.files[0]));
}

// Foto verkleinern (max. 1600 px, JPEG) und hochladen
async function addPhoto(file) {
  form.title = $("#f-title").value;
  try {
    const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.8));
    form.photoUrl = URL.createObjectURL(blob); form.uploading = true; renderForm();
    const res = await fetch("/api/photos", { method: "POST", headers: { "Content-Type": "image/jpeg" }, body: blob });
    if (!res.ok) throw new Error("upload");
    form.photo_id = (await res.json()).id;
  } catch (e) { console.error(e); form.photoUrl = null; form.photo_id = null; toast(t().errGeneric); }
  form.uploading = false; renderForm();
}

async function submitForm() {
  const f = form;
  f.title = $("#f-title").value.trim();
  if (!f.title) { $("#f-title").focus(); return; }
  if (!f.assignees.length) { toast(t().forWhom); return; }
  if (f.uploading) { toast(t().photoUploading); return; }
  const btn = $("#f-send"); btn.disabled = true;
  try {
    if (f.id) await api(`/api/tasks/${f.id}`, { method: "PATCH", body: { title: f.title, due_date: f.date, due_time: f.time || null } });
    else await api("/api/tasks", { method: "POST", body: { title: f.title, due_date: f.date, due_time: f.time || null, assignees: f.assignees, photo_id: f.photo_id } });
    closeSheet();
    toast(f.id ? t().saved : t().sent);
    refresh();
  } catch { btn.disabled = false; toast(t().errGeneric); }
}

// ---------------- Spracheingabe ----------------
let recog = null, recorder = null, chunks = [];
function stopSpeech() {
  try { recog?.stop(); } catch {}
  try { recorder?.state === "recording" && recorder.stop(); } catch {}
}
function setMic(state) {
  const mic = $("#mic"), lbl = $("#mict");
  if (!mic) return;
  mic.classList.toggle("rec", state === "rec");
  lbl.textContent = state === "rec" ? t().listening : state === "proc" ? t().processing : state === "err" ? t().micError : t().speak;
}
function applySpeech(text) {
  if (!text) return;
  form.title = text.charAt(0).toUpperCase() + text.slice(1);
  // Datum und Personen aus dem Gesagten erkennen
  const low = text.toLowerCase();
  const W = t().speechWords;
  if (W.dayAfter.some((w) => low.includes(w))) form.date = addDays(S.today, 2);
  else if (W.tomorrow.some((w) => low.includes(w))) form.date = addDays(S.today, 1);
  else if (W.today.some((w) => low.includes(w))) form.date = S.today;
  else {
    const idx = W.days.findIndex((d) => new RegExp(`(^|\\s)${d}`).test(low));
    if (idx >= 0) { let diff = (idx - weekdayIndex(S.today) + 7) % 7; if (diff === 0) diff = 7; form.date = addDays(S.today, diff); }
  }
  const tm = low.match(/(\d{1,2})[:.](\d{2})/) || low.match(/(\d{1,2})\s*(uhr|'?da|'?de|'?te|'?ta)\b/);
  if (tm) { const h = +tm[1], mi = tm[2] && /^\d+$/.test(tm[2]) ? tm[2] : "00"; if (h < 24) form.time = `${String(h).padStart(2, "0")}:${mi}`; }
  const named = S.users.filter((u) => u.id !== S.me.id && new RegExp(`(^|\\s)${u.name.toLowerCase()}`).test(low));
  if (named.length && !form.id) form.assignees = named.map((u) => u.id);
  renderForm();
}
function toggleSpeech() {
  if ($("#mic").classList.contains("rec")) { stopSpeech(); return; }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SR) {
    recog = new SR();
    recog.lang = S.lang === "tr" ? "tr-TR" : "de-DE";
    recog.interimResults = true;
    recog.continuous = false;
    let finalText = "";
    recog.onstart = () => setMic("rec");
    recog.onresult = (e) => {
      let txt = "";
      for (const r of e.results) txt += r[0].transcript;
      finalText = txt;
      const ta = $("#f-title"); if (ta) ta.value = txt;
    };
    recog.onerror = (e) => { recog = null; if (e.error === "not-allowed" || e.error === "service-not-allowed") setMic("err"); else if (e.error !== "no-speech" && e.error !== "aborted") recordWhisper(); else setMic(""); };
    recog.onend = () => { if (recog) { recog = null; setMic(""); applySpeech(finalText.trim()); } };
    try { recog.start(); } catch { recordWhisper(); }
  } else recordWhisper();
}
async function recordWhisper() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    chunks = [];
    recorder = new MediaRecorder(stream);
    recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    recorder.onstop = async () => {
      stream.getTracks().forEach((tr) => tr.stop());
      setMic("proc");
      try {
        const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
        const res = await api(`/api/transcribe?lang=${S.lang}`, { method: "POST", body: blob });
        setMic(""); applySpeech(res.text);
      } catch { setMic("err"); }
    };
    recorder.start();
    setMic("rec");
    setTimeout(() => recorder?.state === "recording" && recorder.stop(), 20000);
  } catch { setMic("err"); }
}

// ---------------- Push ----------------
function urlB64ToUint8(b64) {
  const pad = "=".repeat((4 - (b64.length % 4)) % 4);
  const raw = atob((b64 + pad).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}
async function enablePush() {
  try {
    const perm = await Notification.requestPermission();
    if (perm !== "granted") { render(); return; }
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlB64ToUint8(S.vapidKey) });
    await api("/api/push/subscribe", { method: "POST", body: sub.toJSON() });
    localStorage.setItem("pushOk", "1");
    render();
    toast(t().pushOn);
  } catch (e) { console.error(e); toast(t().errGeneric); }
}
// Abo bei jedem Start erneut melden (falls Browser es erneuert hat)
async function resyncPush() {
  if (pushState() !== "on") return;
  try {
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlB64ToUint8(S.vapidKey) });
    await api("/api/push/subscribe", { method: "POST", body: sub.toJSON() });
  } catch (e) { console.warn("push resync", e); }
}

let deferredInstall = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredInstall = e; if (S.view === "settings") render(); });

// ---------------- Klicks ----------------
document.addEventListener("click", async (e) => {
  const el = e.target.closest("button, [data-act]");
  if (!el) return;
  const d = el.dataset;

  if (d.view) { S.view = d.view; render(); $("#app").scrollTop = 0; return; }
  if (d.tab) { S.tab = d.tab; render(); return; }
  if (d.open) { openDetail(+d.open); return; }
  if (d.month) {
    const [y, m] = S.calMonth.split("-").map(Number);
    const nd = new Date(Date.UTC(y, m - 1 + +d.month, 1));
    S.calMonth = nd.toISOString().slice(0, 7);
    render(); return;
  }
  if (d.day) { S.selDay = d.day; if (d.day.slice(0, 7) !== S.calMonth) S.calMonth = d.day.slice(0, 7); render(); return; }
  if (d.toggle) {
    const task = S.tasks.find((x) => x.id === +d.toggle);
    if (!task) return;
    const done = !task.done_at;
    task.done_at = done ? Date.now() : null;
    if (navigator.vibrate) navigator.vibrate(done ? 40 : 10);
    closeSheet(); render();
    try { await api(`/api/tasks/${task.id}`, { method: "PATCH", body: { done } }); } catch { toast(t().errGeneric); refresh(); }
    return;
  }
  if (d.edit) { const task = S.tasks.find((x) => x.id === +d.edit); closeSheet(); openForm(task); return; }
  if (d.del) {
    if (!confirm(t().confirmDel)) return;
    closeSheet();
    try { await api(`/api/tasks/${d.del}`, { method: "DELETE" }); refresh(); } catch { toast(t().errGeneric); }
    return;
  }
  if (d.who) {
    if (d.who === "all") form.assignees = form.assignees.length === S.users.length ? [S.me.id] : S.users.map((u) => u.id);
    else { const id = +d.who; form.assignees = form.assignees.includes(id) ? form.assignees.filter((x) => x !== id) : [...form.assignees, id]; }
    form.title = $("#f-title").value; renderForm(); return;
  }
  if (d.date) { form.date = d.date; form.title = $("#f-title").value; renderForm(); return; }
  if (d.notime) { form.time = ""; form.title = $("#f-title").value; renderForm(); return; }
  if (el.id === "f-send") { submitForm(); return; }
  if (d.lang) {
    S.lang = d.lang; S.me.lang = d.lang; localStorage.setItem("lang", d.lang); document.documentElement.lang = d.lang; render();
    api("/api/me", { method: "PATCH", body: { lang: d.lang } }).catch(() => toast(t().errGeneric)); return;
  }
  if (d.pref) {
    S.me[d.pref] = !S.me[d.pref]; render();
    api("/api/me", { method: "PATCH", body: { [d.pref]: S.me[d.pref] } }).catch(() => toast(t().errGeneric)); return;
  }
  if (d.font !== undefined) {
    S.me.font_size = +d.font; document.documentElement.style.setProperty("--fs", [0.9, 1, 1.18][+d.font]); render();
    api("/api/me", { method: "PATCH", body: { font_size: +d.font } }).catch(() => toast(t().errGeneric)); return;
  }
  if (d.link) {
    try {
      const { url } = await api(`/api/users/${d.link}/link`, { method: "POST" });
      const u = S.users.find((x) => x.id === +d.link);
      if (navigator.share) { try { await navigator.share({ title: "Familie", text: `Familie – ${u?.name}`, url }); return; } catch {} }
      await navigator.clipboard.writeText(url); toast(t().linkCopied);
    } catch { toast(t().errGeneric); }
    return;
  }
  if (d.editu) { openEditMember(+d.editu); return; }
  if (d.out) {
    const u = S.users.find((x) => x.id === +d.out);
    if (!confirm(`${u?.name}: ${t().logoutDevices}`)) return;
    try { await api(`/api/users/${d.out}/logout`, { method: "POST" }); toast(t().loggedOut); } catch { toast(t().errGeneric); }
    return;
  }
  if (d.rm) {
    const u = S.users.find((x) => x.id === +d.rm);
    if (!confirm(`${u?.name}: ${t().remove}?`)) return;
    try { await api(`/api/users/${d.rm}`, { method: "DELETE" }); await loadAll(); render(); } catch { toast(t().errGeneric); }
    return;
  }

  switch (d.act) {
    case "new": openForm(null); break;
    case "rmphoto": form.title = $("#f-title").value; form.photo_id = null; form.photoUrl = null; renderForm(); break;
    case "help":
      openSheet(`<div class="detail-title">${t().helpTitle}</div><div class="detail-meta">${t().helpText}</div>
        <button class="btn help-yes" data-act="helpgo">${t().helpYes}</button>
        ${S.users.some((u) => u.id !== S.me.id && u.phone) ? `<div class="fl" style="margin-top:18px">${t().orCall}</div>` + S.users.filter((u) => u.id !== S.me.id && u.phone).map((u) =>
          `<a class="btn call-btn" href="tel:${esc(u.phone.replace(/\s/g, ""))}">📞 ${esc(u.name)} ${t().call}<span class="num">${esc(u.phone)}</span></a>`).join("") : ""}
        <button class="btn secondary" data-act="close">${t().cancel}</button>`);
      break;
    case "helpgo":
      closeSheet();
      try { const r = await api("/api/help", { method: "POST" }); if (navigator.vibrate) navigator.vibrate(80); toast(r.sent || r.throttled ? t().helpSent : t().helpNone); }
      catch { toast(t().errGeneric); }
      break;
    case "close": closeSheet(); break;
    case "push": enablePush(); break;
    case "pushtest":
      try { const r = await api("/api/push/test", { method: "POST" }); toast(r.sent ? t().testSent : t().pushOff); if (!r.sent) { localStorage.removeItem("pushOk"); render(); } } catch { toast(t().errGeneric); }
      break;
    case "install": if (deferredInstall) { deferredInstall.prompt(); deferredInstall = null; render(); } break;
    case "logout": await api("/api/auth/logout", { method: "POST" }); localStorage.removeItem("pushOk"); location.reload(); break;
    case "addmember": openMemberForm(); break;
    case "saveedit": {
      const nicknames = {};
      document.querySelectorAll("[data-nick]").forEach((i) => (nicknames[i.dataset.nick] = i.value.trim()));
      const body = { name: $("#e-name").value.trim(), lang: $("#e-lang").value, phone: $("#e-phone").value.trim(), nicknames };
      if (!body.name) return;
      try { await api(`/api/users/${d.id}`, { method: "PATCH", body }); closeSheet(); await loadAll(); render(); toast(t().saved); }
      catch { toast(t().errGeneric); }
      break;
    }
    case "savemember": {
      const name = $("#m-name").value.trim(), email = $("#m-email").value.trim(), lang = $("#m-lang").value;
      if (!name || !email.includes("@")) return;
      try { await api("/api/users", { method: "POST", body: { name, email, lang } }); closeSheet(); await loadAll(); render(); toast(t().saved); }
      catch { toast(t().errGeneric); }
      break;
    }
  }
});

function openEditMember(id) {
  const u = S.users.find((x) => x.id === id);
  if (!u) return;
  const others = S.users.filter((x) => x.id !== id);
  openSheet(`<h2>${t().editMember}</h2>
    <div class="fl">${t().name}</div><input class="inp" id="e-name" value="${esc(u.realName || u.name)}">
    <div class="fl">${t().phone}</div><input class="inp" id="e-phone" type="tel" inputmode="tel" value="${esc(u.phone || "")}" placeholder="0176 …">
    <div class="fl">${t().language}</div><select class="inp" id="e-lang"><option value="tr" ${u.lang === "tr" ? "selected" : ""}>🇹🇷 Türkçe</option><option value="de" ${u.lang === "de" ? "selected" : ""}>🇩🇪 Deutsch</option></select>
    ${others.length ? `<div class="fl">${t().nickTitle}</div><div class="acc" style="margin:-4px 4px 10px">${t().nickHint}</div>
      ${others.map((o) => `<div class="fl" style="font-size:.95rem">${t().nickFor} ${esc(o.realName || o.name)}</div><input class="inp" data-nick="${o.id}" placeholder="${esc(u.realName || u.name)}" value="${esc((u.nicknames || {})[o.id] || "")}">`).join("")}` : ""}
    <button class="btn" data-act="saveedit" data-id="${id}">${t().save}</button><button class="btn secondary" data-act="close">${t().cancel}</button>`);
}

function openMemberForm() {
  openSheet(`<h2>${t().addMember}</h2>
    <div class="fl">${t().name}</div><input class="inp" id="m-name" placeholder="Anne">
    <div class="fl">${t().email}</div><input class="inp" id="m-email" type="email" inputmode="email" autocomplete="off">
    <div class="fl">${t().language}</div><select class="inp" id="m-lang"><option value="tr">🇹🇷 Türkçe</option><option value="de">🇩🇪 Deutsch</option></select>
    <button class="btn" data-act="savemember">${t().save}</button><button class="btn secondary" data-act="close">${t().cancel}</button>`);
}

// ---------------- Login ----------------
function renderLogin(step = "email", email = "", error = "") {
  const app = $("#app");
  hideSplash();
  if (step === "email") {
    app.innerHTML = `<div class="login"><div class="logo">🏡</div><h2>${t().loginTitle}</h2>
      <div class="date">${t().loginText}</div>
      <input class="inp" id="l-email" type="email" inputmode="email" autocomplete="email" value="${esc(email)}" placeholder="name@mail.de">
      ${error ? `<div class="err">${error}</div>` : ""}
      <button class="btn" id="l-send">${t().sendCode}</button>
      <div class="lang" style="margin-top:24px"><button class="lb ${S.lang === "de" ? "on" : ""}" id="l-de"><span class="flag">🇩🇪</span>Deutsch</button><button class="lb ${S.lang === "tr" ? "on" : ""}" id="l-tr"><span class="flag">🇹🇷</span>Türkçe</button></div></div>`;
    $("#l-de").onclick = () => { S.lang = "de"; localStorage.setItem("lang", "de"); renderLogin("email", $("#l-email").value); };
    $("#l-tr").onclick = () => { S.lang = "tr"; localStorage.setItem("lang", "tr"); renderLogin("email", $("#l-email").value); };
    $("#l-send").onclick = async () => {
      const mail = $("#l-email").value.trim();
      if (!mail.includes("@")) return;
      $("#l-send").disabled = true;
      try { await api("/api/auth/start", { method: "POST", body: { email: mail } }); renderLogin("code", mail); }
      catch (e) { renderLogin("email", mail, e.message === "unknown" ? t().errUnknown : e.message === "mail" ? t().errMail : t().errGeneric); }
    };
  } else {
    app.innerHTML = `<div class="login"><div class="logo">✉️</div><h2>${t().code}</h2>
      <div class="date">${t().codeText}<br><b>${esc(email)}</b></div>
      <input class="inp" id="l-code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" style="font-size:2rem;letter-spacing:8px;text-align:center" placeholder="••••••">
      ${error ? `<div class="err">${error}</div>` : ""}
      <button class="btn" id="l-go">${t().login}</button><button class="btn secondary" id="l-back">${t().back}</button></div>`;
    $("#l-code").focus();
    $("#l-back").onclick = () => renderLogin("email", email);
    const go = async () => {
      const code = $("#l-code").value.trim();
      if (code.length < 6) return;
      $("#l-go").disabled = true;
      try { await api("/api/auth/verify", { method: "POST", body: { email, code } }); start(); }
      catch { renderLogin("code", email, t().errCode); }
    };
    $("#l-go").onclick = go;
    $("#l-code").addEventListener("input", (e) => e.target.value.length === 6 && go());
  }
}

// ---------------- Start ----------------
async function start() {
  const m = location.hash.match(/login=([\w-]+)/);
  if (m) {
    history.replaceState(null, "", "/");
    try { await api("/api/auth/link", { method: "POST", body: { token: m[1] } }); }
    catch { toast(t().errLink); }
  }
  try { await loadAll(); }
  catch (e) { if (e.status === 401) return renderLogin(); hideSplash(); $("#app").innerHTML = `<div class="login"><div class="empty">${t().offline}<br><br><button class="btn" onclick="location.reload()">↻</button></div></div>`; return; }
  render();
  connectLive();
  resyncPush();
}

if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js");
// iPhone: nach dem Schließen der Tastatur Ansicht zurücksetzen, sonst hängt die Leiste in der Mitte
const resetViewport = () => setTimeout(() => {
  const a = document.activeElement;
  if (!a || !a.matches("input, textarea, select")) window.scrollTo(0, 0);
}, 80);
document.addEventListener("focusout", () => { document.body.classList.remove("typing"); resetViewport(); });
// Beim Tippen Leiste/Knopf ausblenden (Android/Fold: sonst über der Tastatur und Grafikfehler)
document.addEventListener("focusin", (e) => { if (e.target.matches("input:not([type=checkbox]):not([type=radio]), textarea")) document.body.classList.add("typing"); });
if (window.visualViewport) window.visualViewport.addEventListener("resize", () => { if (window.visualViewport.height > window.innerHeight * 0.85) resetViewport(); });
// Kein Zoomen (Doppeltipp / zwei Finger)
document.addEventListener("gesturestart", (e) => e.preventDefault());
document.addEventListener("touchmove", (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
let lastTouch = 0;
document.addEventListener("touchend", (e) => { const now = Date.now(); if (now - lastTouch < 300 && !e.target.closest("input, textarea")) e.preventDefault(); lastTouch = now; }, { passive: false });
start();
