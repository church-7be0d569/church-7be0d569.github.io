// إشعار معايدة العيد الساعة ١٢ بالليل بتوقيت القاهرة، حتى والتطبيق مقفول.
// بيشتغل من GitHub Actions مرتين (21:00 و22:00 UTC عشان التوقيت الصيفي)،
// وبيبعت بس لو تاريخ القاهرة يوم عيد والساعة ١٢ بالليل (0).
// الأعياد شرقية: راس السنة ١ يناير، الميلاد ٧ يناير، القيامة بالحساب الشرقي.
// السر: FCM_SA (نفس سر push.yml الحالي) أو FIREBASE_SERVICE_ACCOUNT.
// تجربة من غير إرسال: DRY_RUN=1 SIMULATE_CAIRO=2027-01-01T00:00 node tools/send-feast-push.mjs
import crypto from "node:crypto";

const SITE = "https://church-7be0d569.github.io/";
const TOPIC = process.env.FCM_TOPIC || "all"; // نفس موضوع push.yml الحالي
const DRY_RUN = process.env.DRY_RUN === "1";

const FEASTS = {
  newyear: { title: "كل سنة وانت طيب 🎉", body: "كنيسة مارجرجس بجهينة بتعيّد عليك، افتح التطبيق وشوف معايدتك باسمك" },
  xmas: { title: "ميلاد مجيد 🎉", body: "كنيسة مارجرجس بجهينة بتعيّد عليك، افتح التطبيق وشوف معايدتك باسمك" },
  easter: { title: "المسيح قام، حقاً قام 🎉", body: "كنيسة مارجرجس بجهينة بتعيّد عليك، افتح التطبيق وشوف معايدتك باسمك" },
};

function easterSunday(y) { // Eastern (Orthodox/Coptic) computus: Julian date + 13 days
  const a = y % 4, b = y % 7, c = y % 19, d = (19 * c + 15) % 30, e = (2 * a + 4 * b - d + 34) % 7;
  const mo = Math.floor((d + e + 114) / 31), da = ((d + e + 114) % 31) + 1;
  return new Date(Date.UTC(y, mo - 1, da + 13));
}

function feastOn(y, m, d) { // m: 1-12
  if (m === 1 && d === 7) return "xmas";
  if (m === 1 && d === 1) return "newyear";
  const e = easterSunday(y);
  if (m === e.getUTCMonth() + 1 && d === e.getUTCDate()) return "easter";
  return null;
}

function cairoNow() {
  if (process.env.SIMULATE_CAIRO) {
    const [date, time] = process.env.SIMULATE_CAIRO.split("T");
    const [y, m, d] = date.split("-").map(Number);
    const hour = time ? Number(time.split(":")[0]) : 0;
    return { y, m, d, hour };
  }
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t) => Number(parts.find((p) => p.type === t).value);
  return { y: get("year"), m: get("month"), d: get("day"), hour: get("hour") % 24 };
}

async function accessToken(sa) {
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const unsigned = b64({ alg: "RS256", typ: "JWT" }) + "." + b64({
    iss: sa.client_email,
    scope: "https://www.googleapis.com/auth/firebase.messaging",
    aud: "https://oauth2.googleapis.com/token",
    iat: now, exp: now + 3600,
  });
  const sig = crypto.createSign("RSA-SHA256").update(unsigned).sign(sa.private_key, "base64url");
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: unsigned + "." + sig,
    }),
  });
  const j = await res.json();
  if (!j.access_token) throw new Error("OAuth failed: " + JSON.stringify(j));
  return j.access_token;
}

// منع التكرار: لو إشعار العيد ده اتسجل النهاردة في notifications.json ما نبعتش تاني
// (الجدولة بتشتغل مرتين عشان التوقيت الصيفي). التسجيل نفسه زي push.yml.
async function alreadySent(marker) {
  const tok = process.env.GH;
  if (!tok) return false;
  try {
    const r = await fetch("https://api.github.com/repos/church-7be0d569/church-7be0d569.github.io/contents/notifications.json", {
      headers: { Authorization: "Bearer " + tok, Accept: "application/vnd.github+json" },
    });
    if (!r.ok) return false;
    const j = await r.json();
    const cur = JSON.parse(Buffer.from(j.content, "base64").toString("utf8"));
    return (cur.items || []).some((it) => it.feast_marker === marker);
  } catch { return false; }
}

async function logNotification(marker, title, body) {
  const tok = process.env.GH;
  if (!tok) return;
  const api = "https://api.github.com/repos/church-7be0d569/church-7be0d569.github.io/contents/notifications.json";
  const hh = { Authorization: "Bearer " + tok, Accept: "application/vnd.github+json" };
  let cur = { items: [] }, sha;
  try {
    const j = await (await fetch(api, { headers: hh })).json();
    sha = j.sha;
    cur = JSON.parse(Buffer.from(j.content, "base64").toString("utf8"));
    if (!cur || !Array.isArray(cur.items)) cur = { items: [] };
  } catch { /* أول مرة */ }
  const id = cur.items.length ? (cur.items[0].id || 0) + 1 : 1;
  cur.items.unshift({ id, ts: new Date().toISOString(), kind: "update", title, body, feast_marker: marker });
  cur.items = cur.items.slice(0, 200);
  const payload = {
    message: "log feast greeting " + marker,
    content: Buffer.from(JSON.stringify(cur), "utf8").toString("base64"),
    ...(sha ? { sha } : {}),
  };
  const r = await fetch(api, { method: "PUT", headers: { ...hh, "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  if (!r.ok) console.log("log failed:", r.status);
}

async function main() {
  const now = cairoNow();
  const forced = process.env.FORCE_FEAST; // من workflow_dispatch للتجربة اليدوية
  const feast = forced && FEASTS[forced] ? forced : feastOn(now.y, now.m, now.d);
  console.log(`Cairo ${now.y}-${now.m}-${now.d} hour=${now.hour} feast=${feast || "none"}${forced ? " (forced)" : ""}`);

  if (!feast) { console.log("مش يوم عيد، مفيش إرسال."); return; }
  if (!forced && now.hour !== 0) { console.log("يوم عيد بس مش الساعة ١٢ بالليل بتوقيت القاهرة، مفيش إرسال."); return; }

  const { title, body } = FEASTS[feast];
  const marker = `${feast}-${now.y}-${now.m}-${now.d}`;
  const message = {
    message: {
      topic: TOPIC,
      data: { kind: "update", title, body, feast, link: SITE + "greetings.html?feast=" + feast },
      android: { priority: "HIGH" },
    },
  };

  if (DRY_RUN) {
    console.log("DRY_RUN — كان هيتبعت:", JSON.stringify(message, null, 2));
    return;
  }

  const raw = process.env.FCM_SA || process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!raw) {
    console.error("السر مش موجود: حط FCM_SA (أو FIREBASE_SERVICE_ACCOUNT) في GitHub Secrets.");
    process.exit(1);
  }
  if (!forced && (await alreadySent(marker))) {
    console.log("إشعار العيد ده اتبعت خلاص النهاردة، مش هنكرر.");
    return;
  }
  const sa = JSON.parse(raw);
  const token = await accessToken(sa);
  const project = sa.project_id || "church-georgios";
  const res = await fetch(`https://fcm.googleapis.com/v1/projects/${project}/messages:send`, {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify(message),
  });
  const text = await res.text();
  console.log("FCM:", res.status, text);
  if (!res.ok) process.exit(1);
  await logNotification(marker, title, body);
}

main().catch((e) => { console.error(e); process.exit(1); });
