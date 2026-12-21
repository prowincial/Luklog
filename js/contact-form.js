/*
 * Contact form (contact.html and en/contact.html).
 * Sends the form to the Google Apps Script web app (see apps-script/README.md),
 * which forwards it to info@luklog.pl.
 */
(function () {
  'use strict';

  // The ONLY place for the web app address. Paste the URL of the deployed
  // Apps Script web app between the quotes, e.g.
  // var ENDPOINT = 'https://script.google.com/macros/s/AKfy.../exec';
  // While it is empty, the form does not send anything and asks visitors
  // to write to info@luklog.pl instead.
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbwervH5C4X6PjAi3cm1eIw5nxwIOndWFkr8KnFfNW9CMCStFV4U7_Vg1X7oRiVMfvkx/exec';

  var CONTACT_EMAIL = 'info@luklog.pl';
  var TIMEOUT_MS = 30000;
  var LIMITS = { name: [2, 100], email: [6, 254], phone: [0, 30], message: [10, 5000] };
  // Same rules as in apps-script/Code.gs.
  var EMAIL_RE = /^[A-Za-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*\.[A-Za-z][A-Za-z0-9-]*[A-Za-z0-9]$/;
  var PHONE_RE = /^[0-9+()\-.\/ ]*$/;

  var TEXTS = {
    pl: {
      nameRequired: 'Proszę podać imię i nazwisko.',
      nameShort: 'Imię i nazwisko powinno mieć co najmniej 2 znaki.',
      emailRequired: 'Proszę podać adres e-mail.',
      emailInvalid: 'Proszę podać poprawny adres e-mail, np. jan.kowalski@firma.pl.',
      phoneInvalid: 'Numer telefonu może zawierać tylko cyfry, spacje i znaki + ( ) -.',
      messageRequired: 'Proszę wpisać treść wiadomości.',
      messageShort: 'Wiadomość powinna mieć co najmniej 10 znaków.',
      tooLong: 'Tekst jest za długi.',
      sending: 'Wysyłanie wiadomości…',
      success: 'Dziękujemy! Wiadomość została wysłana. Odpowiemy na podany adres e-mail.',
      checkFields: 'Prosimy poprawić zaznaczone pola.',
      tooFast: 'Wiadomość została wysłana zbyt szybko. Prosimy odczekać kilka sekund i spróbować ponownie.',
      rateLimited: 'W ostatnich minutach otrzymaliśmy zbyt wiele wiadomości. Prosimy spróbować za kilka minut lub napisać na adres ',
      error: 'Nie udało się wysłać wiadomości. Prosimy spróbować ponownie później lub napisać bezpośrednio na adres ',
      unavailable: 'Formularz jest chwilowo niedostępny. Prosimy napisać bezpośrednio na adres '
    },
    en: {
      nameRequired: 'Please enter your full name.',
      nameShort: 'Your full name should be at least 2 characters long.',
      emailRequired: 'Please enter your email address.',
      emailInvalid: 'Please enter a valid email address, e.g. name@company.com.',
      phoneInvalid: 'The phone number may contain only digits, spaces and the characters + ( ) -.',
      messageRequired: 'Please enter your message.',
      messageShort: 'Your message should be at least 10 characters long.',
      tooLong: 'The text is too long.',
      sending: 'Sending your message…',
      success: 'Thank you! Your message has been sent. We will reply to the email address you provided.',
      checkFields: 'Please correct the highlighted fields.',
      tooFast: 'The message was sent too quickly. Please wait a few seconds and try again.',
      rateLimited: 'We have received too many messages in the last few minutes. Please try again in a few minutes or email us at ',
      error: 'Your message could not be sent. Please try again later or email us directly at ',
      unavailable: 'The form is temporarily unavailable. Please email us directly at '
    }
  };

  var form = document.getElementById('contact-form');
  if (!form) return;

  var lang = (document.documentElement.getAttribute('lang') || 'pl').slice(0, 2).toLowerCase();
  if (!TEXTS[lang]) lang = 'pl';
  var t = TEXTS[lang];
  var startedAt = Date.now();
  var sending = false;
  var submitted = false;
  var status = document.getElementById('contact-form-status');
  var button = form.querySelector('[type="submit"]');
  var fields = ['name', 'email', 'phone', 'message'];
  // Used when the server rejects a field that passed the checks here (it also strips
  // control characters and extra blank lines, so a value can become too short).
  var SERVER_FALLBACK = { name: t.nameShort, email: t.emailInvalid, phone: t.phoneInvalid, message: t.messageShort };

  function field(name) { return form.elements[name]; }

  function clean(value) {
    return String(value || '').replace(/\r\n?/g, '\n').trim();
  }

  function validateField(name) {
    var v = clean(field(name).value);
    var len = v.length;
    if (name === 'name') {
      if (!len) return t.nameRequired;
      if (len < LIMITS.name[0]) return t.nameShort;
      if (len > LIMITS.name[1]) return t.tooLong;
    } else if (name === 'email') {
      if (!len) return t.emailRequired;
      if (len > LIMITS.email[1] || !EMAIL_RE.test(v)) return t.emailInvalid;
    } else if (name === 'phone') {
      if (len > LIMITS.phone[1]) return t.tooLong;
      if (len && (!PHONE_RE.test(v) || !/[0-9]/.test(v))) return t.phoneInvalid;
    } else if (name === 'message') {
      if (!len) return t.messageRequired;
      if (len < LIMITS.message[0]) return t.messageShort;
      if (len > LIMITS.message[1]) return t.tooLong;
    }
    return '';
  }

  function setError(name, message) {
    var input = field(name);
    var error = document.getElementById('cf-' + name + '-error');
    var hint = input.getAttribute('data-hint');
    var describedBy = hint ? [hint] : [];
    if (message) {
      error.textContent = message;
      error.hidden = false;
      input.setAttribute('aria-invalid', 'true');
      describedBy.push(error.id);
    } else {
      error.textContent = '';
      error.hidden = true;
      input.removeAttribute('aria-invalid');
    }
    if (describedBy.length) input.setAttribute('aria-describedby', describedBy.join(' '));
    else input.removeAttribute('aria-describedby');
  }

  function validateAll() {
    var firstInvalid = null;
    fields.forEach(function (name) {
      var message = validateField(name);
      setError(name, message);
      if (message && !firstInvalid) firstInvalid = field(name);
    });
    return firstInvalid;
  }

  // text + optional mailto link; never uses innerHTML.
  function setStatus(kind, text, withEmail) {
    status.className = 'contact-form__status' + (kind ? ' contact-form__status--' + kind : '');
    status.textContent = '';
    if (!text) return;
    status.appendChild(document.createTextNode(text));
    if (withEmail) {
      var a = document.createElement('a');
      a.href = 'mailto:' + CONTACT_EMAIL;
      a.textContent = CONTACT_EMAIL;
      status.appendChild(a);
      status.appendChild(document.createTextNode('.'));
    }
  }

  function setSending(on) {
    sending = on;
    // aria-disabled instead of the disabled attribute keeps keyboard focus on the button.
    if (on) button.setAttribute('aria-disabled', 'true');
    else button.removeAttribute('aria-disabled');
  }

  fields.forEach(function (name) {
    var input = field(name);
    input.addEventListener('input', function () {
      if (submitted && input.getAttribute('aria-invalid') === 'true') setError(name, validateField(name));
    });
    input.addEventListener('blur', function () {
      if (submitted) setError(name, validateField(name));
    });
  });

  function handleResult(data) {
    if (data && data.ok === true) {
      form.reset();
      submitted = false;
      fields.forEach(function (name) { setError(name, ''); });
      startedAt = Date.now();
      setStatus('success', t.success, false);
      return;
    }
    var code = data && data.error;
    if (code === 'validation' && data.fields && data.fields.length) {
      var first = null;
      data.fields.forEach(function (name) {
        if (fields.indexOf(name) < 0) return;
        setError(name, validateField(name) || SERVER_FALLBACK[name]);
        if (!first) first = field(name);
      });
      if (first) {
        setStatus('error', t.checkFields, false);
        first.focus();
        return;
      }
    }
    if (code === 'too_fast') setStatus('error', t.tooFast, false);
    else if (code === 'rate_limited') setStatus('error', t.rateLimited, true);
    else setStatus('error', t.error, true);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (sending) return;
    submitted = true;

    var firstInvalid = validateAll();
    if (firstInvalid) {
      setStatus('', '', false);
      firstInvalid.focus();
      return;
    }

    if (!ENDPOINT) {
      setStatus('info', t.unavailable, true);
      return;
    }

    var body = new URLSearchParams();
    fields.forEach(function (name) { body.append(name, clean(field(name).value)); });
    body.append('website', field('website').value); // honeypot, checked by the server
    body.append('elapsed', String(Date.now() - startedAt));
    body.append('lang', lang);

    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, TIMEOUT_MS) : null;

    setSending(true);
    setStatus('info', t.sending, false);

    // URLSearchParams body = "simple" CORS request: no preflight, which Apps Script cannot answer.
    fetch(ENDPOINT, {
      method: 'POST',
      body: body,
      credentials: 'omit',
      redirect: 'follow',
      signal: controller ? controller.signal : undefined
    })
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then(handleResult)
      .catch(function () {
        setStatus('error', t.error, true);
      })
      .then(function () {
        if (timer) clearTimeout(timer);
        setSending(false);
      });
  });
})();
