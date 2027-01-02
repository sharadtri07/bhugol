/*!
 * भूगोल अध्ययन | Geography Study
 * Created by Dr. Sharad Tripathi, Assistant Professor, Department of Geography,
 * SDM PG College, Doiwala, Dehradun
 *
 * Fully static single-page app: hash routing (#home, #paper-<id>, #quiz),
 * no backend, no localStorage/cookies. All state lives in memory for the visit.
 * Data comes from js/data/*.js, which set window.BHUGOL.*
 */
(function(){
'use strict';
var D = window.BHUGOL || {};
if (!D.DATA || !D.T || !D.SYL || !D.TOPICS || !D.EXTRA){
  document.getElementById('app').textContent = 'Data files failed to load. / डेटा फ़ाइलें लोड नहीं हो सकीं।';
  return;
}
var DATA = D.DATA, T = D.T, SYL = D.SYL, TOPICS = D.TOPICS, EXTRA = D.EXTRA;
var SEEN = new Set(); // question ids shown this visit (memory only)

var B = DATA, byId = {}, total = 0;
var PLACE = {};
SYL.levels.forEach(function(L){ L.sems.forEach(function(sm){ sm.p.forEach(function(x){ (PLACE[x[0]] = PLACE[x[0]] || []).push({lv:L, sem:sm.n, sm:sm, type:x[1]}); }); }); });
B.forEach(function(b){ if (EXTRA[b.id]) b.q = b.q.concat(EXTRA[b.id]); });
Object.keys(EXTRA).forEach(function(k){ if (!B.some(function(b){ return b.id === k; })) B.push({id:k, hi:'', en:'', notes:{hi:[], en:[]}, q:EXTRA[k]}); });
B.forEach(function(b){ byId[b.id] = b; total += b.q.length; });
var CONTENT = {pg:'physical', geo:'geomorph', cli:'climate', oce:'ocean', hum:'human', pop:'population', set:'settlement', tho:'thought', ind:'india', urbm:'urb'};
Object.keys(SYL.papers).forEach(function(p){ if (!CONTENT[p] && byId[p]) CONTENT[p] = p; });
var PAPER_OF = {}; Object.keys(CONTENT).forEach(function(p){ PAPER_OF[CONTENT[p]] = p; var b = byId[CONTENT[p]]; if (b){ b.hi = SYL.papers[p].hi; b.en = SYL.papers[p].en; } });
function semName(sm){ return sm.name ? sm.name[lang] : t().sem + ' ' + sm.n; }
function contentOf(pid){ return CONTENT[pid] ? byId[CONTENT[pid]] : null; }
var ORDER = []; SYL.levels.forEach(function(L){ L.sems.forEach(function(sm){ sm.p.forEach(function(x){ if (ORDER.indexOf(x[0]) < 0) ORDER.push(x[0]); }); }); });
var lang = 'hi';
var quiz = null;
var curLv = 'ba';
var app = document.getElementById('app');
var KEYS = { hi:['क','ख','ग','घ'], en:['A','B','C','D'] };

function t(){ return T[lang]; }
function h(tag, attrs){
  var el = document.createElement(tag), kids = Array.prototype.slice.call(arguments, 2);
  if (attrs) Object.keys(attrs).forEach(function(k){
    var v = attrs[k];
    if (k === 'class') el.className = v;
    else if (k.slice(0,2) === 'on') el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v);
  });
  (function add(list){ list.forEach(function(c){
    if (c == null || c === false) return;
    if (Array.isArray(c)) return add(c);
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }); })(kids);
  return el;
}
function put(){ var f = h('div', null, Array.prototype.slice.call(arguments)); while (f.firstChild) app.append(f.firstChild); }
function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
function getQ(id){
  var p = id.split(':'), b = byId[p[0]], q = b.q[+p[1]];
  return { b:b, text: lang === 'hi' ? q[0] : q[2], opts: lang === 'hi' ? q[1] : q[3], c: q[4] };
}
function wordCount(b){ return b.notes[lang].reduce(function(s, x){ return s + (x[0] + ' ' + x[1]).split(/\s+/).length; }, 0); }

function pick(scope){
  var pool = [];
  B.forEach(function(b){ if (scope === 'all' || b.id === scope) b.q.forEach(function(_, i){ pool.push(b.id + ':' + i); }); });
  var seen = SEEN;
  var ROUND = 50; // questions per quiz round
  var n = Math.min(ROUND, pool.length);
  var fresh = shuffle(pool.filter(function(id){ return !seen.has(id); }));
  if (fresh.length < n){
    var old = shuffle(pool.filter(function(id){ return seen.has(id); }));
    pool.forEach(function(id){ seen.delete(id); });
    fresh = fresh.concat(old);
  }
  var chosen = fresh.slice(0, n);
  chosen.forEach(function(id){ seen.add(id); });
  return chosen;
}
function startQuiz(scope){
  var ids = pick(scope);
  quiz = { scope:scope, ids:ids, perm: ids.map(function(){ return shuffle([0,1,2,3]); }), i:0, ans:[], done:false };
  if (location.hash !== '#quiz') location.hash = 'quiz'; else render();
}

/* A level with its own unit-wise syllabus instead of semesters (NET): a list of units, each opening its page like a paper.
 * Unit page: #net-<unit> or #net-<unit>-<topic>, both from 1. */
var ROM = ['I','II','III','IV','V','VI','VII','VIII','IX','X'];
function netItems(u){ return u.parts.reduce(function(s, p){ return s.concat(p.items); }, []); }
function netRoute(raw){
  var m = /^net-(\d+)(?:-(\d+))?$/.exec(raw), lv = SYL.levels.filter(function(x){ return x.id === 'net'; })[0];
  return m && lv && lv.units[m[1] - 1] ? {lv:lv, u:m[1] - 1, topic:m[2] ? +m[2] : 0} : null;
}
function unitSyllabus(lv){
  var L = t();
  return [h('h2', {class:'title'}, lv.title[lang]),
    h('p', {class:'small'}, lv.meta[lang] + ' · ' + L.unitsN(lv.units.length)),
    h('ul', {class:'branches'}, lv.units.map(function(u, i){
      return h('li', null, h('a', {href:'#net-' + (i + 1)},
        h('span', {class:'name'}, L.unit + ' ' + ROM[i] + ': ' + u[lang]),
        h('span', {class:'meta'}, L.topicsN(netItems(u).length) + (D.NET_NOTES && D.NET_NOTES[i] ? '' : ' · ' + L.soon))));
    })),
    h('p', {class:'syl-note'}, lv.note[lang] + ' ', h('a', {href:lv.src.url, target:'_blank', rel:'noopener noreferrer'}, lv.src[lang]))];
}
/* Note text with light marks: "## " sub-heading, "- " or "1. " list, "| a | b |" table (first row = header); anything else is a paragraph. */
function richText(s){
  var out = [], list = null, rows = null;
  function cells(x, tag){ return h('tr', null, x.replace(/^\||\|$/g, '').split('|').map(function(y){ return h(tag, tag === 'th' ? {scope:'col'} : null, y.trim()); })); }
  s.split('\n').forEach(function(x){
    var li = /^(-|\d+\.) (.*)$/.exec(x), tag = li && (li[1] === '-' ? 'UL' : 'OL');
    if (!li) list = null;
    if (x.charAt(0) !== '|') rows = null;
    if (li){ if (!list || list.tagName !== tag) out.push(list = h(tag.toLowerCase())); list.append(h('li', null, li[2])); }
    else if (x.charAt(0) === '|'){
      if (rows) rows.append(cells(x, 'td'));
      else { rows = h('tbody'); out.push(h('div', {class:'tbl', tabindex:'0'}, h('table', null, h('thead', null, cells(x, 'th')), rows))); }
    }
    else if (x.slice(0, 3) === '## ') out.push(h('h4', null, x.slice(3)));
    else out.push(h('p', null, x));
  });
  return out;
}
/* NET objective questions: all four options are shown with the right one marked, because the NET paper itself is objective. */
function mcqList(qs){
  var L = t();
  return h('ol', {class:'qa'}, qs.map(function(q){
    var opts = lang === 'hi' ? q[1] : q[3];
    return h('li', null, h('p', {class:'qa-q'}, lang === 'hi' ? q[0] : q[2]),
      h('ul', {class:'mcq-opts'}, opts.map(function(o, k){ return h('li', null, '(' + KEYS[lang][k] + ') ' + o); })),
      h('p', {class:'qa-ans'}, h('span', {class:'qa-tag'}, L.ansTag + ':'), h('span', null, '(' + KEYS[lang][q[4]] + ') ' + opts[q[4]])));
  }));
}
/* Objective questions of one NET topic (BHUGOL.NET_MCQ[unit][topic]): a button for the row under the notes and the list it opens. */
function mcqPart(qs, id){
  var L = t();
  function show(on){ box.hidden = !on; btn.setAttribute('aria-expanded', String(on)); }
  var btn = h('button', {class:'print', type:'button', 'aria-expanded':'false', 'aria-controls':id, onclick:function(){
    show(box.hidden);
    if (!box.hidden) box.scrollIntoView({block:'start'});
  }}, L.mcqBtn);
  var box = h('div', {class:'mcq', id:id, hidden:''},
    h('h4', null, L.mcqBtn + ' (' + L.qbCount(qs.length) + ')'),
    mcqList(qs),
    h('button', {class:'close', type:'button', onclick:function(){ show(false); btn.focus(); }}, L.qbClose));
  return {btn:btn, box:box};
}
/* NET unit page, laid out like a paper page: syllabus box, then every topic in the same serial order with its notes, figures, print and PDF.
 * A topic without notes yet (none in BHUGOL.NET_NOTES[unit]) says so. */
function viewNet(rt){
  var L = t(), u = rt.lv.units[rt.u], items = netItems(u), notes = (D.NET_NOTES || {})[rt.u] || [], figs = (D.NET_FIGS || {})[rt.u] || [], maps = (D.NET_MAPS || {})[rt.u] || {}, mcqs = (D.NET_MCQ || {})[rt.u] || [];
  var unitName = L.unit + ' ' + ROM[rt.u] + ': ' + u[lang], next = (rt.u + 1) % rt.lv.units.length, heads = {}, k = 0;
  put(h('a', {class:'back', href:'#syllabus-net'}, L.netBack), h('h2', {class:'title'}, unitName),
    h('p', {class:'small'}, 'UGC NET · ' + rt.lv.meta[lang] + ' · ' + L.topicsN(items.length)),
    h('details', {class:'paper', open:''},
      h('summary', null, h('span', {class:'ptitle'}, L.sylH), h('span', {class:'pmeta'}, L.topicsN(items.length))),
      u.parts.map(function(p){
        var start = k + 1; k += p.items.length;
        if (p[lang]) heads[start - 1] = p[lang];
        return [p[lang] ? h('h3', {class:'unit-part'}, p[lang]) : null,
          h('ol', {class:'unit-topics', start:start}, p.items.map(function(x){ return h('li', null, x[lang === 'hi' ? 0 : 1]); }))];
      })),
    h('h2', {class:'sec'}, L.notesH), h('p', {class:'small'}, L.tapTopic),
    items.map(function(it, i){
      var name = it[lang === 'hi' ? 0 : 1], head = heads[i] ? h('h3', {class:'unit-part'}, heads[i]) : null;
      if (!notes[i]) return [head, h('details', {class:'topic', id:'topic-' + (i + 1)},
        h('summary', null, h('span', {class:'tn'}, String(i + 1)), h('span', {class:'tt'}, name), h('span', {class:'tw'}, L.soon)),
        h('p', {class:'syl-note'}, L.netSoon))];
      var mcq = mcqs[i] ? mcqPart(mcqs[i], 'mcq-' + (i + 1)) : null, body = notes[i][lang], n = body.replace(/[|#]/g, ' ').split(/\s+/).length;
      var det = h('details', {class:'topic', id:'topic-' + (i + 1)},
        h('summary', null, h('span', {class:'tn'}, String(i + 1)), h('span', {class:'tt'}, name), h('span', {class:'tw'}, L.words(Math.round(n / 10) * 10))),
        h('article', {class:'note rich'},
          h('p', {class:'print-src'}, 'भूगोल अध्ययन | Geography Study · UGC NET · ' + unitName),
          richText(body),
          maps[i] && D.drawMap ? D.drawMap(maps[i], lang) : null,
          figs[i] && D.drawFigs ? D.drawFigs(figs[i], lang) : null,
          topicRefs(notes[i].en),
          h('div', {class:'topic-acts'},
            h('button', {class:'print', type:'button', 'aria-label':L.printTopicA(name), onclick:function(){ printBlock(det); }}, '🖨 ' + L.printTopic),
            D.topicPdf ? pdfButton((i + 1) + '. ' + name, name) : null,
            mcq && mcq.btn,
            h('button', {class:'close', type:'button', onclick:function(){ det.open = false; det.scrollIntoView({block:'nearest'}); }}, L.closeTopic)),
          mcq && mcq.box));
      if (rt.topic === i + 1) det.open = true;
      return [head, det];
    }),
    h('div', {class:'actions'}, h('a', {class:'btn ghost', href:'#net-' + (next + 1)}, L.nextUnit + ': ' + rt.lv.units[next][lang])));
}
/* "Important Question" pages: #net-important lists the units; #net-important-<unit> (from 1) has every objective question of that unit,
 * topic by topic. Nothing is copied: the questions are the same BHUGOL.NET_MCQ sets that stand at the end of each topic's notes. */
function importantRoute(raw){
  var m = /^net-important(?:-(\d+))?$/.exec(raw), lv = SYL.levels.filter(function(x){ return x.id === 'net'; })[0];
  return m && lv && (!m[1] || lv.units[m[1] - 1]) ? {lv:lv, u:m[1] ? m[1] - 1 : -1} : null;
}
function viewImportant(rt){
  var L = t(), units = rt.lv.units, MCQ = D.NET_MCQ || {};
  function count(i){ return (MCQ[i] || []).reduce(function(s, qs){ return s + (qs ? qs.length : 0); }, 0); }
  function unitName(i){ return L.unit + ' ' + ROM[i] + ': ' + units[i][lang]; }
  if (rt.u < 0){
    put(h('a', {class:'back', href:'#syllabus-net'}, L.netBack), h('h2', {class:'title'}, L.impBtn),
      h('p', {class:'small'}, 'UGC NET · ' + L.unitsN(units.length) + ' · ' + L.qcount(units.reduce(function(s, _, i){ return s + count(i); }, 0))),
      h('p', {class:'small'}, L.impHint),
      h('ul', {class:'branches'}, units.map(function(_, i){
        return h('li', null, h('a', {href:'#net-important-' + (i + 1)},
          h('span', {class:'name'}, unitName(i)), h('span', {class:'meta'}, L.qcount(count(i)))));
      })));
    return;
  }
  var next = (rt.u + 1) % units.length;
  put(h('a', {class:'back', href:'#net-important'}, '← ' + L.impBtn), h('h2', {class:'title'}, unitName(rt.u)),
    h('p', {class:'small'}, 'UGC NET · ' + L.impBtn + ' · ' + L.qcount(count(rt.u))),
    h('p', {class:'small'}, L.impHint2),
    netItems(units[rt.u]).map(function(it, i){
      var qs = (MCQ[rt.u] || [])[i];
      return qs && qs.length ? qBlock('imp-' + (i + 1), (i + 1) + '. ' + it[lang === 'hi' ? 0 : 1], qs.length, L.qaNote(qs.length), mcqList(qs), 'UGC NET · ' + unitName(rt.u)) : null;
    }),
    h('div', {class:'actions'}, h('a', {class:'btn ghost', href:'#net-important-' + (next + 1)}, L.nextUnit + ': ' + units[next][lang])));
}
/* "#net-pyq": every question of the NET papers 2009-2018 (js/data/net-pyq), paper by paper and already open. The papers are large,
 * so their files are fetched only when this page is opened. A question whose answer is not confirmed (-1) says so and shows none. */
var pyqBusy = false;
function loadPyq(){
  pyqBusy = true;
  return Promise.all(D.NET_PYQ.map(function(p){
    return D.netPyq[p[0]] ? null : new Promise(function(res, rej){
      var s = h('script', {src:'js/data/net-pyq/' + p[0] + '.js'});
      s.onload = function(){ s.remove(); if (D.netPyq[p[0]]) res(); else rej(new Error(p[0])); };
      s.onerror = function(){ s.remove(); rej(new Error(p[0])); };
      document.head.append(s);
    });
  })).then(function(){ pyqBusy = false; return true; }, function(){ pyqBusy = false; return false; });
}
function pyqList(p){
  var L = t(), set = D.netPyq[p[0]], hi = lang === 'hi', seen = {}, keys = p[0] < '2015' ? ['A','B','C','D'] : ['1','2','3','4'];
  function passage(i, n){
    if (i == null || seen[i]) return null;
    seen[i] = true;
    var last = n;
    while (set.q[last] && set.q[last][5] && set.q[last][5].p === i) last++;
    return h('p', {class:'qa-pass'}, h('strong', null, L.pyqPass + ' (' + n + '–' + last + '): '), set.passages[i][hi ? 0 : 1]);
  }
  return h('ol', {class:'qa'}, set.q.map(function(q, i){
    var x = q[5] || {}, n = i + 1, opts = hi ? q[1] : q[3], ok = q[4] >= 0;
    return h('li', null, passage(x.p, n), h('p', {class:'qa-q'}, hi ? q[0] : q[2]),
      x.f ? h('img', {class:'qa-fig', loading:'lazy', src:'assets/net-pyq/' + p[0] + '-' + n + '-' + lang + '.png', alt:L.pyqFig(n)}) : null,
      h('ul', {class:'mcq-opts'}, opts.map(function(o, k){ return h('li', null, '(' + keys[k] + ') ' + o); })),
      ok ? h('p', {class:'qa-ans'}, h('span', {class:'qa-tag'}, L.ansTag + ':'), h('span', null, '(' + keys[q[4]] + ') ' + opts[q[4]]))
        : h('p', {class:'qa-ans open'}, h('span', null, L.pyqNoAns)),
      x.n ? h('p', {class:'qa-note'}, x.n[hi ? 0 : 1]) : null);
  }));
}
function viewPyq(){
  var L = t(), papers = D.NET_PYQ, ti = lang === 'hi' ? 1 : 2, total = papers.reduce(function(s, p){ return s + p[4]; }, 0);
  function open(p){ return D.netPyq[p[0]].q.filter(function(q){ return q[4] < 0; }).length; }
  function again(ok){ if (location.hash !== '#net-pyq') return; if (ok) render(false); else box.replaceChildren(h('p', null, L.pyqFail), h('button', {class:'btn ghost', type:'button', onclick:start}, L.pyqRetry)); }
  function start(){ box.replaceChildren(h('p', null, L.pyqLoad)); loadPyq().then(again); }
  put(h('a', {class:'back', href:'#syllabus-net'}, L.netBack), h('h2', {class:'title'}, L.pyqBtn), h('p', {class:'small'}, L.pyqSum(papers.length, total)));
  var box = h('div', {class:'pyq-load', role:'status'});
  if (!papers.every(function(p){ return D.netPyq[p[0]]; })){ app.append(box); if (pyqBusy) box.append(h('p', null, L.pyqLoad)); start(); return; }
  var no = papers.reduce(function(s, p){ return s + open(p); }, 0);
  var blocks = papers.map(function(p){
    var det = qBlock('pyq-' + p[0], p[ti], p[4], L.pyqNote(p[4], open(p)), pyqList(p), 'UGC NET · ' + p[3]);
    det.open = true;
    det.querySelector('.blk-acts').append(h('button', {class:'close', type:'button', onclick:function(){ nav.scrollIntoView(); }}, L.pyqTop));
    return det;
  });
  var nav = h('nav', {class:'pyq-nav', 'aria-label':L.pyqJump}, h('p', {class:'small'}, L.pyqJump + ':'), h('div', null, papers.map(function(p, i){
    return h('button', {type:'button', onclick:function(){ blocks[i].open = true; blocks[i].scrollIntoView(); blocks[i].firstChild.focus({preventScroll:true}); }}, p[ti]);
  })));
  put(h('p', {class:'syl-note'}, L.pyqKey(total - no, no)), nav, blocks);
}
function viewHome(){
  var L = t();
  var msg = h('p', {class:'flash', role:'status'});
  var lv = SYL.levels.filter(function(x){ return x.id === curLv; })[0] || SYL.levels[0];
  put(
    h('section', {class:'hero'},
      h('h1', null, L.big),
      h('div', {class:'actions'}, h('a', {class:'btn', href:'#quiz'}, L.start), h('button', {class:'btn ghost', type:'button', 'aria-haspopup':'dialog', onclick:openPicker}, L.read))),
    lv.sub ? h('p', {class:'small'}, lv.sub[lang]) : null,
    h('div', {class:'tabs', id:'papers', role:'group', 'aria-label':L.syl}, SYL.levels.map(function(x){
      return h('button', {class:'tab', type:'button', 'aria-pressed': String(x === lv), onclick:function(){
        curLv = x.id; render(false);
        var el = document.getElementById('papers'); if (el) el.scrollIntoView();
      }}, x[lang]);
    })),
    lv.units ? unitSyllabus(lv) : null,
    lv.sems.map(function(sm){
      return [h('h3', {class:'sem'}, semName(sm)),
        sm.missing ? h('p', {class:'syl-note'}, lv.missingNote[lang]) : null,
        sm.p.length ? h('ul', {class:'branches'}, sm.p.map(function(x){
        var b = contentOf(x[0]), pp = SYL.papers[x[0]];
        return h('li', null, h('a', {href:'#paper-' + x[0]},
          h('span', {class:'name'}, pp[lang] + (x[2] === 1 ? ' (' + x[1] + ')' : x[2] ? ' (' + x[2][lang] + ')' : '')),
          h('span', {class:'meta'}, lv.old ? [TOPICS[x[0]] ? L.topicsN(TOPICS[x[0]].length) : '', b ? L.qcount(b.q.length) : ''].filter(Boolean).join(' · ') :L.typesShort[x[1]] + ' · ' + (b ? L.qcount(b.q.length) + (TOPICS[x[0]] || b.notes[lang].length ? '' : ' · ' + L.soon) : TOPICS[x[0]] ? L.topicsN(TOPICS[x[0]].length) : L.soon))));
      })) : null,
        practicalsOf(lv.id, sm.n).map(function(k){ return h('p', {class:'prac-link'}, h('a', {href:'#practical-' + k}, PRAC[k].link[lang])); })];
    }),
    h('p', {class:'small'}, L.bank(total)),
    lv.id === 'net' ? h('div', {class:'actions pair'},
      h('a', {class:'btn ghost small', href:'#net-important'}, L.impBtn),
      h('a', {class:'btn ghost tiny', href:'#net-pyq'}, L.pyqBtn)) : null,
    h('div', {class:'actions'},
      h('button', {class:'btn ghost small', type:'button', onclick:function(){ share(msg); }}, L.share)),
    msg
  );
}
/* "पढ़ाई शुरू करें": सभी प्रश्नपत्रों की सूची (पाठ्यक्रम → सेमेस्टर), खोज सहित; चुनते ही वह प्रश्नपत्र खुलता है। */
var PK = null;
function closePicker(){
  if (!PK) return;
  var p = PK; PK = null;
  document.removeEventListener('keydown', p.key);
  document.body.style.overflow = p.ov;
  p.el.remove();
  if (p.prev && document.contains(p.prev)) p.prev.focus();
}
function openPicker(){
  closePicker();
  var L = t(), list = h('div', {class:'pk-list'});
  var find = h('input', {class:'pk-find', type:'search', placeholder:L.pickFind, 'aria-label':L.pickFind, autocomplete:'off'});
  function fill(){
    var q = find.value.trim().toLowerCase(), any = false;
    list.replaceChildren();
    SYL.levels.forEach(function(lv){
      var secs = [];
      lv.sems.forEach(function(sm){
        var seen = {};
        var items = sm.p.filter(function(x){
          if (seen[x[0]]) return false; seen[x[0]] = 1;
          var pp = SYL.papers[x[0]];
          return !q || (pp.hi + ' ' + pp.en + ' ' + (pp.code || '')).toLowerCase().indexOf(q) >= 0;
        });
        if (!items.length) return;
        secs.push(h('h4', {class:'pk-sem'}, semName(sm) + (sm.t ? ' · ' + sm.t[lang] : '')),
          h('ul', {class:'branches'}, items.map(function(x){
            var pp = SYL.papers[x[0]];
            return h('li', null, h('a', {href:'#paper-' + x[0], onclick:function(){ if (location.hash === '#paper-' + x[0]) closePicker(); }},
              h('span', {class:'name'}, pp[lang] + (x[2] && x[2] !== 1 ? ' (' + x[2][lang] + ')' : '')),
              h('span', {class:'meta'}, (lv.old && pp.code ? pp.code + ' · ' : '') + L.typesShort[x[1]])));
          })));
      });
      if (secs.length){ any = true; list.append(h('section', null, h('h3', {class:'pk-h'}, lv[lang]), secs)); }
    });
    if (!any) list.append(h('p', {class:'small'}, L.pickNone));
  }
  find.addEventListener('input', fill);
  var box = h('div', {class:'pk', role:'dialog', 'aria-modal':'true', 'aria-labelledby':'pk-title'},
    h('div', {class:'pk-top'}, h('h2', {id:'pk-title'}, L.pickH), h('button', {class:'pk-x', type:'button', 'aria-label':L.pickClose, onclick:closePicker}, '×')),
    find, list);
  var back = h('div', {class:'pk-back', onclick:function(e){ if (e.target === back) closePicker(); }}, box);
  PK = {el:back, prev:document.activeElement, ov:document.body.style.overflow, key:function(e){
    if (e.key === 'Escape') closePicker();
    else if (e.key === 'Tab'){
      var f = box.querySelectorAll('button, input, a[href]'), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a){ e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z){ e.preventDefault(); a.focus(); }
    }
  }};
  fill();
  document.body.append(back);
  document.body.style.overflow = 'hidden';
  document.addEventListener('keydown', PK.key);
  find.focus();
}
function viewPaper(id){
  var L = t(), p = SYL.papers[id], b = contentOf(id), roman = ['I','II','III','IV','V'];
  var idx = ORDER.indexOf(id), nid = ORDER[(idx + 1) % ORDER.length];
  var lv0 = PLACE[id][0].lv, old = !!lv0.old, anyOld = PLACE[id].some(function(q){ return q.lv.old; });
  var where = PLACE[id].map(function(q){ return (q.lv.id === 'ma' && lv0.id !== 'ma' ? 'MA ' : '') + semName(q.sm) + (q.sm.t ? ' · ' + q.sm.t[lang] : '') + ' (' + L.typesShort[q.type] + ')'; }).join(', ');
  put(
    h('a', {class:'back', href: old ? '#syllabus-' + lv0.id : '#home'}, old ? '← ' + lv0[lang] : L.back),
    h('h2', {class:'title'}, p[lang]),
    h('p', {class:'small'}, (anyOld ? '' : where + ' · ') + (lv0.id.indexOf('ma') === 0 ? 'MA' : 'BA') + (anyOld ? ' · ' + L.oldTag : '') + (TOPICS[id] ? ' · ' + L.topicsN(TOPICS[id].length) : '') + (b ? (!TOPICS[id] && b.notes[lang].length ? ' · ' + L.words(wordCount(b)) : '') + ' · ' + L.qcount(b.q.length) : '')),
    h('details', {class:'paper', open:''},
      h('summary', null, h('span', {class:'ptitle'}, L.sylH), p.u[lang].length ? h('span', {class:'pmeta'}, L.unitsN(p.u[lang].length)) : null),
      p.u[lang].length ? h('ol', {class:'units'}, p.u[lang].map(function(u, i){ return h('li', null, h('b', null, L.unit + ' ' + roman[i] + ': '), u); })) : null,
      p.note ? h('p', {class:'syl-note'}, p.note[lang]) : null,
      p.pr ? h('p', {class:'prac'}, (old ? '' : L.prac) + p.pr[lang]) : null,
      Object.keys(PRAC).filter(function(k){ return pracPapers(PRAC[k]).some(function(x){ return x[0] === id; }); }).map(function(k){ return h('p', {class:'prac prac-link'}, h('a', {href:'#practical-' + k}, PRAC[k].link[lang])); })),
    TOPICS[id] ? topicNotes(id) : b && b.notes[lang].length ? [h('h2', {class:'sec'}, L.notesH), h('article', {class:'note'}, b.notes[lang].map(function(s){
      return [h('h3', null, s[0])].concat(s[1].split('\n').map(function(x){ return h('p', null, x); }));
    }))] : old ? null : h('p', {class:'syl-note'}, b ? L.soonQuiz(b.q.length) : L.soonLong),
    TOPICS[id] && D.REFS && D.REFS.papers ? pageRefs(D.REFS.papers[id]) : null,
    (b && QA_LIST[id]) || (D.WQ && D.WQ[id]) ? h('h2', {class:'sec'}, L.qbH) : null,
    (b && QA_LIST[id]) || (D.WQ && D.WQ[id]) ? h('p', {class:'small'}, L.qbHint) : null,
    b && QA_LIST[id] ? qaList(b, p[lang]) : null,
    D.WQ && D.WQ[id] ? wqList(D.WQ[id]) : null,
    h('div', {class:'actions'},
      b && !QA_LIST[id] ? h('button', {class:'btn', type:'button', onclick:function(){ startQuiz(b.id); }}, L.practice) : null,
      h('a', {class:'btn ghost', href:'#paper-' + nid}, L.nextBranch + ': ' + SYL.papers[nid][lang]))
  );
}
/* Practical syllabus page (#practical-<id>): shows only the language chosen with the language button. Text only. */
var PRAC = D.PRACTICAL || {};
/* Theory papers a practical page belongs to: [[paperId, {hi,en} button label], ...] */
function pracPapers(P){ return P.papers || (P.paper ? [[P.paper, P.paperL]] : []); }
function practicalsOf(lvId, semN){ return Object.keys(PRAC).filter(function(k){ return PRAC[k].lv === lvId && PRAC[k].sem === semN; }); }
function viewPractical(id){
  var P = PRAC[id], L = t();
  /* Same layout as a paper page (viewPaper): title, meta line, then one "Syllabus" box per practical course
   * (numbered entries, credit line); the source note goes in the last box. */
  var courses = P.courses || [{items:P.items, credit:P.credit}];
  function part(){
    var n = courses.reduce(function(s, c){ return s + c.items[lang].length; }, 0);
    return [
      h('h2', {class:'title'}, P.title[lang]),
      h('p', {class:'small'}, P.meta[lang] + ' · ' + L.topicsN(n)),
      courses.map(function(c, ci){
        return h('details', {class:'paper', open:''},
          h('summary', null, h('span', {class:'ptitle'}, L.sylH + (c.name ? ': ' + c.name[lang] : '')), h('span', {class:'pmeta'}, L.topicsN(c.items[lang].length))),
          h('ol', {class:'units'}, c.items[lang].map(function(u, i){ return h('li', null, h('b', null, P.itemL[lang] + ' ' + (i + 1) + ': '), u); })),
          h('p', {class:'syl-note'}, c.credit[lang]),
          ci === courses.length - 1 && P.note ? h('p', {class:'prac'}, P.note[lang]) : null);
      })];
  }
  /* Practical notes per topic (plain-text paragraphs) with their diagrams, in the chosen language. */
  function notes(){
    if (!P.notes || !P.notes.length) return null;
    return [h('h2', {class:'sec'}, L.notesH), h('p', {class:'small'}, L.tapTopic),
      P.notes.map(function(nt, i){
        var d = nt[lang], n = (d[0] + ' ' + d[1].join(' ')).split(/\s+/).length;
        var det = h('details', {class:'topic', id:'ptopic-' + (i + 1)},
          h('summary', null, h('span', {class:'tn'}, String(i + 1)), h('span', {class:'tt'}, d[0]), h('span', {class:'tw'}, L.words(Math.round(n / 10) * 10))),
          h('article', {class:'note'},
            h('p', {class:'print-src'}, 'भूगोल अध्ययन | Geography Study · ' + P.title[lang]),
            d[1].map(function(x){ return h('p', null, x); }),
            P.figs && P.figs[i] && D.drawFigs ? D.drawFigs(P.figs[i], lang) : null,
            topicRefs(nt.en && nt.en[1].join('\n')),
            h('div', {class:'topic-acts'},
              h('button', {class:'print', type:'button', 'aria-label':L.printTopicA(d[0]), onclick:function(){ printBlock(det); }}, '🖨 ' + L.printTopic),
              D.topicPdf ? pdfButton((i + 1) + '. ' + d[0], d[0]) : null,
              h('button', {class:'close', type:'button', onclick:function(){ det.open = false; det.scrollIntoView({block:'nearest'}); }}, L.closeTopic))));
        return det;
      })];
  }
  put(
    h('a', {class:'back', href:'#syllabus-' + P.lv}, P.back[lang]),
    part(),
    notes(),
    D.REFS && D.REFS.practical ? pageRefs(D.REFS.practical[id]) : null,
    h('div', {class:'actions'},
      pracPapers(P).filter(function(x){ return SYL.papers[x[0]]; }).map(function(x){ return h('a', {class:'btn ghost', href:'#paper-' + x[0]}, x[1][lang]); }))
  );
}
/* Papers whose objective questions are shown written out with only the correct answer (highlighted), instead of as a quiz: all BA and MA papers.
 * The question bank itself keeps all four options, so the all-papers quiz still works. */
var QA_LIST = {};
/* Every paper: BA (main list, old syllabus, papers moved to "other") and MA. The all-papers quiz on the home page still uses the options. */
SYL.levels.forEach(function(L){ L.sems.forEach(function(sm){ sm.p.forEach(function(x){ QA_LIST[x[0]] = 1; }); }); });
function qaList(b, paperName){
  var L = t();
  return qBlock('qa', L.qaH, b.q.length, L.qaNote(b.q.length),
    h('ol', {class:'qa'}, b.q.map(function(q){
      var text = lang === 'hi' ? q[0] : q[2], ans = (lang === 'hi' ? q[1] : q[3])[q[4]];
      return h('li', null, h('p', {class:'qa-q'}, text),
        h('p', {class:'qa-ans'}, h('span', {class:'qa-tag'}, L.ansTag + ':'), h('span', null, ans)));
    })), paperName);
}
/* प्रश्नों का बंद ब्लॉक: शीर्षक पर क्लिक करने पर ही प्रश्न खुलते हैं।
 * printName दिया हो (वस्तुनिष्ठ प्रश्न) तो नीचे "प्रिंट करें" और "PDF डाउनलोड" बटन भी आते हैं। */
function qBlock(id, title, n, note, list, printName){
  var L = t();
  var det = h('details', {class:'qblock', id:id},
    h('summary', null, h('span', {class:'qb-t'}, title), h('span', {class:'qb-n'}, L.qbCount(n))),
    h('div', {class:'qb-body'},
      printName ? h('p', {class:'print-src'}, 'भूगोल अध्ययन | Geography Study · ' + printName) : null,
      h('p', {class:'small'}, note), list,
      h('div', {class:'blk-acts'},
        printName ? h('button', {class:'print', type:'button', 'aria-label':L.printTopicA(title + ' — ' + printName), onclick:function(){ printBlock(det); }}, '🖨 ' + L.printTopic) : null,
        printName && D.topicPdf ? pdfButton(title + ' — ' + printName, title + ' — ' + printName, '.qb-body') : null,
        h('button', {class:'close', type:'button', onclick:function(){ det.open = false; det.scrollIntoView({block:'nearest'}); }}, L.qbClose))));
  return det;
}
/* Descriptive and short-note questions: questions only, no answers. */
function wqList(w){
  var L = t(), i = lang === 'hi' ? 0 : 1;
  function part(key, title, note){
    return w[key] && w[key].length ? qBlock('wq-' + key, title, w[key].length, note(w[key].length),
      h('ol', {class:'wq'}, w[key].map(function(q){ return h('li', null, q[i]); }))) : null;
  }
  return [part('long', L.wqLongH, L.wqLongNote), part('short', L.wqShortH, L.wqShortNote)];
}
/* एक ब्लॉक (टॉपिक या वस्तुनिष्ठ प्रश्न) प्रिंट करना: केवल उसी को चिह्नित करके ब्राउज़र का अपना print डायलॉग खोलते हैं।
 * कोई नई विंडो, बाहरी सेवा, innerHTML या डेटा-भेजना नहीं; CSS (@media print) बाकी पेज छिपाता है। */
function printBlock(det){
  var done = false, wait = Array.prototype.filter.call(det.querySelectorAll('img'), function(im){ im.loading = 'eager'; return !im.complete; });
  if (wait.length && !det.printWait){
    det.printWait = true;
    Promise.all(wait.map(function(im){ return im.decode().catch(function(){}); })).then(function(){ printBlock(det); det.printWait = false; });
    return;
  }
  function clean(){
    if (done) return; done = true;
    document.body.classList.remove('print-one'); det.classList.remove('print-this');
    window.removeEventListener('afterprint', clean);
  }
  det.open = true;
  document.body.classList.add('print-one'); det.classList.add('print-this');
  window.addEventListener('afterprint', clean);
  window.print();
  setTimeout(clean, 1000);
}
/* "PDF डाउनलोड" बटन: js/pdf.js ब्राउज़र के अंदर ही फ़ाइल बनाता है; बनते समय बटन बंद रहता है ताकि दोहरी क्लिक से दो फ़ाइलें न बनें। */
function pdfButton(title, name, box){
  var L = t(), msg = h('span', {class:'pdf-msg', role:'status', 'aria-live':'polite'}), busy = false;
  var btn = h('button', {class:'print pdf', type:'button', 'aria-label':L.pdfTopicA(name), onclick:function(){
    if (busy) return;
    busy = true; btn.disabled = true; btn.textContent = L.pdfBusy; msg.textContent = '';
    var det = btn.closest('details');
    if (det) det.open = true;
    D.topicPdf({title:title, article:btn.closest(box || 'article'), footer:'भूगोल अध्ययन | Geography Study'}).then(function(){
      msg.textContent = L.pdfDone;
    }, function(){
      msg.textContent = L.pdfFail;
    }).then(function(){ busy = false; btn.disabled = false; btn.textContent = '⬇ ' + L.pdfTopic; });
  }}, '⬇ ' + L.pdfTopic);
  return [btn, msg];
}
/* References (js/data/references.js): works cited in one topic, and the standard texts of a paper or practical page. */
function refList(keys, title, cls){
  var W = D.REFS && D.REFS.works;
  keys = (keys || []).filter(function(k){ return W && W[k]; });
  if (!keys.length) return null;
  return h('div', {class:'refs' + (cls ? ' ' + cls : '')}, h('h4', null, title), h('ol', null, keys.map(function(k){ return h('li', null, W[k]); })));
}
function topicRefs(enText){ var L = t(); return D.refsFor ? refList(D.refsFor(enText), L.refsTopic) : null; }
function pageRefs(keys){
  var L = t(); if (!keys || !keys.length) return null;
  return [h('h2', {class:'sec'}, L.refsH), h('p', {class:'small'}, L.refsNote), refList(keys, L.refsBooks, 'refs-page')];
}
function topicNotes(id){
  var L = t(), list = TOPICS[id], roman = ['I','II','III','IV','V'], out = [h('h2', {class:'sec'}, L.notesH), h('p', {class:'small'}, L.tapTopic)], last = -1;
  list.forEach(function(tp, i){
    if (tp.u !== last){ last = tp.u; out.push(h('h3', {class:'unit-h'}, L.unit + ' ' + roman[tp.u])); }
    var d = tp[lang], n = d[1].split(/\s+/).length;
    var det = h('details', {class:'topic', id:'topic-' + (i + 1)},
      h('summary', null, h('span', {class:'tn'}, String(i + 1)), h('span', {class:'tt'}, d[0]), h('span', {class:'tw'}, L.words(Math.round(n / 10) * 10))),
      h('article', {class:'note'},
        h('p', {class:'print-src'}, 'भूगोल अध्ययन | Geography Study · ' + SYL.papers[id][lang] + ' · ' + L.unit + ' ' + roman[tp.u]),
        d[1].split('\n').map(function(p){ return h('p', null, p); }),
        D.MAPS && D.MAPS[id] && D.MAPS[id][i] && D.drawMap ? D.drawMap(D.MAPS[id][i], lang) : null,
        D.FIGS && D.FIGS[id] && D.FIGS[id][i] && D.drawFigs ? D.drawFigs(D.FIGS[id][i], lang) : null,
        topicRefs(tp.en && tp.en[1]),
        h('div', {class:'topic-acts'},
          h('button', {class:'print', type:'button', 'aria-label':L.printTopicA(d[0]), onclick:function(){ printBlock(det); }}, '🖨 ' + L.printTopic),
          D.topicPdf ? pdfButton((i + 1) + '. ' + d[0], d[0]) : null,
          h('button', {class:'close', type:'button', onclick:function(){ det.open = false; det.scrollIntoView({block:'nearest'}); }}, L.closeTopic))));
    out.push(det);
  });
  return out;
}
function viewSetup(){
  var L = t();
  var sel = h('select', {id:'scope'}, h('option', {value:'all'}, L.all),
    SYL.levels.map(function(lv){
      var opts = [];
      lv.sems.forEach(function(sm){ sm.p.forEach(function(x){
        var b = contentOf(x[0]);
        if (b && PLACE[x[0]][0].sem === sm.n) opts.push(h('option', {value:b.id}, semName(sm) + ': ' + SYL.papers[x[0]][lang] + ' (' + L.qcount(b.q.length) + ')'));
      }); });
      return opts.length ? h('optgroup', {label:lv[lang]}, opts) : null;
    }));
  var info = h('p', {class:'small'}, L.setupHint);
  sel.addEventListener('change', function(){
    var b = byId[sel.value];
    info.textContent = (b && b.q.length < 50) ? L.fewer(b.q.length) : L.setupHint;
  });
  put(
    h('a', {class:'back', href:'#home'}, L.home),
    h('h2', {class:'title'}, L.setup),
    h('label', {class:'lab', for:'scope'}, L.scope), sel, info,
    h('div', {class:'actions'}, h('button', {class:'btn', type:'button', onclick:function(){ startQuiz(sel.value); }}, L.go))
  );
}
function viewQuestion(){
  var L = t(), n = quiz.ids.length, i = quiz.i, q = getQ(quiz.ids[i]), perm = quiz.perm[i], a = quiz.ans[i];
  var answered = a !== undefined;
  var nextBtn = null;
  put(
    h('div', {class:'quizhead'}, h('span', null, L.qof(i + 1, n)), h('span', null, q.b[lang])),
    h('div', {class:'progress', role:'progressbar', 'aria-valuemin':'0', 'aria-valuemax':String(n), 'aria-valuenow':String(i + (answered ? 1 : 0))},
      h('i', {style:'width:' + Math.round(100 * (i + (answered ? 1 : 0)) / n) + '%'})),
    h('p', {class:'qtext'}, q.text),
    h('div', {class:'opts'}, perm.map(function(oi, k){
      var cls = 'opt';
      if (answered && oi === q.c) cls += ' right';
      else if (answered && oi === a) cls += ' wrong';
      var btn = h('button', {class:cls, type:'button', onclick:function(){ if (quiz.ans[i] === undefined){ quiz.ans[i] = oi; render(false); } }},
        h('span', {class:'k'}, KEYS[lang][k]), h('span', null, q.opts[oi]));
      if (answered) btn.disabled = true;
      return btn;
    })),
    answered ? h('p', {class:'feedback ' + (a === q.c ? 'ok' : 'bad'), role:'status'}, a === q.c ? L.right : L.wrong + q.opts[q.c]) : null,
    answered ? h('div', {class:'actions'}, nextBtn = h('button', {class:'btn', type:'button', onclick:function(){
      if (quiz.i < n - 1) quiz.i++; else quiz.done = true; render();
    }}, i < n - 1 ? L.next : L.finish)) : null,
    h('div', {class:'actions'}, h('a', {class:'small', href:'#home', onclick:function(){ quiz = null; }}, L.quit))
  );
  if (nextBtn) nextBtn.focus();
}
function viewResult(){
  var L = t(), n = quiz.ids.length, score = 0, wrong = [];
  quiz.ids.forEach(function(id, i){ var q = getQ(id); if (quiz.ans[i] === q.c) score++; else wrong.push([q, quiz.ans[i]]); });
  put(
    h('h2', {class:'title'}, L.result),
    h('p', {class:'score'}, String(score)),
    h('p', {class:'small'}, L.outof(n) + ' (' + Math.round(100 * score / n) + '%)'),
    h('div', {class:'actions'},
      h('button', {class:'btn', type:'button', onclick:function(){ startQuiz(quiz.scope); }}, L.again),
      h('a', {class:'btn ghost', href:'#home', onclick:function(){ quiz = null; }}, L.home)),
    wrong.length ? [h('h2', {class:'sec'}, L.review), h('ol', {class:'review'}, wrong.map(function(w){
      return h('li', null, w[0].text,
        h('span', {class:'ans bad'}, L.your + w[0].opts[w[1]]),
        h('span', {class:'ans ok'}, L.correct + w[0].opts[w[0].c]));
    }))] : h('p', null, L.allRight)
  );
}
function share(msg){
  var url = location.href.split('#')[0], L = t();
  function copy(){
    if (navigator.clipboard){ navigator.clipboard.writeText(url).then(function(){ if (msg) msg.textContent = L.linkCopied; }, function(){ if (msg) msg.textContent = url; }); }
    else if (msg) msg.textContent = url;
  }
  try{ if (navigator.share){ navigator.share({ title:L.app, text:L.tag, url:url }).catch(copy); return; } }catch(e){}
  copy();
}
function render(scrollTop){
  var raw = (location.hash || '').slice(1), L = t();
  closePicker();
  document.documentElement.lang = lang;
  document.title = L.app + (lang === 'hi' ? ' | Geography Study' : ' | भूगोल अध्ययन');
  document.getElementById('brand').textContent = L.app;
  document.getElementById('langbtn').textContent = L.other;
  document.getElementById('credit').textContent = L.credit;
  document.getElementById('foot2').textContent = L.foot;
  document.getElementById('tagline').textContent = L.tag;
  app.replaceChildren();
  if (raw.indexOf('paper-') === 0 && SYL.papers[raw.slice(6)] && PLACE[raw.slice(6)]) viewPaper(raw.slice(6));
  else if (raw.indexOf('notes-') === 0 && PAPER_OF[raw.slice(6)]) viewPaper(PAPER_OF[raw.slice(6)]);
  else if (raw.indexOf('practical-') === 0 && PRAC.hasOwnProperty(raw.slice(10))) viewPractical(raw.slice(10));
  else if (netRoute(raw)) viewNet(netRoute(raw));
  else if (importantRoute(raw)) viewImportant(importantRoute(raw));
  else if (raw === 'net-pyq') viewPyq();
  else if (raw.indexOf('syllabus-') === 0){ curLv = raw.slice(9); viewHome(); }
  else if (raw === 'quiz'){ if (!quiz) viewSetup(); else if (quiz.done) viewResult(); else viewQuestion(); }
  else viewHome();
  document.body.classList.toggle('wide', !!app.querySelector('.hero'));
  if (scrollTop !== false){
    window.scrollTo(0, 0);
    var nt = netRoute(raw), el = nt && nt.topic && document.getElementById('topic-' + nt.topic);
    if (el) el.scrollIntoView();
  }
}
/* Language button: the reader stays where they were. Both languages build the page in the same order, so open topics and question lists
 * are matched by position; the scroll place is found again from the headings, paragraphs and questions around it. */
var MARKS = 'h1,h2,h3,h4,summary,svg,.qa>li,.wq>li,.review>li,.branches>li,.topic-acts,.refs', LINES = 'p,li,tr';
function readLine(){ var hd = document.querySelector('.bar'); return hd ? Math.max(0, hd.getBoundingClientRect().bottom) + 8 : 8; }
/* Text inside a closed <details> can still report a size, so closed ones are checked by hand. */
function shown(e){
  if (!e.getClientRects().length) return false;
  var d = e.tagName === 'SUMMARY' ? e.parentNode.parentNode.closest('details') : e.closest('details');
  for (; d; d = d.parentNode.closest('details')) if (!d.open) return false;
  return true;
}
function topsOf(root, sel){
  return Array.prototype.filter.call(root.querySelectorAll(sel), shown)
    .map(function(e){ return e.getBoundingClientRect().top; }).sort(function(x, y){ return x - y; });
}
/* Block at the reading line: the innermost open <details> there, else the whole page (-1). */
function blockAt(y){
  var at = -1;
  app.querySelectorAll('details').forEach(function(d, i){ var r = d.getBoundingClientRect(); if (r.height && r.top <= y && r.bottom > y) at = i; });
  return at;
}
function blockMap(i){
  var root = i < 0 ? app : app.querySelectorAll('details')[i], r = root.getBoundingClientRect();
  return {marks:[r.top].concat(topsOf(root, MARKS), r.bottom), lines:topsOf(root, LINES)};
}
/* Place y between the points of list a, moved to the same place between the points of list b. */
function segment(a, y){ var k = 0; while (k < a.length - 2 && a[k + 1] <= y) k++; return k; }
function between(a, b, y){
  var k = segment(a, y), len = a[k + 1] - a[k];
  return b[k] + (len > 0 ? Math.min(1, Math.max(0, (y - a[k]) / len)) : 0) * (b[k + 1] - b[k]);
}
function samePlace(a, b, y){
  if (a.marks.length !== b.marks.length) return between([a.marks[0], a.marks[a.marks.length - 1]], [b.marks[0], b.marks[b.marks.length - 1]], y);
  var k = segment(a.marks, y);
  function part(m){ return [m.marks[k]].concat(m.lines.filter(function(v){ return v > m.marks[k] && v < m.marks[k + 1]; }), m.marks[k + 1]); }
  var pa = part(a), pb = part(b);
  return pa.length === pb.length ? between(pa, pb, y) : between([pa[0], pa[pa.length - 1]], [pb[0], pb[pb.length - 1]], y);
}
function switchLang(){
  function all(sel){ return Array.prototype.slice.call(app.querySelectorAll(sel)); }
  var open = all('details').map(function(d){ return d.open; }), lists = all('.mcq').map(function(m){ return !m.hidden; });
  var scope = document.getElementById('scope'), scopeV = scope && scope.value;
  var atTop = window.scrollY < 4, y = readLine(), block = blockAt(y), from = blockMap(block);
  lang = lang === 'hi' ? 'en' : 'hi';
  render(false);
  all('details').forEach(function(d, i){ if (i in open) d.open = open[i]; });
  all('.mcq').forEach(function(m, i){
    if (!lists[i]) return;
    m.hidden = false;
    var btn = app.querySelector('[aria-controls="' + m.id + '"]'); if (btn) btn.setAttribute('aria-expanded', 'true');
  });
  scope = document.getElementById('scope');
  if (scope && scopeV){ scope.value = scopeV; scope.dispatchEvent(new Event('change')); }
  if (atTop) window.scrollTo(0, 0);
  else window.scrollBy(0, samePlace(from, blockMap(block), y) - readLine());
}
document.getElementById('langbtn').addEventListener('click', switchLang);
window.addEventListener('hashchange', function(){ render(); });
render();
})();
