/* अदर पेपर सिलेबस — ऐसे पेपर जो मुख्य BA/MA सूची से अलग दिखाए जाते हैं।
 * Moves papers out of their level in BHUGOL.SYL.levels and adds one "other" level. Keep after syllabus.js. Static, no storage. */
(function(S){
var MOVE = [{lv:'ba', sem:'III', id:'wrg'}, {lv:'ba', sem:'III', id:'bio'},
  {lv:'ba', sem:'V', id:'agr'}, {lv:'ba', sem:'V', id:'mtn'}, {lv:'ba', sem:'V', id:'aeo'}, {lv:'ba', sem:'V', id:'set'},
  /* MA semesters are stored as VII–X; "as" is the semester number shown (MA Semester II = VIII). */
  {lv:'ma', sem:'VIII', as:'II', id:'mtn'}];
var sems = [];
function group(lv, sem){
  var name = {hi:lv.toUpperCase() + ' सेमेस्टर ' + sem, en:lv.toUpperCase() + ' Semester ' + sem};
  var dst = sems.filter(function(x){ return x.name.en === name.en; })[0];
  if (!dst) sems.push(dst = {n:sem, lv:lv, name:name, p:[]});
  return dst;
}
MOVE.forEach(function(m){
  var lv = S.levels.filter(function(x){ return x.id === m.lv; })[0]; if (!lv) return;
  var sm = lv.sems.filter(function(x){ return x.n === m.sem; })[0]; if (!sm) return;
  var hit = sm.p.filter(function(x){ return x[0] === m.id; })[0]; if (!hit) return;
  sm.p = sm.p.filter(function(x){ return x !== hit; });
  group(m.lv, m.as || m.sem).p.push(hit);
});

/* New papers that exist only here: {lv, sem, id, type, paper:{hi, en, u:{hi:[], en:[]}}}.
 * (bdm, Basic Concepts of Disaster Management, now lives in syllabus.js as BA Semester I SEC.) */
var ADD = [];
ADD.forEach(function(m){
  S.papers[m.id] = m.paper;
  group(m.lv, m.sem).p.push([m.id, m.type]);
});
var ROMAN = ['I','II','III','IV','V','VI'];
function rank(s){ return (s.lv === 'ma' ? 10 : 0) + ROMAN.indexOf(s.n); } // BA groups first, then MA
sems.sort(function(a, b){ return rank(a) - rank(b); });

S.levels.push({
  id:'other',
  hi:'अदर पेपर सिलेबस', en:'Other Paper Syllabus',
  sub:{hi:'मुख्य सूची से अलग रखे गए पेपर', en:'Papers kept apart from the main list'},
  sems:sems
});
})(window.BHUGOL.SYL);
