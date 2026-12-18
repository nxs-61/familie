import { SCHEMA, ALTERS } from "./schema.js";
import { getVapid, sendPush, b64url } from "./push.js";

const TZ = "Europe/Berlin";
const SESSION_COOKIE = "fam_session";
const TEN_YEARS = 60 * 60 * 24 * 365 * 10;

// ---------- Texte für Push & E-Mail ----------
const T = {
  de: {
    newTask: (from) => `Neue Aufgabe von ${from}`,
    doneTask: (who) => `${who} hat erledigt ✅`,
    tomorrow: "Morgen fällig",
    today: "Heute fällig",
    soon: (time) => `Gleich, um ${time} Uhr`,
    mailSubject: "Dein Anmeldecode für Familie",
    mailBody: (code) => `Dein Code lautet: ${code}\n\nEr ist 15 Minuten gültig.`,
    test: "Benachrichtigungen funktionieren 👍",
    help: (who) => `🆘 ${who} braucht Hilfe!`,
    helpBody: "Bitte schnell melden oder anrufen.",
    photo: "📷 mit Foto",
  },
  tr: {
    newTask: (from) => `${from} sana yeni bir görev verdi`,
    doneTask: (who) => `${who} tamamladı ✅`,
    tomorrow: "Yarın son gün",
    today: "Bugün son gün",
    soon: (time) => `Birazdan, saat ${time}`,
    mailSubject: "Familie giriş kodun",
    mailBody: (code) => `Kodun: ${code}\n\n15 dakika geçerlidir.`,
    test: "Bildirimler çalışıyor 👍",
    help: (who) => `🆘 ${who} yardım istiyor!`,
    helpBody: "Lütfen hemen ara veya yaz.",
    photo: "📷 fotoğraflı",
  },
};
const tr = (lang) => T[lang] || T.de;

// ---------- Hilfsfunktionen ----------
let schemaReady = false;
async function ensureSchema(env) {
  if (schemaReady) return;
  await env.DB.batch(SCHEMA.map((s) => env.DB.prepare(s)));
  for (const a of ALTERS) {
    try {
      await env.DB.prepare(a).run();
    } catch {}
  }
  schemaReady = true;
}

const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers },
  });

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return b64url(buf);
}

function randomToken(bytes = 32) {
  return b64url(crypto.getRandomValues(new Uint8Array(bytes)));
}

function getCookie(request, name) {
  const header = request.headers.get("Cookie") || "";
  for (const part of header.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return v.join("=");
  }
  return null;
}

function sessionCookie(token) {
  return `${SESSION_COOKIE}=${token}; Path=/; Max-Age=${TEN_YEARS}; HttpOnly; Secure; SameSite=Lax`;
}

// Datum/Uhrzeit in Deutschland
function berlinNow(date = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: TZ,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(date)
      .map((p) => [p.type, p.value])
  );
  return { date: `${parts.year}-${parts.month}-${parts.day}`, hour: +parts.hour, minute: +parts.minute };
}

function addDays(dateStr, n) {
  const d = new Date(dateStr + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

const isDate = (s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);
const isTime = (s) => typeof s === "string" && /^\d{2}:\d{2}$/.test(s);

async function currentUser(request, env) {
  const token = getCookie(request, SESSION_COOKIE);
  if (!token) return null;
  const hash = await sha256(token);
  return env.DB.prepare(
    "SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ?"
  )
    .bind(hash)
    .first();
}

async function createSession(env, userId) {
  const token = randomToken();
  await env.DB.prepare("INSERT INTO sessions (token_hash, user_id, created_at) VALUES (?, ?, ?)")
    .bind(await sha256(token), userId, Date.now())
    .run();
  return token;
}

function publicUser(u) {
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    lang: u.lang,
    is_admin: !!u.is_admin,
    font_size: u.font_size,
    remind_before: !!u.remind_before,
    remind_day: !!u.remind_day,
  };
}

// Wie heißt "target" aus Sicht von "viewer"? (Spitznamen pro Person, vom Admin gepflegt)
async function nameFor(env, viewerId, target) {
  const row = await env.DB.prepare("SELECT name FROM nicknames WHERE viewer_id = ? AND target_id = ?")
    .bind(viewerId, target.id)
    .first();
  return row ? row.name : target.name;
}

// Alle offenen Live-Verbindungen benachrichtigen
async function broadcast(env) {
  const stub = env.LIVE.get(env.LIVE.idFromName("family"));
  await stub.fetch("https://live/broadcast", { method: "POST" });
}

async function pushToUser(env, userId, data) {
  const subs = await env.DB.prepare("SELECT * FROM push_subs WHERE user_id = ?").bind(userId).all();
  if (!subs.results.length) return 0;
  const vapid = await getVapid(env.DB);
  const subject = `mailto:${env.MAIL_FROM || "familie@example.com"}`;
  let sent = 0;
  for (const sub of subs.results) {
    try {
      const status = await sendPush(vapid, subject, sub, data);
      if (status === 404 || status === 410) {
        await env.DB.prepare("DELETE FROM push_subs WHERE endpoint = ?").bind(sub.endpoint).run();
      } else if (status < 300) sent++;
      else console.log("push status", status);
    } catch (e) {
      console.log("push error", e.message);
    }
  }
  return sent;
}

// ---------- API ----------
async function handleApi(request, env, ctx, url) {
  await ensureSchema(env);
  const path = url.pathname;
  const method = request.method;

  // --- Anmeldung ---
  if (path === "/api/auth/start" && method === "POST") {
    const { email } = await request.json();
    const mail = String(email || "").trim().toLowerCase();
    if (!mail.includes("@")) return json({ error: "email" }, 400);

    let user = await env.DB.prepare("SELECT * FROM users WHERE email = ?").bind(mail).first();
    const adminEmail = String(env.ADMIN_EMAIL || "").trim().toLowerCase();
    if (!user && adminEmail && mail === adminEmail) {
      // Erste Anmeldung des Admins legt sein Konto an
      await env.DB.prepare("INSERT INTO users (name, email, lang, is_admin, created_at) VALUES (?, ?, 'de', 1, ?)")
        .bind(env.ADMIN_NAME || "Hasan", mail, Date.now())
        .run();
      user = await env.DB.prepare("SELECT * FROM users WHERE email = ?").bind(mail).first();
    }
    if (!user) return json({ error: "unknown" }, 404);

    const existing = await env.DB.prepare("SELECT expires_at FROM login_codes WHERE email = ?").bind(mail).first();
    if (existing && existing.expires_at - 14 * 60 * 1000 > Date.now()) return json({ ok: true, throttled: true });

    const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, "0");
    await env.DB.prepare(
      "INSERT OR REPLACE INTO login_codes (email, code_hash, expires_at, attempts) VALUES (?, ?, ?, 0)"
    )
      .bind(mail, await sha256(code), Date.now() + 15 * 60 * 1000)
      .run();
    const t = tr(user.lang);
    try {
      await env.EMAIL.send({
        to: mail,
        from: { email: env.MAIL_FROM, name: "Familie" },
        subject: t.mailSubject,
        text: t.mailBody(code),
        html: `<div style="font-family:sans-serif;font-size:18px"><p>${t.mailBody(code).split("\n")[0]}</p><p style="font-size:40px;font-weight:bold;letter-spacing:6px">${code}</p></div>`,
      });
    } catch (e) {
      console.log("mail error", e.message);
      await env.DB.prepare("DELETE FROM login_codes WHERE email = ?").bind(mail).run();
      return json({ error: "mail", detail: e.message }, 500);
    }
    return json({ ok: true });
  }

  if (path === "/api/auth/verify" && method === "POST") {
    const { email, code } = await request.json();
    const mail = String(email || "").trim().toLowerCase();
    const row = await env.DB.prepare("SELECT * FROM login_codes WHERE email = ?").bind(mail).first();
    if (!row || row.expires_at < Date.now() || row.attempts >= 5) return json({ error: "code" }, 400);
    if ((await sha256(String(code || "").trim())) !== row.code_hash) {
      await env.DB.prepare("UPDATE login_codes SET attempts = attempts + 1 WHERE email = ?").bind(mail).run();
      return json({ error: "code" }, 400);
    }
    await env.DB.prepare("DELETE FROM login_codes WHERE email = ?").bind(mail).run();
    const user = await env.DB.prepare("SELECT * FROM users WHERE email = ?").bind(mail).first();
    const token = await createSession(env, user.id);
    return json({ ok: true }, 200, { "Set-Cookie": sessionCookie(token) });
  }

  if (path === "/api/auth/link" && method === "POST") {
    const { token } = await request.json();
    const hash = await sha256(String(token || ""));
    const row = await env.DB.prepare("SELECT * FROM login_links WHERE token_hash = ?").bind(hash).first();
    if (!row || row.expires_at < Date.now()) return json({ error: "link" }, 400);
    await env.DB.prepare("DELETE FROM login_links WHERE token_hash = ?").bind(hash).run();
    const session = await createSession(env, row.user_id);
    return json({ ok: true }, 200, { "Set-Cookie": sessionCookie(session) });
  }

  if (path === "/api/auth/logout" && method === "POST") {
    const token = getCookie(request, SESSION_COOKIE);
    if (token) await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(await sha256(token)).run();
    return json({ ok: true }, 200, { "Set-Cookie": `${SESSION_COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure` });
  }

  // --- ab hier nur angemeldet ---
  const me = await currentUser(request, env);
  if (!me) return json({ error: "auth" }, 401);

  if (path === "/api/live") {
    if (request.headers.get("Upgrade") !== "websocket") return json({ error: "upgrade" }, 426);
    const stub = env.LIVE.get(env.LIVE.idFromName("family"));
    return stub.fetch(request);
  }

  if (path === "/api/me" && method === "GET") {
    const users = await env.DB.prepare("SELECT * FROM users ORDER BY id").all();
    const nicks = await env.DB.prepare("SELECT * FROM nicknames").all();
    const mine = Object.fromEntries(nicks.results.filter((n) => n.viewer_id === me.id).map((n) => [n.target_id, n.name]));
    const vapid = await getVapid(env.DB);
    const today = berlinNow().date;
    return json({
      me: publicUser(me),
      users: users.results.map((u) => ({
        id: u.id,
        name: mine[u.id] || u.name,
        phone: u.phone || "",
        ...(me.is_admin
          ? {
              realName: u.name,
              email: u.email,
              lang: u.lang,
              nicknames: Object.fromEntries(
                nicks.results.filter((n) => n.target_id === u.id).map((n) => [n.viewer_id, n.name])
              ),
            }
          : {}),
      })),
      vapidPublicKey: vapid.publicKey,
      today,
    });
  }

  if (path === "/api/me" && method === "PATCH") {
    const b = await request.json();
    const lang = b.lang === "tr" ? "tr" : b.lang === "de" ? "de" : me.lang;
    const font = [0, 1, 2].includes(b.font_size) ? b.font_size : me.font_size;
    const rb = typeof b.remind_before === "boolean" ? +b.remind_before : me.remind_before;
    const rd = typeof b.remind_day === "boolean" ? +b.remind_day : me.remind_day;
    await env.DB.prepare("UPDATE users SET lang = ?, font_size = ?, remind_before = ?, remind_day = ? WHERE id = ?")
      .bind(lang, font, rb, rd, me.id)
      .run();
    return json({ ok: true });
  }

  // --- Aufgaben ---
  if (path === "/api/tasks" && method === "GET") {
    const since = addDays(berlinNow().date, -120);
    const rows = await env.DB.prepare(
      "SELECT * FROM tasks WHERE due_date >= ? OR done_at IS NULL ORDER BY due_date, COALESCE(due_time, '99:99'), id"
    )
      .bind(since)
      .all();
    return json({ tasks: rows.results, today: berlinNow().date });
  }

  if (path === "/api/tasks" && method === "POST") {
    const b = await request.json();
    const title = String(b.title || "").trim().slice(0, 300);
    if (!title || !isDate(b.due_date)) return json({ error: "input" }, 400);
    const time = isTime(b.due_time) ? b.due_time : null;
    const photoId = Number.isInteger(b.photo_id) ? b.photo_id : null;
    const ids = Array.isArray(b.assignees) ? b.assignees.map(Number) : [];
    const valid = await env.DB.prepare("SELECT * FROM users").all();
    const targets = valid.results.filter((u) => ids.includes(u.id));
    if (!targets.length) return json({ error: "assignees" }, 400);
    const now = Date.now();
    await env.DB.batch(
      targets.map((u) =>
        env.DB.prepare(
          "INSERT INTO tasks (title, due_date, due_time, assignee_id, created_by, created_at, updated_at, photo_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
        ).bind(title, b.due_date, time, u.id, me.id, now, now, photoId)
      )
    );
    ctx.waitUntil(broadcast(env));
    ctx.waitUntil(
      Promise.all(
        targets
          .filter((u) => u.id !== me.id)
          .map((u) =>
            nameFor(env, u.id, me).then((nm) => pushToUser(env, u.id, {
              title: tr(u.lang).newTask(nm),
              body: photoId ? `${title} · ${tr(u.lang).photo}` : title,
              tag: "new",
            }))
          )
      )
    );
    return json({ ok: true });
  }

  const taskMatch = path.match(/^\/api\/tasks\/(\d+)$/);
  if (taskMatch) {
    const task = await env.DB.prepare("SELECT * FROM tasks WHERE id = ?").bind(+taskMatch[1]).first();
    if (!task) return json({ error: "notfound" }, 404);
    const canEdit = task.created_by === me.id || me.is_admin;

    if (method === "PATCH") {
      const b = await request.json();
      if (typeof b.done === "boolean") {
        const doneAt = b.done ? Date.now() : null;
        await env.DB.prepare("UPDATE tasks SET done_at = ?, updated_at = ? WHERE id = ?")
          .bind(doneAt, Date.now(), task.id)
          .run();
        if (b.done && task.created_by !== me.id) {
          const creator = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(task.created_by).first();
          if (creator)
            ctx.waitUntil(
              nameFor(env, creator.id, me).then((nm) =>
                pushToUser(env, creator.id, { title: tr(creator.lang).doneTask(nm), body: task.title, tag: "done" })
              )
            );
        }
      }
      if (canEdit && (b.title !== undefined || b.due_date !== undefined || b.due_time !== undefined)) {
        const title = b.title !== undefined ? String(b.title).trim().slice(0, 300) : task.title;
        const date = isDate(b.due_date) ? b.due_date : task.due_date;
        const time = b.due_time === null || b.due_time === "" ? null : isTime(b.due_time) ? b.due_time : task.due_time;
        if (!title) return json({ error: "input" }, 400);
        await env.DB.prepare("UPDATE tasks SET title = ?, due_date = ?, due_time = ?, updated_at = ? WHERE id = ?")
          .bind(title, date, time, Date.now(), task.id)
          .run();
        await env.DB.prepare("DELETE FROM reminders_sent WHERE task_id = ?").bind(task.id).run();
      }
      ctx.waitUntil(broadcast(env));
      return json({ ok: true });
    }

    if (method === "DELETE") {
      if (!canEdit) return json({ error: "forbidden" }, 403);
      await env.DB.batch([
        env.DB.prepare("DELETE FROM tasks WHERE id = ?").bind(task.id),
        env.DB.prepare("DELETE FROM reminders_sent WHERE task_id = ?").bind(task.id),
      ]);
      if (task.photo_id)
        await env.DB.prepare(
          "DELETE FROM photos WHERE id = ? AND NOT EXISTS (SELECT 1 FROM tasks WHERE photo_id = ?)"
        )
          .bind(task.photo_id, task.photo_id)
          .run();
      ctx.waitUntil(broadcast(env));
      return json({ ok: true });
    }
  }

  // --- Fotos (verkleinert im Browser, in D1 gespeichert) ---
  if (path === "/api/photos" && method === "POST") {
    const mime = request.headers.get("Content-Type") || "";
    if (!/^image\/(jpeg|png|webp)$/.test(mime)) return json({ error: "type" }, 400);
    const buf = await request.arrayBuffer();
    if (!buf.byteLength || buf.byteLength > 1.5 * 1024 * 1024) return json({ error: "size" }, 400);
    const res = await env.DB.prepare("INSERT INTO photos (data, mime, created_by, created_at) VALUES (?, ?, ?, ?)")
      .bind(buf, mime, me.id, Date.now())
      .run();
    return json({ id: res.meta.last_row_id });
  }
  const photoMatch = path.match(/^\/api\/photos\/(\d+)$/);
  if (photoMatch && method === "GET") {
    const row = await env.DB.prepare("SELECT data, mime FROM photos WHERE id = ?").bind(+photoMatch[1]).first();
    if (!row) return json({ error: "notfound" }, 404);
    return new Response(new Uint8Array(row.data), {
      headers: { "Content-Type": row.mime, "Cache-Control": "private, max-age=31536000, immutable" },
    });
  }

  // --- Hilfe-Knopf: sofort Push an alle anderen ---
  if (path === "/api/help" && method === "POST") {
    const key = `help_${me.id}`;
    const last = await env.DB.prepare("SELECT value FROM kv WHERE key = ?").bind(key).first();
    if (last && Date.now() - +last.value < 60 * 1000) return json({ ok: true, throttled: true, sent: 0 });
    await env.DB.prepare("INSERT OR REPLACE INTO kv (key, value) VALUES (?, ?)").bind(key, String(Date.now())).run();
    const others = await env.DB.prepare("SELECT * FROM users WHERE id != ?").bind(me.id).all();
    const counts = await Promise.all(
      others.results.map(async (u) =>
        pushToUser(env, u.id, {
          title: tr(u.lang).help(await nameFor(env, u.id, me)),
          body: tr(u.lang).helpBody,
          tag: `help${me.id}`,
          urgent: true,
        })
      )
    );
    return json({ ok: true, sent: counts.reduce((a, b) => a + b, 0) });
  }

  // --- Push-Abos ---
  if (path === "/api/push/subscribe" && method === "POST") {
    const b = await request.json();
    if (!b.endpoint || !b.keys?.p256dh || !b.keys?.auth) return json({ error: "input" }, 400);
    await env.DB.prepare(
      "INSERT OR REPLACE INTO push_subs (endpoint, user_id, p256dh, auth, created_at) VALUES (?, ?, ?, ?, ?)"
    )
      .bind(b.endpoint, me.id, b.keys.p256dh, b.keys.auth, Date.now())
      .run();
    return json({ ok: true });
  }

  if (path === "/api/push/test" && method === "POST") {
    const sent = await pushToUser(env, me.id, { title: "Familie", body: tr(me.lang).test, tag: "test" });
    return json({ ok: true, sent });
  }

  // --- Spracheingabe (Whisper) ---
  if (path === "/api/transcribe" && method === "POST") {
    const buf = new Uint8Array(await request.arrayBuffer());
    if (!buf.length || buf.length > 8 * 1024 * 1024) return json({ error: "size" }, 400);
    let bin = "";
    for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode(...buf.subarray(i, i + 0x8000));
    const lang = url.searchParams.get("lang") === "tr" ? "tr" : "de";
    const out = await env.AI.run("@cf/openai/whisper-large-v3-turbo", { audio: btoa(bin), language: lang });
    return json({ text: (out.text || "").trim() });
  }

  // --- Familie verwalten (nur Admin) ---
  if (path === "/api/users" && method === "POST") {
    if (!me.is_admin) return json({ error: "forbidden" }, 403);
    const b = await request.json();
    const name = String(b.name || "").trim().slice(0, 40);
    const email = String(b.email || "").trim().toLowerCase();
    if (!name || !email.includes("@")) return json({ error: "input" }, 400);
    try {
      await env.DB.prepare("INSERT INTO users (name, email, lang, created_at) VALUES (?, ?, ?, ?)")
        .bind(name, email, b.lang === "tr" ? "tr" : "de", Date.now())
        .run();
    } catch {
      return json({ error: "exists" }, 409);
    }
    ctx.waitUntil(broadcast(env));
    return json({ ok: true });
  }

  const userMatch = path.match(/^\/api\/users\/(\d+)(\/link|\/logout)?$/);
  if (userMatch) {
    if (!me.is_admin) return json({ error: "forbidden" }, 403);
    const id = +userMatch[1];
    if (userMatch[2] === "/logout" && method === "POST") {
      await env.DB.batch([
        env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(id),
        env.DB.prepare("DELETE FROM login_links WHERE user_id = ?").bind(id),
      ]);
      return json({ ok: true });
    }
    if (userMatch[2] === "/link" && method === "POST") {
      // Nur der neueste Link gilt, 24 Stunden, einmalig
      const token = randomToken(24);
      await env.DB.batch([
        env.DB.prepare("DELETE FROM login_links WHERE user_id = ?").bind(id),
        env.DB.prepare("INSERT INTO login_links (token_hash, user_id, expires_at) VALUES (?, ?, ?)").bind(
          await sha256(token),
          id,
          Date.now() + 24 * 3600 * 1000
        ),
      ]);
      return json({ url: `${url.origin}/#login=${token}` });
    }
    if (method === "PATCH") {
      const b = await request.json();
      const u = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(id).first();
      if (!u) return json({ error: "notfound" }, 404);
      const phone = b.phone !== undefined ? String(b.phone).replace(/[^\d+ ]/g, "").trim().slice(0, 25) : u.phone;
      await env.DB.prepare("UPDATE users SET name = ?, email = ?, lang = ?, phone = ? WHERE id = ?")
        .bind(
          String(b.name || u.name).trim().slice(0, 40),
          String(b.email || u.email).trim().toLowerCase(),
          b.lang === "tr" ? "tr" : b.lang === "de" ? "de" : u.lang,
          phone || null,
          id
        )
        .run();
      if (b.nicknames && typeof b.nicknames === "object") {
        const stmts = [];
        for (const [viewer, nick] of Object.entries(b.nicknames)) {
          const v = Number(viewer);
          const n = String(nick || "").trim().slice(0, 40);
          stmts.push(
            n
              ? env.DB.prepare("INSERT OR REPLACE INTO nicknames (viewer_id, target_id, name) VALUES (?, ?, ?)").bind(v, id, n)
              : env.DB.prepare("DELETE FROM nicknames WHERE viewer_id = ? AND target_id = ?").bind(v, id)
          );
        }
        if (stmts.length) await env.DB.batch(stmts);
      }
      ctx.waitUntil(broadcast(env));
      return json({ ok: true });
    }
    if (method === "DELETE") {
      if (id === me.id) return json({ error: "self" }, 400);
      await env.DB.batch([
        env.DB.prepare("DELETE FROM users WHERE id = ?").bind(id),
        env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(id),
        env.DB.prepare("DELETE FROM push_subs WHERE user_id = ?").bind(id),
        env.DB.prepare("DELETE FROM tasks WHERE assignee_id = ?").bind(id),
        env.DB.prepare("DELETE FROM nicknames WHERE viewer_id = ? OR target_id = ?").bind(id, id),
      ]);
      ctx.waitUntil(broadcast(env));
      return json({ ok: true });
    }
  }

  return json({ error: "notfound" }, 404);
}

// ---------- Erinnerungen (Cron alle 5 Minuten) ----------
async function runReminders(env) {
  await ensureSchema(env);
  const now = berlinNow();
  const tomorrow = addDays(now.date, 1);
  const minutesNow = now.hour * 60 + now.minute;

  const rows = await env.DB.prepare(
    `SELECT t.*, u.lang, u.remind_before, u.remind_day FROM tasks t JOIN users u ON u.id = t.assignee_id
     WHERE t.done_at IS NULL AND t.due_date IN (?, ?)`
  )
    .bind(now.date, tomorrow)
    .all();

  for (const t of rows.results) {
    const txt = tr(t.lang);
    const jobs = [];
    // Am Vortag ab 18:00
    if (t.due_date === tomorrow && t.remind_before && now.hour >= 18) jobs.push(["before", txt.tomorrow]);
    // Am Fälligkeitstag ab 08:00
    if (t.due_date === now.date && t.remind_day && now.hour >= 8) jobs.push(["day", txt.today]);
    // 60 Minuten vor einer Uhrzeit
    if (t.due_date === now.date && t.due_time && t.remind_day) {
      const [h, m] = t.due_time.split(":").map(Number);
      const diff = h * 60 + m - minutesNow;
      if (diff <= 60 && diff > -15) jobs.push(["soon", txt.soon(t.due_time)]);
    }
    for (const [kind, title] of jobs) {
      const res = await env.DB.prepare("INSERT OR IGNORE INTO reminders_sent (task_id, kind) VALUES (?, ?)")
        .bind(t.id, kind)
        .run();
      if (res.meta.changes) await pushToUser(env, t.assignee_id, { title, body: t.title, tag: `r${t.id}` });
    }
  }
}

// ---------- Live-Verbindungen (Durable Object, WebSocket mit Hibernation) ----------
export class LiveHub {
  constructor(state) {
    this.state = state;
  }
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/broadcast") {
      for (const ws of this.state.getWebSockets()) {
        try {
          ws.send("changed");
        } catch {}
      }
      return new Response("ok");
    }
    const pair = new WebSocketPair();
    this.state.acceptWebSocket(pair[1]);
    return new Response(null, { status: 101, webSocket: pair[0] });
  }
  webSocketMessage(ws, msg) {
    if (msg === "ping") ws.send("pong");
  }
  webSocketClose(ws, code) {
    try {
      ws.close(code, "bye");
    } catch {}
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) {
      try {
        return await handleApi(request, env, ctx, url);
      } catch (e) {
        console.log("api error", e.stack || e.message);
        return json({ error: "server" }, 500);
      }
    }
    return env.ASSETS.fetch(request);
  },
  async scheduled(event, env, ctx) {
    ctx.waitUntil(runReminders(env));
  },
};
