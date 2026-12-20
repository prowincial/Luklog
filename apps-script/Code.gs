/**
 * LUKLOG – contact form handler (Google Apps Script web app).
 *
 * Receives the contact form from luklog.pl (contact.html, en/contact.html)
 * and forwards it by e-mail to info@luklog.pl. Nothing is stored in sheets
 * or files. Deploy as a web app: "Execute as: Me", "Who has access: Anyone".
 * Step-by-step instructions (in Russian): apps-script/README.md.
 *
 * Response (always HTTP 200, JSON):
 *   { ok: true }
 *   { ok: false, error: 'validation', fields: ['email', ...] }
 *   { ok: false, error: 'too_fast' | 'rate_limited' | 'busy' | 'quota' | 'send_failed' | 'server' }
 */

var CONFIG = {
  TO: 'info@luklog.pl',
  SENDER_NAME: 'Formularz kontaktowy luklog.pl',
  TIME_ZONE: 'Europe/Warsaw',
  // A person needs more than this to fill in the form (milliseconds).
  MIN_FILL_MS: 3000,
  // Anti-spam limits within a sliding window of WINDOW_SECONDS.
  WINDOW_SECONDS: 600,
  MAX_TOTAL_PER_WINDOW: 10,
  MAX_PER_EMAIL_PER_WINDOW: 3,
  // [min, max] length of each field after trimming.
  LIMITS: { name: [2, 100], email: [6, 254], phone: [0, 30], message: [10, 5000] }
};

// Same rules as in js/contact-form.js.
var EMAIL_RE = /^[A-Za-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*\.[A-Za-z][A-Za-z0-9-]*[A-Za-z0-9]$/;
var PHONE_RE = /^[0-9+()\-.\/ ]*$/;

/** Opening the web app address in a browser shows this: a quick deployment check. */
function doGet() {
  return json_({ ok: true, service: 'luklog-contact-form' });
}

function doPost(e) {
  try {
    return json_(handle_(e && e.parameter ? e.parameter : {}));
  } catch (err) {
    console.error('Contact form error: ' + (err && err.stack ? err.stack : err));
    return json_({ ok: false, error: 'server' });
  }
}

function handle_(p) {
  // Honeypot: people never see this field; bots fill it in. Pretend success, send nothing.
  if (String(p.website || '') !== '') return { ok: true };

  var elapsed = Number(p.elapsed);
  if (!isFinite(elapsed) || elapsed < CONFIG.MIN_FILL_MS) return { ok: false, error: 'too_fast' };

  var data = {
    name: oneLine_(p.name),
    email: oneLine_(p.email),
    phone: oneLine_(p.phone),
    message: multiLine_(p.message),
    lang: String(p.lang || '').toLowerCase() === 'en' ? 'en' : 'pl'
  };

  var invalid = validate_(data);
  if (invalid.length) return { ok: false, error: 'validation', fields: invalid };

  var limit = checkRateLimit_(data.email);
  if (limit) return { ok: false, error: limit };

  if (MailApp.getRemainingDailyQuota() < 1) return { ok: false, error: 'quota' };

  try {
    MailApp.sendEmail({
      to: CONFIG.TO,
      replyTo: data.email,
      name: CONFIG.SENDER_NAME,
      subject: buildSubject_(data),
      body: buildBody_(data)
    });
  } catch (err) {
    console.error('MailApp.sendEmail failed: ' + err);
    return { ok: false, error: 'send_failed' };
  }
  return { ok: true };
}

/** Returns the names of invalid fields (empty array when everything is fine). */
function validate_(d) {
  var bad = [];
  var L = CONFIG.LIMITS;
  if (d.name.length < L.name[0] || d.name.length > L.name[1]) bad.push('name');
  if (d.email.length < L.email[0] || d.email.length > L.email[1] || !EMAIL_RE.test(d.email)) bad.push('email');
  if (d.phone.length > L.phone[1] || (d.phone && (!PHONE_RE.test(d.phone) || !/[0-9]/.test(d.phone)))) bad.push('phone');
  if (d.message.length < L.message[0] || d.message.length > L.message[1]) bad.push('message');
  return bad;
}

/**
 * Sliding-window limits kept in CacheService (no client IP is available in Apps Script):
 * at most MAX_TOTAL_PER_WINDOW messages overall and MAX_PER_EMAIL_PER_WINDOW from one
 * sender address. The address is stored only as a SHA-256 hash and expires with the window.
 * Returns '' when sending is allowed, otherwise an error code.
 */
function checkRateLimit_(email) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return 'busy';
  try {
    var cache = CacheService.getScriptCache();
    var now = Date.now();
    var since = now - CONFIG.WINDOW_SECONDS * 1000;
    var totalKey = 'rl:total';
    var emailKey = 'rl:email:' + hash_(email.toLowerCase());
    var total = recent_(cache.get(totalKey), since);
    var mine = recent_(cache.get(emailKey), since);
    if (total.length >= CONFIG.MAX_TOTAL_PER_WINDOW || mine.length >= CONFIG.MAX_PER_EMAIL_PER_WINDOW) {
      return 'rate_limited';
    }
    total.push(now);
    mine.push(now);
    cache.put(totalKey, JSON.stringify(total), CONFIG.WINDOW_SECONDS);
    cache.put(emailKey, JSON.stringify(mine), CONFIG.WINDOW_SECONDS);
    return '';
  } finally {
    lock.releaseLock();
  }
}

function recent_(stored, since) {
  var list;
  try { list = JSON.parse(stored || '[]'); } catch (err) { list = []; }
  if (!Array.isArray(list)) list = [];
  return list.filter(function (ts) { return typeof ts === 'number' && ts > since; });
}

function hash_(text) {
  var bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, text, Utilities.Charset.UTF_8);
  return Utilities.base64EncodeWebSafe(bytes);
}

/** Removes control and bidi-override characters; keeps line breaks and tabs. */
function stripControl_(value) {
  return String(value == null ? '' : value)
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g, '');
}

function oneLine_(value) {
  return stripControl_(value).replace(/\s+/g, ' ').trim();
}

function multiLine_(value) {
  return stripControl_(value).replace(/\n{4,}/g, '\n\n\n').trim();
}

function buildSubject_(d) {
  return 'Formularz luklog.pl [' + d.lang.toUpperCase() + ']: ' + d.name;
}

/** Plain-text body: user input is never interpreted as HTML. */
function buildBody_(d) {
  return [
    'Nowa wiadomość z formularza kontaktowego na stronie luklog.pl.',
    '',
    'Imię i nazwisko: ' + d.name,
    'E-mail: ' + d.email,
    'Telefon: ' + (d.phone || '(nie podano)'),
    'Wersja strony: ' + (d.lang === 'en' ? 'angielska (EN)' : 'polska (PL)'),
    'Data: ' + Utilities.formatDate(new Date(), CONFIG.TIME_ZONE, 'yyyy-MM-dd HH:mm'),
    '',
    'Wiadomość:',
    d.message,
    '',
    '--',
    'Aby odpowiedzieć, wystarczy kliknąć „Odpowiedz” – odpowiedź trafi na adres nadawcy (' + d.email + ').'
  ].join('\n');
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Run this once from the editor (Run ▶) to grant permissions and check that mail arrives.
 * It sends a test message to CONFIG.TO.
 */
function testSendEmail() {
  MailApp.sendEmail({
    to: CONFIG.TO,
    name: CONFIG.SENDER_NAME,
    subject: 'Test formularza luklog.pl',
    body: 'To jest wiadomość testowa ze skryptu formularza kontaktowego. Jeśli ją widać, wysyłka działa.'
  });
  console.log('Test e-mail sent to ' + CONFIG.TO + '. Remaining daily quota: ' + MailApp.getRemainingDailyQuota());
}
