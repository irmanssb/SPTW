/* Shorefield SPTW - shared page code (v2) */
function $(id) { return document.getElementById(id); }
function escH(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]; }); }
function lsGet(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function waButtons(list) { return (list || []).map(function (w) { return '<a class="wa" target="_blank" href="' + escH(w.url) + '">💬 WhatsApp ' + escH(w.name) + '</a>'; }).join(''); }

/* call the Google Apps Script back end: run('apiX', arg...).then(...) */
function run(fn) {
  var args = Array.prototype.slice.call(arguments, 1);
  return fetch(SPTW_API, {method: 'POST', body: JSON.stringify({fn: fn, args: args})})
    .then(function (r) { if (!r.ok) throw new Error('Server error ' + r.status); return r.json(); })
    .then(function (x) { if (!x.ok) throw new Error(x.error || 'Server error'); return x.r; });
}

/* Finger signature pad: Pad(canvas) -> {empty(), clear(), png(), setImage(url)} */
function Pad(cv) {
  var ctx, drawn = false, last = null;
  function size() {
    var r = cv.getBoundingClientRect(), k = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    cv.width = Math.round(r.width * k); cv.height = Math.round(r.height * k);
    ctx = cv.getContext('2d'); ctx.scale(k, k); ctx.lineWidth = 2.2; ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = '#0b2a6f'; drawn = false;
  }
  function pt(e) { var r = cv.getBoundingClientRect(); return {x: e.clientX - r.left, y: e.clientY - r.top}; }
  cv.addEventListener('pointerdown', function (e) { e.preventDefault(); cv.setPointerCapture(e.pointerId); last = pt(e); ctx.beginPath(); ctx.arc(last.x, last.y, 1, 0, 7); ctx.fillStyle = '#0b2a6f'; ctx.fill(); drawn = true; });
  cv.addEventListener('pointermove', function (e) { if (!last) return; e.preventDefault(); var p = pt(e); ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke(); last = p; drawn = true; });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (t) { cv.addEventListener(t, function () { last = null; }); });
  size();
  return {
    empty: function () { return !drawn; }, clear: size, png: function () { return cv.toDataURL('image/png'); },
    setImage: function (url) {
      return new Promise(function (res, rej) {
        var im = new Image();
        im.onload = function () {
          size(); var r = cv.getBoundingClientRect(), sc = Math.min(r.width / im.width, r.height / im.height, 1), w = im.width * sc, h = im.height * sc;
          ctx.drawImage(im, (r.width - w) / 2, (r.height - h) / 2, w, h); drawn = true; res();
        };
        im.onerror = function () { rej(new Error('Not an image')); }; im.src = url;
      });
    }
  };
}
function readImg(file) { return new Promise(function (res, rej) { var r = new FileReader(); r.onload = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; r.readAsDataURL(file); }); }

/* Signature box: draw with a finger, upload an image (e.g. exported from Adobe), or use a saved signature.
   w = SigWidget(el, {saveLabel}); w.setSaved(imgUrl, text); w.noSaved(); w.get() -> {useSaved, sig, save} */
function SigWidget(el, o) {
  o = o || {};
  el.innerHTML = '<div class="sw-saved hide"><div class="row"><img class="sigprev hide" alt="saved signature"><span class="muted sw-txt"></span><span class="sp"></span><button type="button" class="sw-new">Sign again</button></div></div>' +
    '<div class="sw-pad"><canvas class="pad"></canvas><div class="row" style="margin-top:6px"><label class="ckl"><input type="checkbox" class="sw-save" checked> <span class="sw-sl"></span></label>' +
    '<span class="sp"></span><label class="btn">Upload<input type="file" accept="image/*" hidden class="sw-up"></label><button type="button" class="sw-clr">Clear</button></div>' +
    '<div class="muted" style="font-size:12px;margin-top:4px">Sign with your finger inside the box, or Upload an image of your signature (PNG/JPG, e.g. from Adobe Fill &amp; Sign).</div></div>';
  var q = function (s) { return el.querySelector(s); }, pad = Pad(q('canvas')), useSaved = false;
  q('.sw-sl').textContent = o.saveLabel || 'Save my signature for next time';
  function show(saved) { useSaved = !!saved; q('.sw-saved').classList.toggle('hide', !saved); q('.sw-pad').classList.toggle('hide', !!saved); if (!saved) pad.clear(); }
  q('.sw-new').onclick = function () { show(false); };
  q('.sw-clr').onclick = function () { pad.clear(); };
  q('.sw-up').onchange = function (e) { var f = e.target.files[0]; e.target.value = ''; if (f) readImg(f).then(pad.setImage).catch(function () { alert('That file is not an image.'); }); };
  return {
    setSaved: function (url, txt) { var im = q('.sigprev'); if (url) { im.src = url; im.classList.remove('hide'); } else im.classList.add('hide'); q('.sw-txt').textContent = txt || ''; show(true); },
    noSaved: function () { show(false); },
    get: function () { return {useSaved: useSaved, sig: useSaved || pad.empty() ? '' : pad.png(), save: !useSaved && q('.sw-save').checked}; }
  };
}
