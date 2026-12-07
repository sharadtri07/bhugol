/*
 * भूगोल अध्ययन — admin dashboard (admin.html).
 *
 * Local mode (js/config.js empty): signs in against server/server.js. The session lives in an HttpOnly cookie
 *   the page cannot read. Admin accounts are created with: node server/create-admin.js
 * Supabase mode: signs in with a Supabase Auth user listed in public.admins (see supabase/setup.sql).
 *   The access token is kept in sessionStorage only, so it ends when the tab closes.
 *
 * No username or password exists in this code. All data is written with textContent (never innerHTML).
 */
(function () {
  'use strict';

  var CFG = window.BHUGOL_DB || {};
  var REMOTE = typeof CFG.url === 'string' && /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(CFG.url) &&
    typeof CFG.key === 'string' && CFG.key.length > 20 && !/^sb_secret_/.test(CFG.key);
  var TKEY = 'bhugol.admin.v1';

  var $ = function (id) { return document.getElementById(id); };
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  // ---------- backends: both return { status, data } ----------
  function json(r) { return r.json().catch(function () { return null; }); }

  var local = {
    login: function (u, p) {
      return fetch('api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: u, password: p }), credentials: 'same-origin', cache: 'no-store' })
        .then(function (r) { return json(r).then(function (j) { return { status: r.status, data: j }; }); });
    },
    me: function () {
      return fetch('api/admin/me', { credentials: 'same-origin', cache: 'no-store' })
        .then(function (r) { return json(r).then(function (j) { return { status: r.status, data: j }; }); });
    },
    data: function () {
      return fetch('api/admin/data', { credentials: 'same-origin', cache: 'no-store' })
        .then(function (r) { return json(r).then(function (j) { return { status: r.status, data: j }; }); });
    },
    logout: function () {
      return fetch('api/admin/logout', { method: 'POST', credentials: 'same-origin', cache: 'no-store' });
    }
  };

  function tok() {
    try {
      var t = JSON.parse(sessionStorage.getItem(TKEY) || 'null');
      return t && typeof t.access_token === 'string' && t.expires_at > Date.now() / 1000 + 30 ? t : null;
    } catch (e) { return null; }
  }
  function headers(access) {
    var h = { 'Content-Type': 'application/json', 'apikey': CFG.key };
    if (access) h.Authorization = 'Bearer ' + access;
    else if (/^eyJ/.test(CFG.key)) h.Authorization = 'Bearer ' + CFG.key;
    return h;
  }
  function sget(path) {
    var t = tok();
    if (!t) return Promise.resolve({ status: 401 });
    return fetch(CFG.url + path, { headers: headers(t.access_token), credentials: 'omit', cache: 'no-store' })
      .then(function (r) { return json(r).then(function (j) { return { status: r.status, data: j }; }); });
  }

  var supa = {
    login: function (u, p) {
      return fetch(CFG.url + '/auth/v1/token?grant_type=password', { method: 'POST', headers: headers(null),
        body: JSON.stringify({ email: u, password: p }), credentials: 'omit', cache: 'no-store' })
        .then(function (r) {
          if (r.status === 400 || r.status === 401) return { status: 401 };
          if (!r.ok) return { status: r.status };
          return r.json().then(function (j) {
            if (!j || typeof j.access_token !== 'string') return { status: 500 };
            try {
              sessionStorage.setItem(TKEY, JSON.stringify({ access_token: j.access_token,
                expires_at: Math.floor(Date.now() / 1000) + (+j.expires_in || 3600), email: u }));
            } catch (e) {}
            // Signed in, but is this person on the admin list?
            return fetch(CFG.url + '/rest/v1/rpc/is_admin', { method: 'POST', headers: headers(j.access_token),
              body: '{}', credentials: 'omit', cache: 'no-store' })
              .then(function (r2) { return json(r2).then(function (ok) {
                if (ok === true) return { status: 200, data: { username: u } };
                supa.logout();
                return { status: 403 };
              }); });
          });
        });
    },
    me: function () {
      var t = tok();
      return Promise.resolve(t ? { status: 200, data: { username: t.email } } : { status: 401 });
    },
    data: function () {
      return Promise.all([
        sget('/rest/v1/users?select=name,college,created_at,last_seen_at,visit_count&order=last_seen_at.desc.nullslast'),
        sget('/rest/v1/daily_usage?select=day,visits,active_users&order=day.desc&limit=30')
      ]).then(function (rs) {
        var bad = rs.filter(function (r) { return r.status !== 200; })[0];
        if (bad) return { status: bad.status };
        return { status: 200, data: { users: rs[0].data || [], daily: rs[1].data || [] } };
      });
    },
    logout: function () {
      var t = tok();
      try { sessionStorage.removeItem(TKEY); } catch (e) {}
      if (!t) return Promise.resolve();
      return fetch(CFG.url + '/auth/v1/logout', { method: 'POST', headers: headers(t.access_token), credentials: 'omit' })
        .catch(function () {});
    }
  };

  var api = REMOTE ? supa : local;

  // ---------- dates ----------
  // Local server stores UTC as "YYYY-MM-DD HH:MM:SS"; Supabase sends ISO with a time zone.
  function toDate(v) {
    if (!v) return null;
    var s = String(v);
    if (/^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(s)) s = s.replace(' ', 'T') + 'Z';
    var d = new Date(s);
    return isNaN(d) ? null : d;
  }
  var FMT = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
  function fmt(v) { var d = toDate(v); return d ? FMT.format(d) : '—'; }

  // ---------- screens ----------
  function showSignin(message) {
    $('dash').hidden = true; $('logout').hidden = true; $('signin').hidden = false;
    $('loginMsg').textContent = message || '';
    $('a-pass').value = '';
    $('a-user').focus();
  }
  function showDash(username) {
    $('signin').hidden = true; $('dash').hidden = false; $('logout').hidden = false;
    $('who').textContent = 'साइन इन: ' + String(username || '').slice(0, 120);
    load();
  }

  var USERS = [];

  function load() {
    $('userCount').textContent = 'लोड हो रहा है… / Loading…';
    api.data().then(function (r) {
      if (r.status === 401 || r.status === 403) return showSignin('सत्र समाप्त हुआ, फिर से साइन इन करें। / Session ended, please sign in again.');
      if (r.status !== 200 || !r.data) { $('userCount').textContent = 'डेटा लोड नहीं हुआ (' + r.status + '). / Could not load data.'; return; }
      USERS = Array.isArray(r.data.users) ? r.data.users : [];
      renderTiles();
      renderUsers();
      renderDaily(Array.isArray(r.data.daily) ? r.data.daily : []);
      renderColleges();
    }).catch(function () { $('userCount').textContent = 'सर्वर से संपर्क नहीं हो पाया। / Could not reach the server.'; });
  }

  function renderTiles() {
    var week = Date.now() - 7 * 864e5, visits = 0, active = 0, fresh = 0;
    USERS.forEach(function (u) {
      visits += +u.visit_count || 0;
      var l = toDate(u.last_seen_at), c = toDate(u.created_at);
      if (l && l.getTime() >= week) active++;
      if (c && c.getTime() >= week) fresh++;
    });
    $('tUsers').textContent = USERS.length;
    $('tVisits').textContent = visits;
    $('tActive').textContent = active;
    $('tNew').textContent = fresh;
  }

  function row(cells, numCols) {
    var tr = el('tr');
    cells.forEach(function (c, i) { tr.append(el('td', numCols.indexOf(i) >= 0 ? 'num' : '', c)); });
    return tr;
  }

  function renderUsers() {
    var q = $('search').value.trim().toLowerCase();
    var list = q ? USERS.filter(function (u) {
      return [u.name, u.college].join(' ').toLowerCase().indexOf(q) >= 0;
    }) : USERS;
    var frag = document.createDocumentFragment();
    list.forEach(function (u) {
      frag.append(row([u.name, u.college, String(+u.visit_count || 0), fmt(u.created_at), fmt(u.last_seen_at)], [2]));
    });
    if (!list.length) {
      var tr = el('tr'), td = el('td', 'empty', q ? 'कोई मेल नहीं / No match' : 'अभी कोई विद्यार्थी नहीं / No students yet');
      td.colSpan = 5; tr.append(td); frag.append(tr);
    }
    $('users').replaceChildren(frag);
    $('userCount').textContent = list.length + ' / ' + USERS.length + ' विद्यार्थी / students';
  }

  function renderDaily(daily) {
    var frag = document.createDocumentFragment();
    daily.forEach(function (d) { frag.append(row([String(d.day), String(d.visits), String(d.active_users)], [1, 2])); });
    if (!daily.length) { var tr = el('tr'), td = el('td', 'empty', '—'); td.colSpan = 3; tr.append(td); frag.append(tr); }
    $('daily').replaceChildren(frag);
  }

  function renderColleges() {
    var by = {};
    USERS.forEach(function (u) {
      var k = String(u.college || '—');
      by[k] = by[k] || { n: 0, v: 0 };
      by[k].n++; by[k].v += +u.visit_count || 0;
    });
    var keys = Object.keys(by).sort(function (a, b) { return by[b].n - by[a].n || a.localeCompare(b); });
    var frag = document.createDocumentFragment();
    keys.forEach(function (k) { frag.append(row([k, String(by[k].n), String(by[k].v)], [1, 2])); });
    if (!keys.length) { var tr = el('tr'), td = el('td', 'empty', '—'); td.colSpan = 3; tr.append(td); frag.append(tr); }
    $('colleges').replaceChildren(frag);
  }

  // ---------- events ----------
  $('loginForm').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var u = $('a-user').value.trim(), p = $('a-pass').value, btn = $('loginBtn');
    if (!u || !p) { $('loginMsg').textContent = 'दोनों भरें। / Fill in both fields.'; return; }
    btn.disabled = true; $('loginMsg').textContent = 'जाँच हो रही है… / Checking…';
    api.login(u, p).then(function (r) {
      btn.disabled = false;
      $('a-pass').value = '';
      if (r.status === 200) return showDash(r.data && r.data.username);
      $('loginMsg').textContent =
        r.status === 401 ? 'गलत यूज़रनेम या पासवर्ड। / Wrong username or password.' :
        r.status === 403 ? 'यह खाता एडमिन नहीं है। / This account is not an admin.' :
        r.status === 429 ? 'बहुत अधिक प्रयास। 15 मिनट बाद कोशिश करें। / Too many tries, wait 15 minutes.' :
        'साइन इन नहीं हो पाया (' + r.status + '). / Sign-in failed.';
    }).catch(function () {
      btn.disabled = false;
      $('loginMsg').textContent = 'सर्वर से संपर्क नहीं हो पाया। / Could not reach the server.';
    });
  });

  $('logout').addEventListener('click', function () {
    Promise.resolve(api.logout()).then(function () { USERS = []; showSignin('साइन आउट हो गया। / Signed out.'); });
  });
  $('refresh').addEventListener('click', load);
  $('search').addEventListener('input', renderUsers);

  // ---------- start ----------
  if (REMOTE) $('a-user-label').textContent = 'ईमेल / Email';
  api.me().then(function (r) {
    if (r.status === 200) showDash(r.data && r.data.username); else showSignin('');
  }).catch(function () { showSignin('सर्वर से संपर्क नहीं हो पाया। / Could not reach the server.'); });
})();
