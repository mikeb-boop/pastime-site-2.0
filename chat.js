/* Pastime Auto Wash - "The Assistant to the Assistant Regional Manager" chat widget.
   Loaded by one <script> tag. Config lives in settings.js (window.PASTIME.chat).
   If the chat API is down the page is unaffected and the widget falls back to simple local answers. */
(function () {
  'use strict';
  try {
    var P = window.PASTIME || {};
    var C = Object.assign({
      enabled: true,
      apiUrl: '',
      name: 'Assistant to the Assistant Regional Manager',
      mascot: 'assets/chat-mascot.svg',
      supportEmail: 'pastimeaw@gmail.com',
      storeUrl: 'https://buyawash.com'
    }, P.chat || {});
    if (!C.enabled || window.__pawChat) return;
    window.__pawChat = true;

    var MAX_LEN = 500;
    var CARD_RE = /(?:\d[ -]?){13,19}/;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var base = (function () { var s = document.currentScript; return s && s.src ? s.src.replace(/[^\/]*$/, '') : ''; })();

    function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
    function abs(p) { return /^(https?:)?\/\//.test(p) ? p : base + p; }

    // CSS (loaded by this script so the page only needs one tag)
    var link = document.createElement('link'); link.rel = 'stylesheet'; link.href = abs('chat.css'); document.head.appendChild(link);

    var history = [];
    try { history = JSON.parse(sessionStorage.getItem('paw_hist') || '[]').slice(-10); } catch (e) { history = []; }
    var busy = false, opened = false;

    // ---------- build UI ----------
    var root = el('div', 'paw-root'); root.setAttribute('role', 'complementary'); root.setAttribute('aria-label', 'Chat assistant');
    function mascotImg(alt) {
      var i = new Image(); i.src = abs(C.mascot); i.alt = alt || ''; i.decoding = 'async';
      i.onerror = function () { if (!i.__fb) { i.__fb = 1; i.src = abs('assets/chat-mascot.svg'); } };
      return i;
    }

    var launcher = el('button', 'paw-launcher'); launcher.type = 'button';
    launcher.setAttribute('aria-label', 'Open chat with the ' + C.name); launcher.appendChild(mascotImg('')); launcher.appendChild(el('span', 'paw-badge'));

    var greet = el('div', 'paw-greet'); greet.setAttribute('role', 'status');
    var gtxt = el('div'); var gb = el('b', null, 'Hi there! '); gtxt.appendChild(gb);
    gtxt.appendChild(document.createTextNode("I'm the Assistant to the Assistant Regional Manager. Ask me about hours, prices, memberships or Vanta Shine!"));
    var gx = el('button', 'paw-greet-x', '\u00d7'); gx.type = 'button'; gx.setAttribute('aria-label', 'Dismiss');
    greet.appendChild(gtxt); greet.appendChild(gx);

    var panel = el('div', 'paw-panel'); panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', C.name);
    var head = el('div', 'paw-head');
    var av = el('div', 'paw-avatar'); av.appendChild(mascotImg(''));
    var ttl = el('div', 'paw-title'); ttl.appendChild(el('strong', null, C.name)); ttl.appendChild(el('span', null, 'Official thumbs-up provider \u00b7 Pastime Auto Wash'));
    var xb = el('button', 'paw-x', '\u00d7'); xb.type = 'button'; xb.setAttribute('aria-label', 'Close chat');
    head.appendChild(av); head.appendChild(ttl); head.appendChild(xb);

    var msgs = el('div', 'paw-msgs'); msgs.setAttribute('aria-live', 'polite');
    var chips = el('div', 'paw-chips');
    var CHIPS = [
      { id: 'hours', label: 'Hours', q: 'What are your hours?' },
      { id: 'prices', label: 'Prices', q: 'What are your wash prices?' },
      { id: 'members', label: 'Memberships', q: 'Tell me about unlimited memberships.' },
      { id: 'gift', label: 'Gift cards', q: 'How do I get a gift card?' },
      { id: 'vanta', label: 'Vanta Shine', q: 'Tell me about Vanta Shine!' },
      { id: 'cancel', label: 'Cancel membership', q: 'I want to cancel my membership.', warn: true }
    ];
    CHIPS.forEach(function (c) {
      var b = el('button', 'paw-chip' + (c.warn ? ' paw-warn' : ''), c.label); b.type = 'button';
      b.addEventListener('click', function () { send(c.q, c.id); }); chips.appendChild(b);
    });

    var foot = el('div', 'paw-foot'); var form = el('form', 'paw-inputrow'); form.setAttribute('autocomplete', 'off');
    var input = el('input', 'paw-input'); input.type = 'text'; input.maxLength = MAX_LEN; input.placeholder = 'Type your question\u2026'; input.setAttribute('aria-label', 'Your message');
    var sb = el('button', 'paw-send'); sb.type = 'submit'; sb.setAttribute('aria-label', 'Send');
    sb.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/></svg>';
    form.appendChild(input); form.appendChild(sb);
    foot.appendChild(form);
    foot.appendChild(el('div', 'paw-note', 'AI helper \u2013 can make mistakes. Never share full card numbers or passwords.'));

    panel.appendChild(head); panel.appendChild(msgs); panel.appendChild(chips); panel.appendChild(foot);
    root.appendChild(greet); root.appendChild(launcher); root.appendChild(panel);

    // ---------- rendering ----------
    function linkify(container, text) {
      var re = /(https?:\/\/[^\s<>]+[^\s<>.,;:!?)]|[\w.+-]+@[\w-]+\.[\w.-]+[A-Za-z])/g, last = 0, m;
      while ((m = re.exec(text))) {
        if (m.index > last) container.appendChild(document.createTextNode(text.slice(last, m.index)));
        var s = m[0], a = document.createElement('a');
        if (s.indexOf('@') > -1 && !/^https?:/.test(s)) { a.href = 'mailto:' + s; }
        else {
          // only link http(s) to hosts we mention
          if (!/^https:\/\/(buyawash\.com|pastime\.mywashaccount\.com|maps\.google\.com|pastimeautowash\.com)(\/|\?|$)/.test(s)) { container.appendChild(document.createTextNode(s)); last = m.index + s.length; continue; }
          a.href = s; a.target = '_blank'; a.rel = 'noopener';
        }
        a.textContent = s; container.appendChild(a); last = m.index + s.length;
      }
      if (last < text.length) container.appendChild(document.createTextNode(text.slice(last)));
    }
    function scroll() { msgs.scrollTop = msgs.scrollHeight; }
    function addBot(text, node) {
      var row = el('div', 'paw-row paw-bot'); var mini = el('div', 'paw-mini'); mini.appendChild(mascotImg('')); row.appendChild(mini);
      if (node) { node.style.flex = '1'; row.appendChild(node); }
      else { var b = el('div', 'paw-bubble'); linkify(b, text); row.appendChild(b); }
      msgs.appendChild(row); scroll(); return row;
    }
    function addUser(text) { var row = el('div', 'paw-row paw-user'); row.appendChild(el('div', 'paw-bubble', text)); msgs.appendChild(row); scroll(); }
    function typing() { var b = el('div', 'paw-bubble paw-typing'); b.setAttribute('aria-label', 'Assistant is typing'); b.innerHTML = '<i></i><i></i><i></i>'; var row = addBot('', b); row.firstChild.nextSibling.style.flex = '0 0 auto'; return row; }
    function save() { try { sessionStorage.setItem('paw_hist', JSON.stringify(history.slice(-10))); } catch (e) { } }

    // ---------- local fallbacks (used only when the API is unreachable) ----------
    function money(n) { return '$' + n; }
    function local(id) {
      var w = P.washes || [];
      if (id === 'hours') return 'The Express Tunnel (2610 Olive Hwy) is open ' + (P.tunnelHours || 'Mon\u2013Sat 8am\u20135pm \u2022 Sun 9am\u20135pm').replace(/\u2022/g, '\u00b7') + ', weather permitting. We are closed Christmas, New Year\'s, Memorial Day, Labor Day and Thanksgiving. The 5th Ave self-service bay is temporarily closed \u2013 check back for updates!';
      if (id === 'prices' && w.length) return 'Single wash / unlimited monthly:\n' + w.map(function (x) { return '- ' + x.name + ': ' + money(x.single) + ' / ' + money(x.monthly) + ' a month'; }).join('\n') + '\nEvery wash includes free vacuums!';
      if (id === 'members' && w.length) return 'Unlimited plans: ' + w.map(function (x) { return x.name + ' ' + money(x.monthly) + '/mo'; }).join(', ') + '. Buy or manage a plan at ' + C.storeUrl + '. No contracts.';
      if (id === 'gift') return 'Gift cards are available at our online store: ' + C.storeUrl;
      if (id === 'vanta') return 'Vanta Shine is the ceramic sealant in Mike\'s Ultimate Special \u2013 big shine and a protective coating that helps water bead up and helps guard your paint from sun, dirt and the elements. Ask the crew about it at 2610 Olive Hwy!';
      return null;
    }
    function offline() { return 'Uh-oh, my line to headquarters is down! Please email ' + C.supportEmail + ' or stop by 2610 Olive Hwy and the crew will take care of you.'; }

    // ---------- cancel form ----------
    function mailtoFor(d) {
      var body = 'Please cancel my Pastime Auto Wash membership.\n\nFirst name on plan: ' + d.firstName + '\nLast name on plan: ' + d.lastName + '\nLast 4 of card on file: ' + d.last4 + '\nWindow tag barcode: ' + (d.barcode || '(not provided)') + '\n';
      return 'mailto:' + C.supportEmail + '?subject=' + encodeURIComponent('[HIGH PRIORITY] Cancellation request - ' + d.firstName + ' ' + d.lastName) + '&body=' + encodeURIComponent(body);
    }
    function showCancelForm() {
      if (msgs.querySelector('.paw-form')) { scroll(); return; }
      var f = el('form', 'paw-form'); f.noValidate = true;
      f.appendChild(el('h4', null, 'Cancellation request'));
      function field(label, name, attrs, hint, cls) {
        var d = el('div', cls || ''); var l = el('label', null, label); var i = el('input'); i.name = name; i.id = 'paw-' + name; l.htmlFor = i.id;
        Object.keys(attrs || {}).forEach(function (k) { i.setAttribute(k, attrs[k]); });
        d.appendChild(l); d.appendChild(i); if (hint) d.appendChild(el('small', null, hint)); return d;
      }
      var r = el('div', 'paw-row2');
      r.appendChild(field('First name on plan', 'firstName', { maxlength: 60, autocomplete: 'off', required: '' }));
      r.appendChild(field('Last name on plan', 'lastName', { maxlength: 60, autocomplete: 'off', required: '' }));
      f.appendChild(r);
      f.appendChild(field('Last 4 digits of card on file', 'last4', { maxlength: 4, inputmode: 'numeric', pattern: '[0-9]*', autocomplete: 'off', required: '' }, 'Only the last 4 \u2013 never the full card number.'));
      f.appendChild(field('Barcode from the tag in your window (optional)', 'barcode', { maxlength: 40, autocomplete: 'off' }, 'Skip it if you do not have it handy.'));
      var err = el('div', 'paw-err'); err.setAttribute('role', 'alert'); f.appendChild(err);
      var act = el('div', 'paw-actions'); var go = el('button', 'paw-btn', 'Send request'); go.type = 'submit';
      var no = el('button', 'paw-btn paw-alt', 'Never mind'); no.type = 'button'; act.appendChild(go); act.appendChild(no); f.appendChild(act);
      var row = addBot('', f);
      row.querySelector('input').focus && setTimeout(function () { try { row.querySelector('input').focus({ preventScroll: true }); } catch (e) { } }, 50);
      no.addEventListener('click', function () { row.remove(); addBot('No problem \u2013 your membership stays right where it is. Anything else I can help with?'); });
      f.addEventListener('submit', function (ev) {
        ev.preventDefault(); err.textContent = '';
        var d = { firstName: f.firstName.value.trim(), lastName: f.lastName.value.trim(), last4: f.last4.value.trim(), barcode: f.barcode.value.trim() };
        if (!d.firstName || !d.lastName) { err.textContent = 'Please enter the first and last name on the plan.'; return; }
        if (!/^\d{4}$/.test(d.last4)) { err.textContent = 'Last 4 must be exactly 4 digits (numbers only).'; return; }
        if (d.barcode && !/^[A-Za-z0-9\- ]{3,40}$/.test(d.barcode)) { err.textContent = 'Barcode should be letters and numbers only.'; return; }
        go.disabled = true; go.textContent = 'Sending\u2026';
        post('/cancel', d).then(function (res) {
          row.remove();
          var node = el('div', 'paw-bubble'); linkify(node, res.message || 'Request received.');
          if (res.mode === 'mailto' && /^mailto:/.test(res.mailto || '') && res.mailto.indexOf('mailto:' + C.supportEmail) === 0) {
            var a = el('a', 'paw-btn paw-gold', 'Email my details to ' + C.supportEmail); a.href = mailtoFor(d); node.appendChild(document.createElement('br')); node.appendChild(a);
          }
          addBot('', node);
        }).catch(function (e) {
          if (e && e.validation) { go.disabled = false; go.textContent = 'Send request'; err.textContent = e.message; return; }
          row.remove();
          var node = el('div', 'paw-bubble');
          node.appendChild(document.createTextNode('My line to headquarters is down, so here is a ready-to-send email instead. Cancellations can take up to 5 days, but we do our best to go as fast as possible.'));
          var a = el('a', 'paw-btn paw-gold', 'Email my details to ' + C.supportEmail); a.href = mailtoFor(d); node.appendChild(document.createElement('br')); node.appendChild(a);
          addBot('', node);
        });
      });
    }

    // ---------- network ----------
    function post(path, payload) {
      if (!C.apiUrl) return Promise.reject(new Error('no api'));
      var ctl = ('AbortController' in window) ? new AbortController() : null;
      var t = setTimeout(function () { ctl && ctl.abort(); }, 25000);
      return fetch(C.apiUrl.replace(/\/$/, '') + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: ctl ? ctl.signal : undefined })
        .then(function (r) { clearTimeout(t); return r.json().catch(function () { return {}; }).then(function (j) { if (r.status === 400 && j && j.error === 'validation') { var e = new Error(j.message); e.validation = true; throw e; } if (!r.ok && !j.reply) throw new Error('http ' + r.status); return j; }); })
        .catch(function (e) { clearTimeout(t); throw e; });
    }

    function send(text, chipId) {
      text = (text || '').trim(); if (!text || busy) return;
      if (CARD_RE.test(text)) { addUser('(message not sent)'); addBot("Whoa, that looks like a card number! Please don't share card numbers in chat \u2013 I can't use them and don't want them. For cancellations I only need the last 4 digits."); input.value = ''; return; }
      addUser(text); input.value = ''; busy = true; sb.disabled = true;
      history.push({ role: 'user', content: text }); save();
      var tp = typing(), started = Date.now();
      post('/chat', { messages: history.slice(-8) }).then(function (res) {
        var wait = Math.max(0, 600 - (Date.now() - started));
        setTimeout(function () {
          tp.remove();
          var reply = (res && res.reply) || offline();
          addBot(reply); history.push({ role: 'assistant', content: reply }); save();
          if (res && res.action === 'cancel_form') showCancelForm();
          done();
        }, wait);
      }).catch(function () {
        setTimeout(function () {
          tp.remove();
          if (chipId === 'cancel') { addBot('Sorry to see you go! Cancellations can take up to 5 days, but we do our best to go as fast as possible. Fill this in and I\'ll prep an email for you.'); showCancelForm(); }
          else { addBot(local(chipId) || offline()); }
          history.pop(); save(); done();
        }, 500);
      });
      function done() { busy = false; sb.disabled = false; if (opened) { try { input.focus({ preventScroll: true }); } catch (e) { } } }
    }

    // ---------- open / close ----------
    function open() {
      opened = true; root.classList.add('paw-open'); greet.classList.remove('paw-show'); launcher.classList.remove('paw-unread');
      try { sessionStorage.setItem('paw_greeted', '1'); } catch (e) { }
      if (!msgs.children.length) {
        addBot("Hi, I'm the Assistant to the Assistant Regional Manager! \ud83d\udc4d I can help with hours, prices, memberships, gift cards and cancellations. What can I do for you?");
        history.forEach(function (m) { }); // history kept for model context only
      }
      setTimeout(function () { try { input.focus({ preventScroll: true }); } catch (e) { } }, 60); scroll();
    }
    function close() { opened = false; root.classList.remove('paw-open'); try { launcher.focus({ preventScroll: true }); } catch (e) { } }
    launcher.addEventListener('click', open); xb.addEventListener('click', close);
    greet.addEventListener('click', function (e) { if (e.target === gx) { greet.classList.remove('paw-show'); try { sessionStorage.setItem('paw_greeted', '1'); } catch (x) { } } else open(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && opened) close(); });
    form.addEventListener('submit', function (e) { e.preventDefault(); send(input.value); });

    // ---------- life: bounce + greeting ----------
    function bounce() { if (opened || reduce) return; launcher.classList.remove('paw-bounce'); void launcher.offsetWidth; launcher.classList.add('paw-bounce'); }
    function start() {
      document.body.appendChild(root);
      var greeted = false; try { greeted = sessionStorage.getItem('paw_greeted') === '1'; } catch (e) { }
      setTimeout(bounce, 1500);
      setInterval(bounce, 14000);
      if (!greeted) {
        setTimeout(function () { if (!opened) { greet.classList.add('paw-show'); launcher.classList.add('paw-unread'); bounce(); } }, 3500);
        setTimeout(function () { greet.classList.remove('paw-show'); }, 16000);
      }
      window.PawChat = { open: open, close: close };
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  } catch (err) {
    if (window.console) console.warn('chat widget failed to start', err);
  }
})();
