/* भूगोल अध्ययन — टॉपिक-वार चित्र (diagrams + sketch maps) रेंडरर।
 * BHUGOL.FIGS[paper][topicIndex] = [चित्र, ...]। हर चित्र दो में से एक प्रकार का:
 *   1) आरेख:  {t:'हिंदी|English', w, h, d:'<SVG markup with {key} placeholders>', l:{key:'हिंदी|English'}, n:'टिप्पणी|Note'}
 *   2) मानचित्र: {t, geo:{b:[lon0,lon1,lat0,lat1], land:[[[lon,lat],...],...], lat:[graticule lats]}, items:[...], n}
 *      items का ढाँचा js/maps.js जैसा: {n, c, hi, en, at, areas, lines, dash, sq}
 * सब कुछ स्थिर डेटा है; कोई लाइब्रेरी या स्टोरेज नहीं। */
(function(D){
'use strict';
var NS = 'http://www.w3.org/2000/svg', uid = 0;
function pick(s, lang){ s = String(s); var i = s.indexOf('|'); return i < 0 ? s : lang === 'hi' ? s.slice(0, i) : s.slice(i + 1); }
function esc(s){ return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function el(tag, cls, kids){ var e = document.createElement(tag); if (cls) e.className = cls; (kids || []).forEach(function(c){ if (c != null) e.append(c); }); return e; }
function s(tag, at, kids){ var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); (kids || []).forEach(function(c){ e.append(c); }); return e; }

/* 1) आरेख: markup में {key} की जगह चुनी गई भाषा का लेबल; url(#A) की जगह इस चित्र का अपना तीर-चिह्न */
function diagram(f, lang){
  var id = 'ah' + (++uid), L = f.l || {};
  var body = f.d.replace(/\{(\w+)\}/g, function(m, k){ return L[k] != null ? esc(pick(L[k], lang)) : m; }).replace(/url\(#A\)/g, 'url(#' + id + ')');
  var svg = s('svg', {viewBox:'0 0 ' + f.w + ' ' + f.h, class:'dg', role:'img', 'aria-label':pick(f.t, lang)});
  svg.innerHTML = '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs>' + body;
  Array.prototype.forEach.call(svg.querySelectorAll('.ar'), function(a){ a.setAttribute('marker-end', 'url(#' + id + ')'); });
  Array.prototype.forEach.call(svg.querySelectorAll('.ar2'), function(a){ a.setAttribute('marker-start', 'url(#' + id + ')'); a.setAttribute('marker-end', 'url(#' + id + ')'); a.classList.add('ar'); });
  svg.style.maxWidth = (f.mw || f.w) + 'px';
  return svg;
}

/* 2) सांकेतिक मानचित्र: समदूरस्थ (equirectangular) प्रक्षेप, मध्य अक्षांश पर cos सुधार */
function geomap(f, lang){
  var g = f.geo, b = g.b, W = 480, mid = (b[2] + b[3]) / 2 * Math.PI / 180;
  var kx = W / (b[1] - b[0]), ky = kx / Math.cos(mid), H = Math.round((b[3] - b[2]) * ky);
  function X(p){ return ((p[0] - b[0]) * kx).toFixed(1); }
  function Y(p){ return ((b[3] - p[1]) * ky).toFixed(1); }
  function path(a, open){ return 'M' + a.map(function(p){ return X(p) + ' ' + Y(p); }).join('L') + (open ? '' : 'Z'); }
  var cid = 'gc' + (++uid), all = g.land.map(function(a){ return path(a); }).join('');
  var root = s('svg', {viewBox:'0 0 ' + W + ' ' + H, class:'imap gmap', role:'img', 'aria-label':pick(f.t, lang)});
  root.append(s('rect', {x:0, y:0, width:W, height:H, class:'sea'}));
  (g.lat || []).forEach(function(la){ root.append(s('path', {d:path([[b[0], la[0]], [b[1], la[0]]], true), class:'tropic'})); root.append(s('text', {x:W - 4, y:+Y([0, la[0]]) - 4, class:'glab', 'text-anchor':'end'}, [pick(la[1], lang)])); });
  root.append(s('defs', {}, [s('clipPath', {id:cid}, [s('path', {d:all})])]));
  root.append(s('path', {d:all, class:'land'}));
  var clip = s('g', {'clip-path':'url(#' + cid + ')'}); root.append(clip);
  (f.items || []).forEach(function(it){ (it.areas || []).forEach(function(a){ clip.append(s('path', {d:path(a), class:'area c' + it.c})); }); });
  root.append(s('path', {d:all, class:'edge'}));
  (f.items || []).forEach(function(it){ (it.lines || []).forEach(function(a){ root.append(s('path', {d:path(a, true), class:'ln c' + it.c + (it.dash ? ' dash' : '')})); }); });
  (f.items || []).forEach(function(it){ (it.at || []).forEach(function(p){
    var x = +X(p), y = +Y(p), m = s('g', {class:'mk c' + (it.c || 0)});
    m.append(it.sq ? s('rect', {x:x - 11, y:y - 11, width:22, height:22, rx:4, class:'dot'}) : s('circle', {cx:x, cy:y, r:11.5, class:'dot'}));
    var tx = s('text', {x:x, y:y + 5, 'text-anchor':'middle'}); tx.append(String(it.n)); m.append(tx);
    m.append(s('title', {}, [it[lang]])); root.append(m);
  }); });
  root.append(s('g', {class:'north'}, [s('path', {d:'M' + (W - 22) + ' 12l-7 22l7-5l7 5z'}), s('text', {x:W - 22, y:50, 'text-anchor':'middle'}, [lang === 'hi' ? 'उ' : 'N'])]));
  var ul = el('ul', 'lg');
  (f.items || []).forEach(function(it){
    var sw = el('span', 'sw c' + (it.c || 0) + (it.sq ? ' sq' : ''), [it.n != null ? String(it.n) : '']);
    ul.append(el('li', '', [sw, el('span', '', [it[lang]])]));
  });
  return [root, ul];
}

D.drawFigs = function(list, lang){
  return list.map(function(f){
    var fig = el('figure', 'map fig');
    fig.append(el('figcaption', '', [pick(f.t, lang)]));
    if (f.geo) geomap(f, lang).forEach(function(x){ fig.append(x); });
    else fig.append(diagram(f, lang));
    if (f.n) fig.append(el('p', 'mnote', [pick(f.n, lang)]));
    if (f.geo) fig.append(el('p', 'mnote', [lang === 'hi' ? 'सांकेतिक रेखा-मानचित्र, मापक के अनुसार नहीं; तटरेखा और सीमाएँ सरलीकृत हैं।' : 'Schematic sketch map, not to scale; coastlines and boundaries are simplified.']));
    return fig;
  });
};
})(window.BHUGOL = window.BHUGOL || {});
