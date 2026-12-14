/* Bharat Tubes Corporation — concept site behaviour.
   Minimal vanilla JS: mobile drawer, Products dropdown, product filter,
   and the quotation form.

   FORM BACKEND: none is configured. The form composes a WhatsApp message
   (or email) for the visitor to send themselves — it never pretends an
   enquiry was submitted. Backend submission is PENDING INTEGRATION:
   when an endpoint exists, POST the same fields server-side with
   server-side validation and spam protection, and only then show a
   true success state. */
(function () {
  'use strict';
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- mobile drawer ---------- */
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('navLinks');
  var scrim = document.getElementById('drawerScrim');
  function closeMenu() {
    if (!nav) return;
    nav.classList.remove('open');
    if (scrim) scrim.classList.remove('show');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      if (scrim) scrim.classList.toggle('show', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) {
        var first = nav.querySelector('a,button');
        if (first) first.focus();
      }
    });
    if (scrim) scrim.addEventListener('click', closeMenu);
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeMenu(); closeDropdown(); }
    });
  }

  /* ---------- Products dropdown ---------- */
  var ddBtn = document.getElementById('productsMenuBtn');
  var dd = document.getElementById('productsDropdown');
  function closeDropdown() {
    if (!dd || !ddBtn) return;
    dd.classList.remove('open');
    ddBtn.setAttribute('aria-expanded', 'false');
  }
  if (ddBtn && dd) {
    ddBtn.addEventListener('click', function () {
      var open = dd.classList.toggle('open');
      ddBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.has-dropdown')) closeDropdown();
    });
    dd.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeDropdown(); ddBtn.focus(); }
    });
  }

  /* ---------- product filter (products page) ---------- */
  var chips = document.querySelectorAll('.chip[data-filter]');
  if (chips.length) {
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
        chip.setAttribute('aria-pressed', 'true');
        var f = chip.getAttribute('data-filter');
        document.querySelectorAll('#productGrid .card').forEach(function (card) {
          card.hidden = !(f === 'all' || card.getAttribute('data-cat') === f);
        });
      });
    });
  }

  /* ---------- quotation form ---------- */
  var WA_NUMBER = '919000006655';
  var EMAIL = 'bharattubes@rediffmail.com';

  function fieldError(input, message) {
    var err = document.getElementById(input.id + '-error');
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      if (err) { err.textContent = message; err.classList.add('show'); }
    } else {
      input.removeAttribute('aria-invalid');
      if (err) { err.textContent = ''; err.classList.remove('show'); }
    }
    return !message;
  }

  function validPhone(v) {
    var digits = v.replace(/[^\d]/g, '');
    if (digits.length === 12 && digits.indexOf('91') === 0) digits = digits.slice(2);
    if (digits.length === 11 && digits.charAt(0) === '0') digits = digits.slice(1);
    return /^[6-9]\d{9}$/.test(digits);
  }
  function validEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  }

  function wireQuoteForm(form) {
    if (!form) return;
    var msg = form.querySelector('.form-msg');
    var via = 'whatsapp';
    form.querySelectorAll('button[type="submit"][data-via]').forEach(function (b) {
      b.addEventListener('click', function () { via = b.getAttribute('data-via'); });
    });
    form.querySelectorAll('input,select,textarea').forEach(function (input) {
      input.addEventListener('input', function () { fieldError(input, ''); });
      input.addEventListener('change', function () { fieldError(input, ''); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      /* honeypot: real visitors never fill this hidden field */
      var hp = form.querySelector('.hp-field input');
      if (hp && hp.value) return;

      function el(name) { return form.querySelector('[name="' + name + '"]'); }
      function val(name) { var n = el(name); return n ? n.value.trim() : ''; }

      var name = val('name'), company = val('company'), email = val('email'),
          phone = val('phone'), product = val('product'),
          qty = val('quantity'), unit = val('unit'), city = val('city'),
          grade = val('grade'), diameter = val('diameter'),
          thickness = val('thickness'), standards = val('standards'),
          details = val('details');
      var fileInput = el('document');
      var hasFile = fileInput && fileInput.files && fileInput.files.length > 0;

      var ok = true, firstBad = null;
      function check(inputName, bad, message) {
        var input = el(inputName);
        if (!input) return;
        if (!fieldError(input, bad ? message : '')) {
          ok = false;
          if (!firstBad) firstBad = input;
        }
      }
      check('name', name.length < 2, 'Please enter your full name.');
      check('phone', !validPhone(phone), 'Please enter a valid 10-digit Indian mobile number.');
      check('email', email !== '' && !validEmail(email), 'Please enter a valid business email, or leave it blank.');
      check('product', !product, 'Please select a product.');
      check('quantity', qty !== '' && !(parseFloat(qty) > 0), 'Quantity must be a number greater than zero.');

      if (!ok) {
        msg.textContent = 'Please correct the highlighted fields and try again.';
        msg.className = 'form-msg err';
        if (firstBad) firstBad.focus();
        return;
      }

      var lines = ['Hello Bharat Tubes Corporation, I would like a quotation.', ''];
      lines.push('Name: ' + name);
      if (company) lines.push('Company: ' + company);
      lines.push('Phone: ' + phone);
      if (email) lines.push('Email: ' + email);
      lines.push('Product: ' + product);
      if (qty) lines.push('Quantity: ' + qty + (unit ? ' ' + unit : ''));
      if (grade) lines.push('Material grade: ' + grade);
      if (diameter) lines.push('Diameter / size: ' + diameter);
      if (thickness) lines.push('Thickness: ' + thickness);
      if (standards) lines.push('Applicable standard: ' + standards);
      if (city) lines.push('Delivery city: ' + city);
      if (details) lines.push('Additional requirements: ' + details);
      if (hasFile) lines.push('I have a drawing/document to share: ' + fileInput.files[0].name);
      var text = lines.join('\n');

      if (via === 'email') {
        window.location.href = 'mailto:' + EMAIL +
          '?subject=' + encodeURIComponent('Quotation request: ' + product) +
          '&body=' + encodeURIComponent(text);
        msg.textContent = 'Your enquiry is ready in your email app — press send there to deliver it. Nothing has been sent yet.' +
          (hasFile ? ' Please attach your document in the email before sending.' : '');
      } else {
        window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
        msg.textContent = 'Your enquiry is ready in WhatsApp — press send there to deliver it. Nothing has been sent yet.' +
          (hasFile ? ' WhatsApp cannot carry the file from this form, so please attach your document in the chat after sending.' : '');
      }
      msg.className = 'form-msg ok';
    });
  }
  document.querySelectorAll('form.quote').forEach(wireQuoteForm);

  /* ---------- pre-select product (?product=<slug> or data-product) ----------
     Product cards and related-product links point to
     /enquiry?product=<slug> (e.g. ?product=seamless-pipes-tubes); each
     option carries that slug in data-slug. A plain product name in the
     parameter is also accepted, for links shared before slugs were used. */
  var want = new URLSearchParams(window.location.search).get('product');
  document.querySelectorAll('form.quote').forEach(function (form) {
    var sel = form.querySelector('[name="product"]');
    if (!sel) return;
    var target = want || form.getAttribute('data-product');
    if (!target) return;
    for (var i = 0; i < sel.options.length; i++) {
      var opt = sel.options[i];
      if (opt.getAttribute('data-slug') === target ||
          opt.text === target || opt.value === target) {
        sel.selectedIndex = i;
        break;
      }
    }
  });
  if (want) {
    var f = document.querySelector('form.quote');
    if (f) setTimeout(function () { f.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120);
  }
})();
