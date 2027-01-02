/* भूगोल अध्ययन — टॉपिक नोट्स की PDF फ़ाइल, पूरी तरह ब्राउज़र के अंदर बनती है।
 * सुरक्षा: कोई बाहरी लाइब्रेरी, सर्वर, नेटवर्क अनुरोध, eval या innerHTML नहीं। पाठ DOM से केवल textContent के रूप में
 * पढ़ा जाता है; हिंदी सही आकार में आए, इसलिए पन्ने canvas पर ब्राउज़र के अपने text-engine से बनते हैं और फिर
 * JPEG चित्रों के रूप में एक छोटे, यहीं लिखे PDF-writer से जोड़े जाते हैं। फ़ाइल blob URL से उपयोगकर्ता के ही
 * कंप्यूटर में डाउनलोड होती है और URL तुरंत रद्द कर दिया जाता है। */
(function(D){
'use strict';
var PW = 1240, PH = 1754, M = 100, CW = PW - 2 * M;            /* A4, 150 dpi */
var BODY = '400 25px Mukta, "Nirmala UI", "Noto Sans Devanagari", sans-serif';
var BOLD = '700 25px Mukta, "Nirmala UI", "Noto Sans Devanagari", sans-serif';
var SMALL = '400 20px Mukta, "Nirmala UI", "Noto Sans Devanagari", sans-serif';
var TITLE = '400 40px "Tiro Devanagari Hindi", "Nirmala UI", Georgia, serif';
var LH = 40, SLH = 30, TLH = 54;

/* फ़ाइल-नाम: केवल सुरक्षित अक्षर; पथ, नियंत्रण-अक्षर और Windows के वर्जित चिह्न हटाए जाते हैं */
function safeName(s){
  s = String(s).replace(/[\u0000-\u001f\u007f<>:"\/\\|?*]+/g, ' ').replace(/\s+/g, ' ').replace(/^[\s.]+|[\s.]+$/g, '');
  return (s.slice(0, 80) || 'notes') + '.pdf';
}

/* शब्दों के आधार पर पंक्तियाँ; बहुत लंबा शब्द हो तो अक्षरों पर तोड़ा जाता है */
function wrap(ctx, text, maxW){
  var words = String(text).split(/\s+/).filter(Boolean), lines = [], cur = '';
  words.forEach(function(w){
    var tryL = cur ? cur + ' ' + w : w;
    if (ctx.measureText(tryL).width <= maxW){ cur = tryL; return; }
    if (cur) lines.push(cur);
    cur = w;
    while (ctx.measureText(cur).width > maxW && cur.length > 1){
      var k = cur.length - 1;
      while (k > 1 && ctx.measureText(cur.slice(0, k)).width > maxW) k--;
      lines.push(cur.slice(0, k)); cur = cur.slice(k);
    }
  });
  if (cur) lines.push(cur);
  return lines.length ? lines : [''];
}

/* SVG चित्र को स्वतंत्र छवि बनाना: CSS-classes की गणना की गई शैलियाँ inline कर दी जाती हैं (हल्की थीम में),
 * ताकि अलग छवि के रूप में भी रंग-रेखाएँ वही रहें */
var PROPS = ['fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin', 'opacity', 'fill-opacity', 'stroke-opacity',
  'font-size', 'font-weight', 'font-style', 'text-anchor', 'dominant-baseline', 'display', 'visibility'];
function svgSnapshot(svg){
  var root = document.documentElement, prev = root.getAttribute('data-theme');
  root.setAttribute('data-theme', 'light');
  try {
    var clone = svg.cloneNode(true), src = [svg].concat([].slice.call(svg.querySelectorAll('*'))), dst = [clone].concat([].slice.call(clone.querySelectorAll('*')));
    src.forEach(function(el, i){
      var cs = getComputedStyle(el), st = [];
      PROPS.forEach(function(p){ var v = cs.getPropertyValue(p); if (v) st.push(p + ':' + v); });
      st.push('font-family:Mukta,"Nirmala UI","Noto Sans Devanagari",system-ui,sans-serif');
      dst[i].removeAttribute('class');
      dst[i].setAttribute('style', st.join(';'));
    });
    var vb = svg.viewBox && svg.viewBox.baseVal && svg.viewBox.baseVal.width ? svg.viewBox.baseVal : svg.getBoundingClientRect();
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('width', vb.width); clone.setAttribute('height', vb.height);
    return {xml:new XMLSerializer().serializeToString(clone), w:vb.width, h:vb.height};
  } finally {
    if (prev == null) root.removeAttribute('data-theme'); else root.setAttribute('data-theme', prev);
  }
}
function svgUrl(xml){ return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml); }
function loadImg(src){
  return new Promise(function(res, rej){
    var im = new Image();
    im.onload = function(){ res(im); };
    im.onerror = function(){ rej(new Error('figure')); };
    im.src = src;
  });
}

/* पन्ने बनाने वाला */
function Pager(footer){
  this.pages = []; this.footer = footer; this.add();
}
Pager.prototype.add = function(){
  var cv = document.createElement('canvas'); cv.width = PW; cv.height = PH;
  var ctx = cv.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, PW, PH); ctx.textBaseline = 'alphabetic';
  this.pages.push(cv); this.ctx = ctx; this.y = M;
  ctx.font = SMALL; ctx.fillStyle = '#666';
  ctx.textAlign = 'left'; ctx.fillText(this.footer, M, PH - 50);
  ctx.textAlign = 'right'; ctx.fillText(String(this.pages.length), PW - M, PH - 50);
  ctx.textAlign = 'left';
  ctx.strokeStyle = '#ccc'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(M, PH - 78); ctx.lineTo(PW - M, PH - 78); ctx.stroke();
};
Pager.prototype.room = function(h){ if (this.y + h > PH - 100) this.add(); };
Pager.prototype.text = function(t, font, color, lh, indent, before){
  var ctx = this.ctx; ctx.font = font;
  var lines = wrap(ctx, t, CW - (indent || 0)), self = this;
  if (before) this.y += before;
  lines.forEach(function(ln){
    self.room(lh); ctx = self.ctx; ctx.font = font; ctx.fillStyle = color;
    self.y += lh; ctx.fillText(ln, M + (indent || 0), self.y - Math.round(lh * 0.28));
  });
};
/* तालिका की एक पंक्ति: बराबर चौड़े खाने */
Pager.prototype.row = function(cells, head){
  var w = CW / cells.length, pad = 10, f = (head ? '700' : '400') + ' 22px Mukta, "Nirmala UI", "Noto Sans Devanagari", sans-serif', self = this;
  this.ctx.font = f;
  var ls = cells.map(function(t){ return wrap(self.ctx, t, w - 2 * pad); }), ht = Math.max.apply(null, ls.map(function(x){ return x.length; })) * 32 + 16;
  if (head) this.y += 10;
  this.room(head ? ht + 80 : ht);
  var c = this.ctx, y = this.y; c.font = f; c.strokeStyle = '#999'; c.lineWidth = 1;
  ls.forEach(function(x, i){
    if (head){ c.fillStyle = '#e3eeec'; c.fillRect(M + i * w, y, w, ht); }
    c.strokeRect(M + i * w, y, w, ht); c.fillStyle = '#111';
    x.forEach(function(t, j){ c.fillText(t, M + i * w + pad, y + 8 + 32 * (j + 1) - 9); });
  });
  this.y += ht;
};
Pager.prototype.rule = function(){ this.y += 10; var c = this.ctx; c.strokeStyle = '#bbb'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(M, this.y); c.lineTo(PW - M, this.y); c.stroke(); this.y += 14; };
function fit(w, h){
  var s = Math.min(CW / w, 1.5), dw = w * s, dh = h * s, max = PH - 100 - M - 40;
  if (dh > max){ s = max / h; dw = w * s; dh = max; }
  return [dw, dh];
}
Pager.prototype.image = function(im, w, h){
  var z = fit(w, h), dw = z[0], dh = z[1];
  this.room(dh + 10); this.y += 6;
  this.ctx.drawImage(im, M + (CW - dw) / 2, this.y, dw, dh); this.y += dh + 6;
};

/* न्यूनतम PDF-writer: हर पन्ना एक JPEG चित्र (DCTDecode) */
function utf16hex(s){
  var h = 'FEFF';
  for (var i = 0; i < s.length; i++) h += ('000' + s.charCodeAt(i).toString(16).toUpperCase()).slice(-4);
  return '<' + h + '>';
}
function buildPdf(jpgs, title){
  var enc = new TextEncoder(), parts = [], len = 0, off = [];
  function put(x){ var b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); len += b.length; }
  function obj(n, body){ off[n] = len; put(n + ' 0 obj\n' + body + '\nendobj\n'); }
  var n = jpgs.length, kids = [], i, W = 595.28, H = 841.89;
  put('%PDF-1.4\n'); put(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));
  for (i = 0; i < n; i++) kids.push((4 + 3 * i) + ' 0 R');
  obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  obj(2, '<< /Type /Pages /Count ' + n + ' /Kids [' + kids.join(' ') + '] >>');
  obj(3, '<< /Title ' + utf16hex(title) + ' /Producer (Bhugol Adhyayan) /Creator (Bhugol Adhyayan) >>');
  for (i = 0; i < n; i++){
    var pg = 4 + 3 * i, ct = pg + 1, im = pg + 2, cs = 'q ' + W + ' 0 0 ' + H + ' 0 0 cm /Im0 Do Q';
    obj(pg, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + W + ' ' + H + '] /Resources << /XObject << /Im0 ' + im + ' 0 R >> >> /Contents ' + ct + ' 0 R >>');
    obj(ct, '<< /Length ' + cs.length + ' >>\nstream\n' + cs + '\nendstream');
    off[im] = len;
    put(im + ' 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + PW + ' /Height ' + PH + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpgs[i].length + ' >>\nstream\n');
    put(jpgs[i]); put('\nendstream\nendobj\n');
  }
  var total = 4 + 3 * n, xref = len, x = 'xref\n0 ' + total + '\n0000000000 65535 f \n';
  for (i = 1; i < total; i++) x += ('000000000' + off[i]).slice(-10) + ' 00000 n \n';
  put(x + 'trailer\n<< /Size ' + total + ' /Root 1 0 R /Info 3 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');
  return new Blob(parts, {type:'application/pdf'});
}
function toJpeg(cv){
  return new Promise(function(res, rej){
    cv.toBlob(function(b){ if (!b) return rej(new Error('jpeg')); b.arrayBuffer().then(function(a){ res(new Uint8Array(a)); }, rej); }, 'image/jpeg', 0.88);
  });
}

/* सार्वजनिक: D.topicPdf({title, article, footer}) → Promise; फ़ाइल डाउनलोड करवाता है */
D.topicPdf = function(o){
  var fonts = [BODY, BOLD, SMALL, TITLE].map(function(f){ return document.fonts && document.fonts.load ? document.fonts.load(f, 'अ A') : null; });
  return Promise.all(fonts).catch(function(){}).then(function(){
    /* 1) लेख से सामग्री (केवल पाठ और SVG) क्रम से */
    var items = [];
    [].forEach.call(o.article.children, function(el){
      if (el.classList.contains('topic-acts') || el.classList.contains('blk-acts') || el.tagName === 'BUTTON') return;
      /* वस्तुनिष्ठ प्रश्न: हर प्रश्न, उसके विकल्प (यदि दिखाए गए हों) और सही उत्तर */
      if (el.tagName === 'OL' && el.classList.contains('qa')){
        [].forEach.call(el.children, function(li, i){
          var q = li.querySelector('.qa-q'), a = li.querySelector('.qa-ans');
          var fig = li.querySelector('.qa-fig'), pre = li.querySelector('.qa-pass'), nt = li.querySelector('.qa-note');
          if (pre) items.push({k:'p', t:pre.textContent});
          items.push({k:'q', t:(i + 1) + '. ' + [q ? q.textContent : li.textContent].concat([].map.call(li.querySelectorAll('.mcq-opts li'), function(x){ return x.textContent; })).join(' ').replace(/\s+/g, ' ').trim(),
            a:a ? [].map.call(a.children.length ? a.children : [a], function(c){ return c.textContent; }).join(' ').replace(/\s+/g, ' ').trim() : ''});
          /* चित्र वाले प्रश्न (NET प्रश्नपत्र): चित्र प्रश्न के ठीक नीचे */
          if (fig) items.push({k:'pic', src:fig.src});
          if (nt) items.push({k:'note', t:nt.textContent});
        });
        return;
      }
      if (el.classList.contains('print-src')){ items.push({k:'src', t:el.textContent}); return; }
      /* संदर्भ-सूची: शीर्षक, फिर हर संदर्भ क्रमांक के साथ */
      if (el.classList.contains('refs')){
        var rh = el.querySelector('h4');
        if (rh) items.push({k:'cap', t:rh.textContent});
        [].forEach.call(el.querySelectorAll('li'), function(li, i){ items.push({k:'note', t:(i + 1) + '. ' + li.textContent}); });
        return;
      }
      if (el.tagName === 'P'){ items.push({k:'p', t:el.textContent}); return; }
      /* NET नोट्स: उपशीर्षक, सूची, तालिका */
      if (el.tagName === 'H4'){ items.push({k:'h', t:el.textContent}); return; }
      if (el.tagName === 'UL' || el.tagName === 'OL'){
        [].forEach.call(el.children, function(li, i){ items.push({k:'b', t:(el.tagName === 'OL' ? (i + 1) + '. ' : '• ') + li.textContent}); });
        return;
      }
      if (el.classList.contains('tbl')){
        [].forEach.call(el.querySelectorAll('tr'), function(tr, i){ items.push({k:'row', head:!i, c:[].map.call(tr.children, function(c){ return c.textContent; })}); });
        return;
      }
      if (el.tagName === 'FIGURE'){
        var cap = el.querySelector('figcaption');
        if (cap) items.push({k:'cap', t:cap.textContent});
        [].forEach.call(el.querySelectorAll('svg'), function(s){ items.push({k:'svg', s:svgSnapshot(s)}); });
        [].forEach.call(el.querySelectorAll('li'), function(li){
          var sw = li.querySelector('.sw'), num = sw ? sw.textContent.trim() : '', lab = (sw ? li.textContent.slice(sw.textContent.length) : li.textContent).replace(/\s+/g, ' ').trim();
          items.push({k:'li', t:(num ? num + '. ' : '• ') + lab});
        });
        [].forEach.call(el.querySelectorAll('p'), function(pp){ items.push({k:'note', t:pp.textContent}); });
      }
    });
    return Promise.all(items.map(function(it){ return it.k === 'svg' ? loadImg(svgUrl(it.s.xml)).then(function(im){ it.im = im; }) : it.k === 'pic' ? loadImg(it.src).then(function(im){ it.im = im; }) : null; })).then(function(){ return items; });
  }).then(function(items){
    /* 2) पन्ने */
    var P = new Pager(o.footer);
    P.text(o.title, TITLE, '#17545b', TLH);
    items.forEach(function(it, idx){
      if (it.k === 'src'){ P.text(it.t, SMALL, '#555', SLH, 0, 4); P.rule(); }
      else if (it.k === 'p'){
        var head = it.t.length < 90 && /[:：]\s*$/.test(it.t);
        P.text(it.t, head ? BOLD : BODY, '#111', LH, 0, head ? 14 : 8);
      }
      else if (it.k === 'h'){ P.room(LH * 3 + 22); P.text(it.t, BOLD, '#17545b', LH, 0, 20); }
      else if (it.k === 'b') P.text(it.t, BODY, '#111', LH, 24, 2);
      else if (it.k === 'row') P.row(it.c, it.head);
      else if (it.k === 'cap'){
        /* शीर्षक अपने चित्र के साथ ही रहे: चित्र जितनी जगह न हो तो नया पन्ना */
        var nx = items[idx + 1], need = LH * 2 + (nx && nx.k === 'svg' ? fit(nx.s.w, nx.s.h)[1] + 12 : LH * 2);
        P.room(need); P.text(it.t, BOLD, '#17545b', LH, 0, 22);
      }
      else if (it.k === 'svg') P.image(it.im, it.s.w, it.s.h);
      else if (it.k === 'pic') P.image(it.im, it.im.naturalWidth, it.im.naturalHeight);
      else if (it.k === 'q'){
        /* प्रश्न और उत्तर एक ही पन्ने पर रहें */
        P.ctx.font = BOLD; var ql = wrap(P.ctx, it.t, CW).length; P.ctx.font = BODY; var al = it.a ? wrap(P.ctx, it.a, CW - 30).length : 0;
        P.room(ql * LH + al * LH + 20);
        P.text(it.t, BOLD, '#111', LH, 0, 12);
        if (it.a) P.text(it.a, BODY, '#0b6b3a', LH, 30, 2);
      }
      else if (it.k === 'li') P.text(it.t, SMALL, '#222', SLH, 16);
      else if (it.k === 'note') P.text(it.t, SMALL, '#555', SLH, 0, 4);
    });
    return P.pages.reduce(function(pr, cv){ return pr.then(function(acc){ return toJpeg(cv).then(function(j){ cv.width = cv.height = 0; acc.push(j); return acc; }); }); }, Promise.resolve([]));
  }).then(function(jpgs){
    /* 3) फ़ाइल डाउनलोड */
    var blob = buildPdf(jpgs, o.title), url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = safeName(o.title); a.rel = 'noopener'; a.style.display = 'none';
    document.body.append(a); a.click(); a.remove();
    setTimeout(function(){ URL.revokeObjectURL(url); }, 4000);
    return {pages:jpgs.length, bytes:blob.size, name:a.download};
  });
};
D.safePdfName = safeName;
})(window.BHUGOL = window.BHUGOL || {});
