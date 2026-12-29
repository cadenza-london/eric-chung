/* Christmas sale 2026: the XMAS2026 code is shown only after the visitor joins the mailing list.
   Used by the homepage pop-up, the trial booking page and the Video Feedback page.
   CadenzaXmasGate.mount(el, { source })  -> email form, or the code if this browser already joined
   CadenzaXmasGate.sheet({ source })      -> the same thing in a small pop-up sheet */
(function () {
  if (window.CadenzaXmasGate) return;
  var CODE = 'XMAS2026', KEY = 'cadenzaXmasEmail';
  var LIST = 'https://formspree.io/f/xpqydbyq';

  var css = '' +
    '.xg{font-family:"Jost",system-ui,sans-serif;text-align:left;color:#2b1d14}' +
    '.xg-lbl{display:block;font-size:14px;font-weight:500;margin:0 0 8px;color:#2b1d14}' +
    '.xg-row{display:flex;gap:8px}' +
    '.xg-in{flex:1;min-width:0;font:16px/1.2 "Jost",system-ui,sans-serif;padding:13px 14px;border:1.5px solid #d8c7a8;border-radius:14px;background:#fff;color:#2b1d14;outline:none}' +
    '.xg-in:focus{border-color:#7d1529;box-shadow:0 0 0 3px rgba(125,21,41,.12)}' +
    '.xg-go{flex:none;font:600 15px/1 "Jost",system-ui,sans-serif;padding:0 16px;border:0;border-radius:14px;background:linear-gradient(135deg,#a8243d,#7d1529);color:#fff;cursor:pointer;box-shadow:0 3px 0 #5a0f1e}' +
    '.xg-go:disabled{opacity:.7;cursor:default}' +
    '.xg-err{display:none;color:#a3322a;font-size:13px;margin:8px 0 0}' +
    '.xg-fine{font-size:12px;color:#7a6a58;margin:8px 0 0;line-height:1.4}' +
    '.xg-code{display:flex;align-items:center;justify-content:space-between;gap:10px;border:1.5px dashed #c9a34a;background:#fff;border-radius:14px;padding:10px 12px 10px 14px}' +
    '.xg-code small{display:block;font-size:12px;color:#7a6a58}' +
    '.xg-code b{display:block;font:600 22px/1.1 "Jost",system-ui,sans-serif;letter-spacing:.14em;color:#7d1529;user-select:all}' +
    '.xg-copy{flex:none;font:600 13px/1 "Jost",system-ui,sans-serif;padding:10px 14px;border-radius:99px;border:1.5px solid #7d1529;background:#fff;color:#7d1529;cursor:pointer}' +
    '.xg-ok{font-size:12.5px;color:#1f5a40;margin:8px 0 0}' +
    '#xg-ov{position:fixed;inset:0;background:rgba(30,20,14,.55);z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;padding:16px}' +
    '@media (min-width:560px){#xg-ov{align-items:center}}' +
    '#xg-sheet{position:relative;width:100%;max-width:380px;background:#f1ede1;border-radius:22px;padding:22px 18px 18px;box-shadow:0 24px 60px rgba(0,0,0,.3)}' +
    '#xg-sheet h3{font:400 29px/1.15 "Bagel Fat One","DM Serif Display",sans-serif;margin:0 0 6px;padding-right:36px;color:#7f1d2b;text-shadow:2px 2px 0 #f3bcc6}' +
    '#xg-sheet h3 em{font-style:normal}' +
    '#xg-sheet p.xg-sub{font-size:14px;color:#6e5a48;margin:0 0 14px}' +
    '#xg-x{position:absolute;top:10px;right:10px;width:34px;height:34px;border:0;border-radius:50%;background:#7f1d2b;color:#f1ede1;font-size:16px;cursor:pointer}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function saved() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function remember(email) { try { localStorage.setItem(KEY, email); } catch (e) {} }
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (res, rej) {
      var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? res() : rej(); } catch (e) { rej(e); } ta.remove();
    });
  }
  function timeout(p, ms) { return Promise.race([p, new Promise(function (_, rej) { setTimeout(function () { rej(new Error('timeout')); }, ms); })]); }

  function showCode(el, fresh) {
    el.innerHTML = '<div class="xg-code"><div><small>Your Christmas code</small><b>' + CODE + '</b></div><button class="xg-copy" type="button">Copy</button></div>' +
      (fresh ? '<p class="xg-ok">✓ You’re on our mailing list. Enter the code when you pay.</p>' : '<p class="xg-ok">Enter the code when you pay.</p>');
    var btn = el.querySelector('.xg-copy');
    btn.addEventListener('click', function () {
      copy(CODE).then(function () { btn.textContent = 'Copied ✓'; setTimeout(function () { btn.textContent = 'Copy'; }, 1800); })
        .catch(function () { btn.textContent = 'Hold to copy'; });
    });
    el.dispatchEvent(new CustomEvent('xg:unlocked', { bubbles: true }));
  }

  function mount(el, opts) {
    opts = opts || {};
    el.classList.add('xg');
    if (saved()) { showCode(el, false); return; }
    el.innerHTML = '<form novalidate><label class="xg-lbl" for="xg-in-' + (opts.id || 'a') + '">' + (opts.label || 'Enter your email to unwrap your code') + '</label>' +
      '<div class="xg-row"><input class="xg-in" id="xg-in-' + (opts.id || 'a') + '" type="email" inputmode="email" autocomplete="email" placeholder="Your email" required>' +
      '<button class="xg-go" type="submit">Get code</button></div>' +
      '<input type="text" name="_gotcha" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px;width:1px;height:1px" aria-hidden="true">' +
      '<p class="xg-err" role="alert"></p>' +
      '<p class="xg-fine">You’ll join the Cadenza London mailing list. No spam, unsubscribe any time.</p></form>';
    var f = el.querySelector('form'), inp = el.querySelector('.xg-in'), go = el.querySelector('.xg-go'), err = el.querySelector('.xg-err');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = inp.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = 'Please enter a valid email address.'; err.style.display = 'block'; inp.focus(); return; }
      if (f.querySelector('[name=_gotcha]').value) return;
      err.style.display = 'none'; go.disabled = true; go.textContent = 'Sending…';
      // straight into the Resend list (Formspree below stays as the backup and email alert)
      fetch('https://cadenza-mailing-list.jessiemovement.workers.dev/subscribe', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: '', email: email }) }).catch(function(){});
      timeout(fetch(LIST, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ email: email, offer: 'Christmas sale XMAS2026', _subject: 'New Mailing List Signup — Cadenza London (Christmas sale · ' + (opts.source || 'website') + ')' }) }), 15000)
        .then(function (r) { if (!r.ok) throw new Error('list'); remember(email); showCode(el, true); })
        .catch(function () {
          go.disabled = false; go.textContent = 'Get code';
          err.textContent = 'We couldn’t connect just now. Check your internet and try again, or email music@cadenza-london.com.'; err.style.display = 'block';
        });
    });
  }

  function sheet(opts) {
    opts = opts || {};
    var ov = document.createElement('div'); ov.id = 'xg-ov';
    ov.innerHTML = '<div id="xg-sheet" role="dialog" aria-modal="true" aria-label="Christmas code"><button id="xg-x" type="button" aria-label="Close">✕</button>' +
      '<h3>Unwrap <em>your gift</em></h3><p class="xg-sub">' + (opts.sub || 'Christmas sale until 5 January.') + '</p><div class="xg-box"></div></div>';
    document.body.appendChild(ov);
    function close() { ov.remove(); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(); }
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    ov.querySelector('#xg-x').addEventListener('click', close);
    document.addEventListener('keydown', esc);
    mount(ov.querySelector('.xg-box'), { source: opts.source, id: 'sheet' });
    var i = ov.querySelector('.xg-in'); if (i && !matchMedia('(pointer:coarse)').matches) i.focus();
    return ov;
  }

  window.CadenzaXmasGate = { mount: mount, sheet: sheet, unlocked: function () { return !!saved(); }, code: CODE };
})();
