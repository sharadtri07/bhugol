/* भूगोल अध्ययन — रेखा-मानचित्र (sketch maps of India) रेंडरर।
 * BHUGOL.MAPS[paper][topicIndex] का डेटा लेकर SVG + सूची (legend) बनाता है। No libraries, no storage.
 * निर्देशांक [देशांतर, अक्षांश]; सीमा-रेखा सांकेतिक है, मापक के अनुसार नहीं। */
(function(D){
'use strict';
var NS = 'http://www.w3.org/2000/svg', uid = 0;
/* भारत की सरलीकृत बाह्य रेखा */
var OUT = [[68.2,23.65],[68.75,24.3],[70,24.2],[70.55,24.42],[71.05,24.4],[71.1,24.7],[70.8,25.3],[70.6,25.75],[70.1,26],[70.15,26.5],[69.5,26.8],[69.6,27.2],[70.1,27.7],[70.5,28],[71,27.85],[71.9,27.95],[72.4,28.75],[72.95,29.05],[73.4,29.95],[73.95,30.3],[74.5,30.95],[74.6,31.3],[74.55,31.8],[75.25,32.15],[75.3,32.35],[74.7,32.5],[74.6,32.85],[74.1,32.85],[73.65,33.15],[73.6,33.7],[73.4,34.3],[73.75,34.75],[73.95,35.1],[73.1,35.55],[72.6,35.95],[73,36.5],[73.9,36.75],[74.6,37.05],[75.3,36.95],[76,36.75],[76.6,36.35],[77.2,36],[77.9,35.6],[78.4,35.75],[79.2,35.95],[80.2,35.55],[80.1,34.9],[79.6,34.4],[78.95,34.1],[78.85,33.5],[79.2,33],[79.45,32.6],[78.8,32.4],[78.6,31.9],[78.8,31.35],[79.4,31.05],[80.2,30.6],[81,30.25],[80.6,29.9],[80.3,29.4],[80.1,28.9],[80.6,28.65],[81.3,28.3],[82,27.95],[82.7,27.6],[83.35,27.35],[84.1,27.5],[84.7,27.1],[85.2,26.8],[86,26.6],[86.8,26.42],[87.5,26.4],[88.1,26.45],[88.05,27.1],[88.15,27.9],[88.65,28.1],[88.85,27.4],[88.8,27.1],[89.1,26.85],[89.8,26.72],[90.5,26.85],[91.3,26.8],[92.05,26.9],[92.05,27.4],[91.65,27.8],[92.4,27.95],[93.2,28.5],[94.2,29.05],[95.2,29.15],[96.1,29.4],[96.5,28.9],[97.3,28.3],[97.3,27.9],[96.9,27.6],[97,27.15],[96.1,27.2],[95.2,26.6],[95,25.9],[94.6,25.2],[94.3,24.3],[94.1,23.9],[93.4,24.05],[93.35,23.1],[93.15,22.2],[92.65,21.98],[92.5,22.8],[92.3,23.6],[91.95,23.5],[91.6,22.98],[91.3,23.15],[91.2,23.75],[91.65,24.15],[92.1,24.4],[92.4,25.02],[91.6,25.15],[90.6,25.15],[89.85,25.3],[89.8,25.95],[89.2,26.35],[88.5,26.4],[88.4,26.1],[88.3,25.7],[88.95,25.2],[88.3,24.85],[88.1,24.5],[88.7,24.2],[88.6,23.6],[88.9,23.2],[88.95,22.4],[89.05,21.7],[88.2,21.6],[87.5,21.6],[86.95,21.2],[87,20.7],[86.6,20.1],[85.8,19.75],[85.1,19.3],[84.1,18.3],[83.3,17.7],[82.3,16.85],[82.2,16.5],[81.3,16.1],[80.7,15.75],[80.25,15.6],[80.05,15],[80.1,14.2],[80.25,13.3],[80.15,12.5],[79.85,11.8],[79.85,10.4],[79.3,10.2],[79,9.6],[78.9,9.35],[78.3,9],[78.1,8.5],[77.6,8.08],[77.1,8.3],[76.6,8.85],[76.3,9.7],[76,10.5],[75.7,11.4],[75.2,12],[74.85,12.8],[74.6,13.6],[74.4,14.4],[73.95,15.2],[73.5,16.2],[73.2,17.2],[72.95,18.3],[72.8,19.2],[72.75,20.2],[72.75,21],[72.6,21.7],[72.4,22.2],[72.15,21.8],[72.1,21.2],[71.3,20.85],[70.8,20.7],[70.2,21],[69.4,21.8],[69,22.3],[69.9,22.5],[70.4,22.9],[69.7,22.8],[69,22.85],[68.5,23.2]];
var ISL = [[[92.75,13.5],[93,13.4],[92.95,12.4],[92.7,11.6],[92.5,11.7],[92.7,12.8]],[[93.7,7.3],[93.95,7.2],[93.85,6.8],[93.65,7]],[[72.6,11.2],[72.75,11.1],[72.65,10.9]],[[72.95,10.2],[73.1,10.1],[73,9.95]]];
function X(p){ return ((p[0] - 67.3) * 19.4).toFixed(1); }
function Y(p){ return ((37.8 - p[1]) * 21).toFixed(1); }
function path(a, open){ return 'M' + a.map(function(p){ return X(p) + ' ' + Y(p); }).join('L') + (open ? '' : 'Z'); }
function s(tag, at, kids){ var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); (kids || []).forEach(function(c){ e.append(c); }); return e; }
function el(tag, cls, kids){ var e = document.createElement(tag); if (cls) e.className = cls; (kids || []).forEach(function(c){ e.append(c); }); return e; }
function mark(at, it, sq){
  var g = s('g', {class:'mk c' + (it.c || 0)}), x = +X(at), y = +Y(at);
  if (sq) g.append(s('rect', {x:x - 12, y:y - 12, width:24, height:24, rx:4, class:'dot'}));
  else g.append(s('circle', {cx:x, cy:y, r:13, class:'dot'}));
  var tx = s('text', {x:x, y:y + 6, 'text-anchor':'middle'}); tx.append(String(it.n)); g.append(tx);
  return g;
}
function svg(m, lang){
  var id = 'in' + (++uid), root = s('svg', {viewBox:'0 0 605 668', class:'imap', role:'img', 'aria-label':m.title[lang]});
  root.append(s('defs', {}, [s('clipPath', {id:id}, [s('path', {d:path(OUT) + ISL.map(function(i){ return path(i); }).join('')})])]));
  root.append(s('path', {d:path(OUT) + ISL.map(function(i){ return path(i); }).join(''), class:'land' + (m.base ? ' c' + m.base : '')}));
  var clip = s('g', {'clip-path':'url(#' + id + ')'}); root.append(clip);
  (m.cells || []).forEach(function(c){ clip.append(s('rect', {x:X([c[0] - .5, 0]), y:Y([0, c[1] + .5]), width:19.6, height:21.2, class:'q' + c[2]})); });
  (m.items || []).forEach(function(it){
    (it.areas || []).forEach(function(a){ clip.append(s('path', {d:path(a), class:'area c' + it.c})); });
  });
  root.append(s('path', {d:path(OUT) + ISL.map(function(i){ return path(i); }).join(''), class:'edge'}));
  root.append(s('path', {d:path([[68.6,23.45],[88.75,23.45]], true), class:'tropic'}));
  (m.items || []).forEach(function(it){
    (it.lines || []).forEach(function(a){ root.append(s('path', {d:path(a, true), class:'ln c' + it.c + (it.dash ? ' dash' : '')})); });
    if (it.ring) (it.at || []).forEach(function(p){ root.append(s('circle', {cx:X(p), cy:Y(p), r:it.ring, class:'ring c' + it.c})); });
  });
  (m.items || []).forEach(function(it){ (it.at || []).forEach(function(p){ var g = mark(p, it, it.sq); g.append(s('title', {}, [it[lang]])); root.append(g); }); });
  var n = s('g', {class:'north'}, [s('path', {d:'M570 20L562 46L570 40L578 46Z'}), s('text', {x:570, y:66, 'text-anchor':'middle'}, [lang === 'hi' ? 'उ' : 'N'])]);
  root.append(n);
  var tl = s('text', {x:20, y:+Y([0, 23.45]) - 6, class:'tiny', 'text-anchor':'start'}, [lang === 'hi' ? '' : '']); root.append(tl);
  return root;
}
D.drawMap = function(m, lang){
  var fig = el('figure', 'map');
  fig.append(el('figcaption', '', [m.title[lang]]));
  var wrap = el('div', m.panels ? 'panels' : 'one');
  (m.panels || [m]).forEach(function(p){
    var b = el('div', 'panel');
    if (m.panels) b.append(el('p', 'ptt', [p.title[lang]]));
    b.append(svg(p, lang));
    var ul = el('ul', 'lg');
    (p.items || []).forEach(function(it){
      var sw = el('span', 'sw c' + (it.c || 0) + (it.sq ? ' sq' : '') + (it.lines && !it.at ? ' lnk' : ''), [it.n != null ? String(it.n) : '']);
      ul.append(el('li', '', [sw, el('span', '', [it[lang]])]));
    });
    (p.scale || []).forEach(function(x, i){ ul.append(el('li', '', [el('span', 'sw q' + i, []), el('span', '', [x[lang]])])); });
    b.append(ul); wrap.append(b);
  });
  fig.append(wrap);
  if (m.note) fig.append(el('p', 'mnote', [m.note[lang]]));
  fig.append(el('p', 'mnote', [lang === 'hi' ? 'सांकेतिक रेखा-मानचित्र, मापक के अनुसार नहीं। सीमाएँ अनुमानित हैं। बीच की टूटी रेखा: कर्क रेखा।' : 'Schematic sketch map, not to scale. Boundaries are approximate. Broken line across the middle: Tropic of Cancer.']));
  return fig;
};
D.mapOutline = OUT;
})(window.BHUGOL = window.BHUGOL || {});
