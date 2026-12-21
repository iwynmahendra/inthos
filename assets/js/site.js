/* INTHOS 2.0 site script: navigation and enquiry forms. No dependencies. */
(function () {
  'use strict';
  var toggle = document.querySelector('.menu-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  document.querySelectorAll('.has-dd > button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var li = btn.parentElement;
      var open = li.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.querySelectorAll('.has-dd').forEach(function (o) {
        if (o !== li) { o.classList.remove('open'); o.querySelector('button').setAttribute('aria-expanded', 'false'); }
      });
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') document.querySelectorAll('.has-dd.open').forEach(function (o) { o.classList.remove('open'); });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.has-dd')) document.querySelectorAll('.has-dd.open').forEach(function (o) { o.classList.remove('open'); });
  });

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  var messages = {
    name: 'Please enter your full name.',
    email: 'Please enter a valid email address.',
    business_type: 'Please choose your type of business.',
    service: 'Please choose the service you are interested in.',
    message: 'Please tell us a little about your requirements.',
    whatsapp: 'Please enter a valid phone number, including country code.'
  };

  function setError(field, msg) {
    var wrap = field.closest('.field');
    if (!wrap) return;
    var err = wrap.querySelector('.err');
    wrap.classList.toggle('invalid', !!msg);
    field.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) err.textContent = msg || '';
  }

  function validate(form) {
    var ok = true, first = null;
    form.querySelectorAll('input,select,textarea').forEach(function (f) {
      if (!f.name || f.closest('.hp')) return;
      var msg = '';
      if (!f.checkValidity()) msg = messages[f.name] || f.validationMessage;
      setError(f, msg);
      if (msg && !first) first = f;
      if (msg) ok = false;
    });
    if (first) first.focus();
    return ok;
  }

  document.querySelectorAll('form.enquiry').forEach(function (form) {
    var note = form.querySelector('.form-note');
    var button = form.querySelector('button[type="submit"]');
    var started = Date.now();
    form.querySelectorAll('input,select,textarea').forEach(function (f) {
      f.addEventListener('blur', function () { if (f.value) setError(f, f.checkValidity() ? '' : (messages[f.name] || f.validationMessage)); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate(form)) return;
      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = typeof v === 'string' ? v.trim() : v; });
      data.elapsed = Math.round((Date.now() - started) / 1000);
      data.page = window.location.pathname;
      var label = button.textContent;
      button.disabled = true;
      button.textContent = 'Sending…';
      note.className = 'form-note';
      note.textContent = 'Sending your enquiry…';
      fetch('/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      }).then(function (r) {
        return r.json().catch(function () { return { ok: false, message: 'The server returned an unexpected response.' }; });
      }).then(function (res) {
        if (res && res.ok) {
          note.className = 'form-note ok';
          note.textContent = 'Thank you. Your enquiry has been sent and our team will reply soon.';
          form.reset();
          started = Date.now();
        } else {
          throw new Error((res && res.message) || 'Your enquiry could not be sent.');
        }
      }).catch(function (err) {
        note.className = 'form-note bad';
        note.textContent = (err && err.message ? err.message : 'Your enquiry could not be sent.') + ' You can also email ' + (form.dataset.email || 'us') + ' directly.';
      }).finally(function () {
        button.disabled = false;
        button.textContent = label;
      });
    });
  });
})();
