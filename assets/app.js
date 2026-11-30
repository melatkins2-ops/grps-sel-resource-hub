/* GRPS SEL Resource Hub
   Pages are hash routes (#/, #/educators, #/families, #/scholars, #/library, #/mtss, #/about).
   Resources live in data/resources.json. Moments (the "What's happening right now?" pickers)
   are defined below and point at resources by exact name. */
(function () {
  'use strict';

  /* ---------- Labels ---------- */
  var NEEDS = [
    ['Build Belonging', 'Belonging'],
    ['Build Relationships', 'Relationships'],
    ['Manage Emotions', 'Calm & emotions'],
    ['Resolve Conflict', 'Conflict & repair'],
    ['Support Behavior', 'Behavior'],
    ['Support Attendance', 'Attendance'],
    ['Teach SEL', 'Teaching SEL'],
    ['Support a Family', 'Family support'],
    ['Adult SEL', 'Adult well-being'],
    ['Get Help Now', 'Get help now']
  ];
  var NEED_LABEL = {};
  NEEDS.forEach(function (n) { NEED_LABEL[n[0]] = n[1]; });

  var AUD = {
    staff: { label: 'Educator or support staff', match: ['Educator', 'Student Support Staff'] },
    leader: { label: 'School leader', match: ['School Leader'] },
    family: { label: 'Family or caregiver', match: ['Family/Caregiver'] },
    scholar: { label: 'Scholar', match: ['Scholar'] }
  };

  /* ---------- Moments ---------- */
  var M_EDU = [
    { label: 'A scholar is upset or dysregulated', sub: 'Classroom, hallway, lunch', need: 'Manage Emotions',
      title: 'Name it, then lower the volume.',
      text: 'Get to eye level and name what you see ("You look really frustrated"). Offer one calm choice: a grounding card or two minutes in the reset spot. Talk about what happened once they are settled.',
      res: ['GRPS Grounding Technique Cards', 'Color Chips Check-In', 'Teaching Kids How to Deal With Conflict'] },
    { label: 'Someone feels left out', sub: 'Belonging, new scholars', need: 'Build Belonging',
      title: 'Begin with a connection check-in.',
      text: 'Greet every scholar by name at the door. Ask: "What is one thing you want me to know about your day?" Listen without rushing to fix it.',
      res: ['Community-Building Questions for Scholars', 'CASEL Three Signature Practices', 'Greeting Frenzy'] },
    { label: 'Attendance is slipping', sub: 'Absences, late arrivals', need: 'Support Attendance',
      title: 'Ask before you assume.',
      text: 'Have a trusted adult check in privately: "We missed you. What has made it hard to get here?" Write down the barrier, then match the support to it.',
      res: ['GRPS Strive for Less Than 5 Playbook (March 2026)', 'Attendance Works — Root Causes Worksheet', 'Attendance Works — Teaching Attendance 2.0'] },
    { label: 'Conflict between scholars', sub: 'Friendships, repair', need: 'Resolve Conflict',
      title: 'Separate, settle, then repair.',
      text: 'Give each scholar space to calm down first. Then ask each one what happened, how it affected them, and what would help make it right.',
      res: ['CASEL — Restorative Practices and SEL Alignment', 'Helping Kids Through a Friendship Breakup', 'Four Corners'] },
    { label: 'Behavior keeps interrupting learning', sub: 'Routines, expectations', need: 'Support Behavior',
      title: 'Teach the expectation like a lesson.',
      text: 'Pick one routine that keeps breaking down. Model it, practice it, and notice out loud when scholars get it right, at least four times for every correction.',
      res: ['Center on PBIS — Resource Center', 'PBIS — The Student/Teacher Game', 'GRPS SEL Resources Library'] },
    { label: 'A family needs support', sub: 'Basic needs, mental health', need: 'Support a Family',
      title: 'Connect, don’t just refer.',
      text: 'Ask what would help most this week. Stay with the family while they make the first call to 2-1-1 or the school mental health team, so the first step actually happens.',
      res: ['Michigan 2-1-1', 'GRPS Mental Health Resources for Scholars & Families', 'GRPS Family and Community Engagement'] },
    { label: 'Planning SEL across the school', sub: 'Leaders and teams', need: 'Teach SEL',
      title: 'Start with what scholars already experience.',
      text: 'Walk a day in a scholar’s schedule. Where do welcomes, engaging strategies and intentional closings already happen? Build from those before adding anything new.',
      res: ['CASEL Schoolwide SEL Guide', 'Center on PBIS — Schoolwide PBIS', 'CASEL SEL Framework'] },
    { label: 'I need to recharge', sub: 'Adult well-being', need: 'Adult SEL',
      title: 'Take two minutes for yourself first.',
      text: 'Before the next class or meeting, take three slow breaths and name one thing that went well today. Calm adults help scholars find their calm.',
      res: ['Greater Good in Education', 'CDC — Managing Stress', 'CASEL Three Signature Practices'] }
  ];

  var M_FAM = [
    { label: 'My child has big feelings', sub: 'Meltdowns, worry, anger', need: 'Manage Emotions',
      title: 'Stay close, stay calm.',
      text: 'Name what you see: "You’re really upset." Keep your voice low and stay nearby. Wait until your child is settled to talk about what happened.',
      res: ['Sesame Workshop — Emotional Well-Being', 'GRPS Grounding Technique Cards', 'AAP — When Things Aren’t Perfect'] },
    { label: 'My child doesn’t want to go to school', sub: 'Worry, absences', need: 'Support Attendance',
      title: 'Listen first, then call the school.',
      text: 'Ask gently what feels hard about school right now, and really listen. Then call your child’s school. Together you can make a plan that fits.',
      res: ['GRPS Family and Community Engagement', 'GRPS Mental Health Resources for Scholars & Families', 'Michigan 2-1-1'] },
    { label: 'Friendship trouble', sub: 'Conflict, hurt feelings', need: 'Resolve Conflict',
      title: 'Help them name it before fixing it.',
      text: 'Ask what happened and how it felt. Help your child think of one thing they could say or do next, instead of solving it for them.',
      res: ['Helping Kids Through a Friendship Breakup', 'Teaching Kids How to Deal With Conflict'] },
    { label: 'We need help with food, housing or bills', sub: 'Local services', need: 'Support a Family',
      title: 'You don’t have to figure it out alone.',
      text: 'Call 2-1-1, or text your ZIP code to 898211, to find help near you. Your school’s family engagement team can help you take the next step too.',
      res: ['Michigan 2-1-1', 'Findhelp — Local Support Search', 'GRPS Family and Community Engagement'] },
    { label: 'I’m feeling stretched thin', sub: 'Caregiver well-being', need: 'Adult SEL',
      title: 'Your well-being matters too.',
      text: 'Take five quiet minutes for yourself today, and reach out to one person who has your back. Kids notice when the adults around them are cared for.',
      res: ['AAP — Feeling Overwhelmed with Parenting Demands?', 'AAP — When Things Aren’t Perfect', 'CDC — Managing Stress'] },
    { label: 'I’m worried about my child’s safety or mood', sub: 'Get help now', need: 'Get Help Now',
      title: 'Trust your instincts and reach out.',
      text: 'Call Network180 any time at 616-336-3909, or call or text 988. If anyone is in immediate danger, call 911.',
      res: ['Network180 Access Center', '988 Suicide & Crisis Lifeline', 'GRPS Mental Health Resources for Scholars & Families'] }
  ];

  var M_SCH = [
    { label: 'I feel stressed or upset', sub: 'Big feelings', need: 'Manage Emotions',
      title: 'Pause and breathe.',
      text: 'Breathe in for 4, hold for 4, breathe out for 4. Name the feeling in one word. Then tell an adult you trust how you’re doing.',
      res: ['GRPS Grounding Technique Cards', 'Crisis Text Line', 'GRPS Mental Health Resources for Scholars & Families'] },
    { label: 'Something happened with a friend', sub: 'Arguments, hurt feelings', need: 'Resolve Conflict',
      title: 'Cool down, then talk.',
      text: 'Give it a little time. When you’re ready, try: "I felt ___ when ___. Can we talk about it?" Your counselor or a teacher can help you plan what to say.',
      res: [], help: 'Talk with your school counselor, social worker, or any adult at school you trust.' },
    { label: 'I don’t feel like I belong', sub: 'Feeling left out', need: 'Build Belonging',
      title: 'Try one small step.',
      text: 'Sit with someone new at lunch, join a club, or ask a teacher: "What’s one way I could get involved?" Small steps add up.',
      res: [], help: 'A teacher, coach or counselor can help you find a club, team or group that fits you.' },
    { label: 'I’m worried about someone', sub: 'A friend, a classmate', need: 'Get Help Now',
      title: 'You don’t have to handle it alone.',
      text: 'Tell a trusted adult today. If someone might get hurt, use OK2SAY (text 652729) or call or text 988 right now.',
      res: ['OK2SAY — Michigan Student Safety', '988 Suicide & Crisis Lifeline', 'Crisis Text Line'] },
    { label: 'It’s hard to get to school', sub: 'Rides, sleep, worries', need: 'Support Attendance',
      title: 'Tell someone what’s in the way.',
      text: 'Rides, sleep, worries, family stuff: tell your teacher or counselor what’s making it hard. They can’t help with what they don’t know about.',
      res: ['GRPS Mental Health Resources for Scholars & Families'], help: 'Your school counselor or attendance team can help make a plan with you and your family.' },
    { label: 'I need to talk to someone now', sub: '24/7, free, private', need: 'Get Help Now',
      title: 'Reach out right now.',
      text: 'Call or text 988 any time. Or text HOME to 741741. If you are in danger right now, call 911.',
      res: ['988 Suicide & Crisis Lifeline', 'Crisis Text Line', 'Network180 Access Center'] }
  ];

  var DOORS = {
    educators: { name: 'Educators & staff', short: 'Educators', aud: ['staff', 'leader'], moments: M_EDU,
      eyebrow: 'For educators, support staff and leaders',
      title: 'Start with what’s happening in your classroom.',
      lede: 'Practical moves for tough moments, plus the tools your team needs for belonging, behavior, attendance and MTSS.' },
    families: { name: 'Families & caregivers', short: 'Families', aud: ['family'], moments: M_FAM,
      eyebrow: 'For families and caregivers',
      title: 'Support starts with a conversation.',
      lede: 'Simple ways to help with feelings at home, find local help, and partner with your child’s school.' },
    scholars: { name: 'Scholars', short: 'Scholars', aud: ['scholar'], moments: M_SCH,
      eyebrow: 'For scholars',
      title: 'Find a way forward.',
      lede: 'Ways to handle big feelings, fix a friendship, and get help from someone you trust, any time.' }
  };
  var HOME_MOMENTS = [M_EDU[0], M_EDU[1], M_EDU[2], M_EDU[3], M_EDU[5], M_EDU[7]];

  /* ---------- Helpers ---------- */
  var RES = [];
  var BY_NAME = {};
  var app = document.getElementById('app');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function arrow() {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B8470F" stroke-width="2.4" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  }
  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key) || 'null');
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (e) { return val === undefined ? null : false; }
  }
  function audMatches(r, keys) {
    if (!keys || !keys.length) return true;
    return keys.some(function (k) { return AUD[k].match.some(function (a) { return r.aud.indexOf(a) > -1; }); });
  }
  function parseHash() {
    var h = location.hash || '#/';
    var q = {};
    var i = h.indexOf('?');
    var path = (i > -1 ? h.slice(0, i) : h).replace(/^#\/?/, '');
    if (i > -1) h.slice(i + 1).split('&').forEach(function (p) {
      var kv = p.split('=');
      if (kv[0]) q[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || '').replace(/\+/g, ' '));
    });
    return { path: path, q: q };
  }
  function libLink(need, audKeys) {
    var parts = [];
    if (need) parts.push('need=' + encodeURIComponent(need));
    if (audKeys && audKeys.length) parts.push('aud=' + audKeys.join(','));
    return '#/library' + (parts.length ? '?' + parts.join('&') : '');
  }

  /* ---------- Moment picker ---------- */
  function momentCount(m, audKeys) {
    return RES.filter(function (r) { return r.need.indexOf(m.need) > -1 && audMatches(r, audKeys); }).length;
  }
  function momentPanel(m, audKeys) {
    var items = m.res.map(function (n) { return BY_NAME[n]; }).filter(Boolean);
    var list = items.map(function (r) {
      return '<a class="mini" href="' + esc(r.url) + '" target="_blank" rel="noopener"><span><b>' + esc(r.name) + '</b><span class="src">' + esc(r.source) + ' · ' + esc(r.type) + '</span></span>' + arrow() + '<span class="sr"> (opens in a new tab)</span></a>';
    }).join('');
    var n = momentCount(m, audKeys);
    return '<p class="eyebrow">Try this today</p>' +
      '<h3>' + esc(m.title) + '</h3><p class="try">' + esc(m.text) + '</p>' +
      (m.help ? '<p class="note"><strong>Who can help:</strong> ' + esc(m.help) + '</p>' : '') +
      (list ? '<p class="label">Best resources for this</p><div class="mini-list">' + list + '</div>' : '') +
      (n > items.length ? '<a class="see-all" href="' + libLink(m.need, audKeys) + '">See all ' + n + ' resources for ' + esc(NEED_LABEL[m.need].toLowerCase()) + ' →</a>' : '');
  }
  function momentsBlock(id, heading, intro, moments, audKeys, selected) {
    var sel = Math.max(0, Math.min(moments.length - 1, selected || 0));
    var btns = moments.map(function (m, i) {
      return '<button type="button" class="moment" data-i="' + i + '" aria-pressed="' + (i === sel) + '" aria-controls="' + id + '-panel">' + esc(m.label) + '<small>' + esc(m.sub) + '</small></button>';
    }).join('');
    return '<section class="moments-section" id="' + id + '" aria-labelledby="' + id + '-h"><div class="wrap">' +
      '<div class="moments-head"><h2 class="h2" id="' + id + '-h">' + heading + '</h2><p>' + intro + '</p></div>' +
      '<div class="moments"><div class="moment-list" role="group" aria-label="Choose a situation">' + btns + '</div>' +
      '<div class="moment-panel" id="' + id + '-panel" aria-live="polite">' + momentPanel(moments[sel], audKeys) + '</div></div>' +
      '</div></section>';
  }
  function wireMoments(id, moments, audKeys) {
    var root = document.getElementById(id);
    if (!root) return;
    var panel = document.getElementById(id + '-panel');
    root.querySelectorAll('.moment').forEach(function (b) {
      b.addEventListener('click', function () {
        root.querySelectorAll('.moment').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        panel.innerHTML = momentPanel(moments[+b.dataset.i], audKeys);
        if (window.matchMedia('(max-width: 760px)').matches) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ---------- Pages ---------- */
  var ICONS = {
    educators: '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" aria-hidden="true"><path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M7 9.5V15c0 1.5 2.5 3 5 3s5-1.5 5-3V9.5"/></svg>',
    families: '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" aria-hidden="true"><circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M2.5 20c.5-4 2.8-6 5.5-6s5 2 5.5 6M13.5 20c.4-3 1.8-4.6 3.5-4.6s3.1 1.6 3.5 4.6"/></svg>',
    scholars: '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z"/></svg>'
  };
  var PHOTO_CLASS = { educators: 'p-edu', families: 'p-fam', scholars: 'p-sch' };
  /* Door photos come from the GRPS photo library (1200x600 JPEGs in assets/photos/). Set one to '' to show a color panel instead. */
  var PHOTOS = { educators: 'assets/photos/educators.jpg', families: 'assets/photos/families.jpg', scholars: 'assets/photos/scholars.jpg' };

  function door(key, quickIdx, cta) {
    var d = DOORS[key];
    var photo = PHOTOS[key] ? ' style="background-image:linear-gradient(180deg,rgba(8,44,78,0) 45%,rgba(8,44,78,.8)),url(' + PHOTOS[key] + ')"' : '';
    var quick = quickIdx.map(function (i) {
      return '<li><a href="#/' + key + '?m=' + i + '">' + esc(d.moments[i].label) + '<span aria-hidden="true">→</span></a></li>';
    }).join('');
    return '<article class="door"><div class="door-photo ' + PHOTO_CLASS[key] + '"' + photo + '>' + (PHOTOS[key] ? '' : ICONS[key]) +
      '<span class="kicker">' + esc(d.eyebrow) + '</span></div>' +
      '<div class="door-body"><h2>' + esc(d.name) + '</h2><p>' + esc(d.lede) + '</p>' +
      '<ul class="quick">' + quick + '</ul>' +
      '<a class="btn" href="#/' + key + '">' + esc(cta) + '</a></div></article>';
  }

  function renderHome() {
    document.title = 'GRPS SEL Resource Hub';
    app.innerHTML =
      '<section class="hero"><div class="wrap">' +
        '<h1 class="display">Every connection<br>changes something.</h1>' +
        '<p class="lede">Social and emotional learning ideas for the moments that matter in a scholar’s day. Start with who you are.</p>' +
      '</div></section>' +
      '<div class="wrap"><div class="doors">' +
        door('educators', [0, 1, 2], 'Open the educator toolkit') +
        door('families', [0, 1, 3], 'Open family resources') +
        door('scholars', [0, 1, 3], 'Open the scholar space') +
      '</div></div>' +
      momentsBlock('now', 'What’s happening right now?', 'Pick a moment. You’ll get one thing to try today and the few resources worth your time.', HOME_MOMENTS, null, 0);
    wireMoments('now', HOME_MOMENTS, null);
  }

  function renderDoor(key, q) {
    var d = DOORS[key];
    document.title = d.name + ' · GRPS SEL Resource Hub';
    var m = q.m != null ? parseInt(q.m, 10) || 0 : 0;
    var extra = '';
    if (key === 'educators') {
      extra = '<section class="section"><div class="wrap"><h2 class="h2" style="margin-bottom:18px">Team and schoolwide tools</h2><div class="cards2">' +
        '<a class="card" href="#/mtss"><h3>MTSS team guide</h3><p>Move from a concern to a support that works, in six steps, with a worked attendance example and space for your team’s notes.</p><span class="go">Open the guide →</span></a>' +
        '<a class="card" href="' + libLink('', ['leader']) + '"><h3>Schoolwide SEL for leaders</h3><p>Implementation guides for aligning SEL with PBIS, restorative practice, adult SEL and MTSS.</p><span class="go">See leader resources →</span></a>' +
        '<a class="card" href="https://casel.org/what-is-sel/" target="_blank" rel="noopener"><h3>The CASEL framework</h3><p>The five SEL competencies and the settings where scholars learn them.</p><span class="go">Visit CASEL ↗<span class="sr"> (opens in a new tab)</span></span></a>' +
        '</div></div></section>';
    }
    app.innerHTML =
      '<section class="page-head"><div class="wrap"><div class="titles"><a class="crumb" href="#/">← Home</a>' +
        '<p class="eyebrow">' + esc(d.eyebrow) + '</p><h1 class="display">' + esc(d.title) + '</h1></div>' +
        '<p class="lede">' + esc(d.lede) + '</p></div></section>' +
      momentsBlock('door-now', 'What’s happening right now?', key === 'scholars' ? 'Pick what fits. There’s no wrong answer.' : 'Pick a moment to see one thing to try and the best resources for it.', d.moments, d.aud, m) +
      extra +
      '<section class="section" aria-labelledby="all-h"><div class="wrap"><h2 class="h2" id="all-h" style="margin-bottom:18px">All ' + esc(d.short.toLowerCase()) + ' resources</h2>' +
        libraryBlock({ aud: d.aud, need: '', q: '' }, true) + '</div></section>';
    wireMoments('door-now', d.moments, d.aud);
    wireLibrary(true);
    if (q.m != null) {
      var el = document.getElementById('door-now');
      if (el) setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 0);
    }
  }

  /* ---------- Library ---------- */
  var lib = { aud: [], need: '', q: '' };
  function filterRes() {
    var words = lib.q.toLowerCase().split(/\s+/).filter(Boolean);
    return RES.filter(function (r) {
      if (lib.need && r.need.indexOf(lib.need) < 0) return false;
      if (!audMatches(r, lib.aud)) return false;
      if (!words.length) return true;
      var hay = (r.name + ' ' + r.desc + ' ' + r.source + ' ' + r.type + ' ' + r.need.map(function (n) { return n + ' ' + NEED_LABEL[n]; }).join(' ')).toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) > -1; });
    });
  }
  function resultsHTML() {
    var list = filterRes();
    var desc = [];
    if (lib.need) desc.push(NEED_LABEL[lib.need]);
    if (lib.q) desc.push('“' + lib.q + '”');
    var head = '<p class="count" role="status"><strong>' + list.length + ' resource' + (list.length === 1 ? '' : 's') + '</strong>' + (desc.length ? ' · ' + esc(desc.join(' · ')) : '') + '</p>';
    if (!list.length) {
      return head + '<div class="empty"><h3>Nothing matches yet.</h3><p>Try a different word, or clear the filters to see everything.</p><button type="button" class="btn ghost" data-clear>Clear filters</button></div>';
    }
    return head + '<ul class="res-list">' + list.map(function (r) {
      return '<li class="res"><div class="main"><a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.name) + '<span class="sr"> (opens in a new tab)</span></a><p>' + esc(r.desc) + '</p></div>' +
        '<div class="tags"><span class="tag">' + esc(r.source) + '</span><span class="tag type">' + esc(r.type) + '</span></div></li>';
    }).join('') + '</ul>';
  }
  function libraryBlock(state, fixedAud) {
    lib = { aud: state.aud.slice(), need: state.need, q: state.q };
    var pool = RES.filter(function (r) { return audMatches(r, fixedAud ? lib.aud : null); });
    var chips = '<button type="button" class="chip" data-need="" aria-pressed="' + (!lib.need) + '">All</button>' +
      NEEDS.filter(function (n) { return pool.some(function (r) { return r.need.indexOf(n[0]) > -1; }); }).map(function (n) {
        return '<button type="button" class="chip" data-need="' + esc(n[0]) + '" aria-pressed="' + (lib.need === n[0]) + '">' + esc(n[1]) + '</button>';
      }).join('');
    var checks = fixedAud ? '' : '<div><p class="label" id="aud-l">I am a…</p><div class="checks" role="group" aria-labelledby="aud-l">' +
      Object.keys(AUD).map(function (k) {
        return '<label><input type="checkbox" value="' + k + '"' + (lib.aud.indexOf(k) > -1 ? ' checked' : '') + '> ' + esc(AUD[k].label) + '</label>';
      }).join('') + '</div></div>';
    return '<div class="lib">' +
      '<div class="filters"><div><p class="label" id="need-l">What do you need?</p><div class="chips" role="group" aria-labelledby="need-l">' + chips + '</div></div>' + checks + '</div>' +
      '<div class="results"><label class="search"><span class="sr">Search resources</span>' +
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#415A70" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>' +
        '<input type="search" id="lib-q" placeholder="Try “calm”, “attendance”, “friendship”…" value="' + esc(lib.q) + '" autocomplete="off"></label>' +
        '<div id="lib-results">' + resultsHTML() + '</div></div></div>';
  }
  function wireLibrary(fixedAud) {
    var out = document.getElementById('lib-results');
    function refresh(syncUrl) {
      out.innerHTML = resultsHTML();
      if (syncUrl && !fixedAud) {
        var parts = [];
        if (lib.need) parts.push('need=' + encodeURIComponent(lib.need));
        if (lib.aud.length) parts.push('aud=' + lib.aud.join(','));
        if (lib.q) parts.push('q=' + encodeURIComponent(lib.q));
        var h = '#/library' + (parts.length ? '?' + parts.join('&') : '');
        if (h !== location.hash) { skipNext = true; history.replaceState(null, '', h); skipNext = false; }
      }
    }
    app.querySelectorAll('.chip').forEach(function (c) {
      c.addEventListener('click', function () {
        lib.need = c.dataset.need;
        app.querySelectorAll('.chip').forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
        refresh(true);
      });
    });
    app.querySelectorAll('.checks input').forEach(function (i) {
      i.addEventListener('change', function () {
        lib.aud = Array.prototype.filter.call(app.querySelectorAll('.checks input'), function (x) { return x.checked; }).map(function (x) { return x.value; });
        refresh(true);
      });
    });
    var qi = document.getElementById('lib-q');
    var t;
    qi.addEventListener('input', function () { clearTimeout(t); t = setTimeout(function () { lib.q = qi.value.trim(); refresh(true); }, 150); });
    out.addEventListener('click', function (e) {
      if (!e.target.closest('[data-clear]')) return;
      lib.need = ''; lib.q = ''; qi.value = '';
      if (!fixedAud) { lib.aud = []; app.querySelectorAll('.checks input').forEach(function (x) { x.checked = false; }); }
      app.querySelectorAll('.chip').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.need === '')); });
      refresh(true);
      qi.focus();
    });
  }
  function renderLibrary(q) {
    document.title = 'All resources · GRPS SEL Resource Hub';
    var aud = (q.aud || '').split(',').filter(function (k) { return AUD[k]; });
    var need = NEED_LABEL[q.need] ? q.need : '';
    app.innerHTML =
      '<section class="page-head"><div class="wrap"><div class="titles"><a class="crumb" href="#/">← Home</a>' +
        '<p class="eyebrow">Resource library</p><h1 class="display">Find an SEL resource</h1></div>' +
        '<p class="lede">' + RES.length + ' resources chosen for GRPS educators, families and scholars. Search, or narrow by need and by who you are.</p></div></section>' +
      '<section class="section"><div class="wrap">' + libraryBlock({ aud: aud, need: need, q: q.q || '' }, false) + '</div></section>';
    wireLibrary(false);
  }

  /* ---------- MTSS ---------- */
  var STAGES = [
    ['Define need', 'What is the specific concern?', 'Describe the observable concern and its effect on access, engagement or learning.',
      'A middle-school scholar attended 12 of the past 20 school days. Most absences were on Mondays and Tuesdays. The team looks at the pattern without assuming a cause.'],
    ['Understand', 'What is contributing?', 'Look across the evidence and the scholar’s and family’s perspectives. Don’t assume the cause.',
      'The scholar says it’s hard to get going after weekend schedule changes. The family describes unreliable transportation. The team checks attendance by day and asks what has helped before.'],
    ['Match', 'What support addresses the barrier?', 'Choose a doable strategy that responds to the need, with an owner and how often it happens.',
      'School and family agree on a two-week arrival plan: a named staff member checks in Monday mornings, and the family gets transportation resource information.'],
    ['Implement', 'What will actually happen?', 'Say who provides the support, when it starts, and how you’ll check it happened as planned.',
      'The attendance lead coordinates; a staff member does the Monday check-in; the family picks how they want to be contacted. The team confirms what actually happened.'],
    ['Monitor', 'What evidence will show progress?', 'Name the measure, the baseline, the review date and who collects the data.',
      'Baseline is 12 of 20 days (60%). For two weeks the team reviews daily attendance and whether the supports happened, then checks in with the scholar and family.'],
    ['Decide', 'What should change next?', 'Review the evidence and decide to continue, modify, intensify or fade the support.',
      'If attendance improves and the plan happened consistently, continue briefly and reassess. If not, revisit the barrier with the scholar and family and change the support, rather than just adding referrals.']
  ];
  var PLAN_KEY = 'grps-sel-mtss-plan-v2';
  function renderMtss() {
    document.title = 'MTSS team guide · GRPS SEL Resource Hub';
    var saved = store(PLAN_KEY) || { notes: [], decision: '' };
    var stages = STAGES.map(function (s, i) {
      return '<li><details class="stage"' + (i === 0 ? ' open' : '') + '><summary><span class="n">0' + (i + 1) + '</span><span class="t"><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></span>' +
        '<svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>' +
        '<div class="inner"><p>' + esc(s[2]) + '</p><div class="example" data-example><b>Worked example (fictional)</b>' + esc(s[3]) + '</div>' +
        '<label for="note-' + i + '" class="label" style="margin:4px 0 0">Your team’s notes</label><textarea id="note-' + i + '" data-note="' + i + '">' + esc(saved.notes[i] || '') + '</textarea>' +
        (i === 5 ? '<p class="label" style="margin:4px 0 0" id="dec-l">Decision</p><div class="decide" role="group" aria-labelledby="dec-l">' +
          ['Continue', 'Modify', 'Intensify', 'Fade / exit'].map(function (d) { return '<button type="button" class="chip" data-decision="' + d + '" aria-pressed="' + (saved.decision === d) + '">' + d + '</button>'; }).join('') + '</div>' : '') +
        '</div></details></li>';
    }).join('');
    app.innerHTML =
      '<section class="page-head"><div class="wrap"><div class="titles"><a class="crumb" href="#/educators">← Educators &amp; staff</a>' +
        '<p class="eyebrow">MTSS team guide</p><h1 class="display">From a concern to a support that works.</h1></div>' +
        '<p class="lede">Start with the need, not the tier. Work through six steps as a team, using the fictional attendance example as a model.</p></div></section>' +
      '<section class="section"><div class="wrap">' +
        '<div class="tiers">' +
          '<div class="tier t1"><b>Tier 1 · All scholars</b><h3>Universal</h3><p>Strong core instruction, SEL, positive relationships and schoolwide systems.</p></div>' +
          '<div class="tier t2"><b>Tier 2 · Some scholars</b><h3>Targeted</h3><p>Additional supports matched to identified needs.</p></div>' +
          '<div class="tier t3"><b>Tier 3 · Few scholars</b><h3>Intensive</h3><p>Individualized, intensive supports and coordinated resources.</p></div>' +
        '</div></div></section>' +
      '<section class="section"><div class="wrap" style="max-width:900px">' +
        '<p class="note">Notes are saved only in this browser. Do not enter scholar names or other identifying information.</p>' +
        '<label style="display:flex;gap:10px;align-items:center;min-height:40px;margin-bottom:12px"><input type="checkbox" id="show-ex" checked style="width:20px;height:20px;accent-color:#0B3A66"> Show the worked example</label>' +
        '<ol class="stages">' + stages + '</ol>' +
        '<div class="plan-actions"><button type="button" class="btn" id="save-plan">Save my notes</button><button type="button" class="btn ghost" id="review-plan">Review my plan</button><button type="button" class="btn ghost" id="clear-plan">Clear notes</button><span class="status" id="plan-status" role="status"></span></div>' +
        '<div id="plan-out"></div>' +
      '</div></section>';

    var decision = saved.decision || '';
    var status = document.getElementById('plan-status');
    function collect() {
      return { notes: Array.prototype.map.call(app.querySelectorAll('[data-note]'), function (t) { return t.value; }), decision: decision };
    }
    document.getElementById('show-ex').addEventListener('change', function (e) {
      app.querySelectorAll('[data-example]').forEach(function (x) { x.hidden = !e.target.checked; });
    });
    app.querySelectorAll('[data-decision]').forEach(function (b) {
      b.addEventListener('click', function () {
        decision = b.dataset.decision;
        app.querySelectorAll('[data-decision]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      });
    });
    document.getElementById('save-plan').addEventListener('click', function () {
      status.textContent = store(PLAN_KEY, collect()) ? 'Saved in this browser.' : 'This browser would not save notes. Copy them somewhere safe.';
    });
    document.getElementById('clear-plan').addEventListener('click', function () {
      app.querySelectorAll('[data-note]').forEach(function (t) { t.value = ''; });
      decision = '';
      app.querySelectorAll('[data-decision]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      store(PLAN_KEY, { notes: [], decision: '' });
      document.getElementById('plan-out').innerHTML = '';
      status.textContent = 'Notes cleared.';
    });
    document.getElementById('review-plan').addEventListener('click', function () {
      var p = collect();
      var rows = STAGES.map(function (s, i) { return '<dt>' + esc(s[0]) + '</dt><dd>' + (p.notes[i] ? esc(p.notes[i]) : '<em>Not filled in yet</em>') + '</dd>'; }).join('') +
        '<dt>Decision</dt><dd>' + (p.decision ? esc(p.decision) : '<em>Not chosen yet</em>') + '</dd>';
      var out = document.getElementById('plan-out');
      out.innerHTML = '<div class="plan-summary" tabindex="-1"><h2 class="h2" style="font-size:24px;margin-bottom:6px">Your plan</h2>' +
        '<p style="margin:0 0 16px;color:#415A70">Check: does this describe a real support, with an owner, a schedule and a way to check progress, and not just a referral?</p><dl>' + rows + '</dl></div>';
      out.firstChild.focus();
    });
  }

  /* ---------- About ---------- */
  function renderAbout() {
    document.title = 'About · GRPS SEL Resource Hub';
    app.innerHTML =
      '<section class="page-head"><div class="wrap"><div class="titles"><a class="crumb" href="#/">← Home</a>' +
        '<p class="eyebrow">About</p><h1 class="display">Why this hub exists</h1></div></div></section>' +
      '<section class="section"><div class="wrap prose">' +
        '<p>Social and emotional learning is how scholars and adults learn to understand their feelings, build relationships and make caring, responsible decisions. In GRPS it happens all day, in welcomes at the door, in how conflicts get repaired, and in how schools partner with families.</p>' +
        '<p>This hub gathers a short list of trusted, practical resources so educators, families and scholars can find something useful in the moment they need it, without searching through long lists.</p>' +
        '<h2 class="h2" style="margin:28px 0 8px">The five SEL competencies</h2>' +
        '<p>GRPS uses the CASEL framework:</p>' +
        '<div class="comp"><span class="tag">Self-awareness</span><span class="tag">Self-management</span><span class="tag">Social awareness</span><span class="tag">Relationship skills</span><span class="tag">Responsible decision-making</span></div>' +
        '<p><a href="https://casel.org/what-is-sel/" target="_blank" rel="noopener">Learn about the CASEL framework ↗<span class="sr"> (opens in a new tab)</span></a></p>' +
        '<h2 class="h2" style="margin:28px 0 8px">How resources are chosen</h2>' +
        '<p>Each resource is free, practical, and from GRPS or a trusted organization. Duplicates are removed, and links are checked when the list is updated. The full list lives in <code>data/resources.json</code> in the site’s GitHub repository.</p>' +
        '<p>Resource list last reviewed November 2026. Maintained by GRPS Community &amp; Student Affairs.</p>' +
        '<p><a class="btn" href="https://grps.org/departments/sel/" target="_blank" rel="noopener">GRPS SEL department ↗<span class="sr"> (opens in a new tab)</span></a></p>' +
      '</div></section>';
  }

  /* ---------- Router ---------- */
  var LEGACY = { home: '#/', finder: '#/library', educators: '#/educators', families: '#/families', scholars: '#/scholars', mtss: '#/mtss', schoolwide: '#/library?aud=leader', adult: '#/library?need=Adult%20SEL', about: '#/about' };
  var skipNext = false;
  var navLinks = document.querySelectorAll('.nav a');
  var nav = document.getElementById('nav');
  var menuBtn = document.getElementById('menu-btn');

  function route() {
    if (skipNext) return;
    var raw = location.hash.replace(/^#/, '');
    if (raw && raw.charAt(0) !== '/') {
      if (LEGACY[raw]) { location.replace(LEGACY[raw]); return; }
      var target = document.getElementById(raw);
      if (target) { target.scrollIntoView(); return; }
    }
    var h = parseHash();
    var page = h.path.split('/')[0];
    if (page === 'educators' || page === 'families' || page === 'scholars') renderDoor(page, h.q);
    else if (page === 'library') renderLibrary(h.q);
    else if (page === 'mtss') renderMtss();
    else if (page === 'about') renderAbout();
    else renderHome();
    navLinks.forEach(function (a) {
      var p = a.getAttribute('href').replace(/^#\//, '');
      if (p === page || (page === 'mtss' && p === 'educators')) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    if (h.q.m == null) window.scrollTo(0, 0);
    document.getElementById('main').focus({ preventScroll: true });
  }

  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  function start(data) {
    RES = data;
    RES.forEach(function (r) { BY_NAME[r.name] = r; });
    [M_EDU, M_FAM, M_SCH].forEach(function (set) {
      set.forEach(function (m) { m.res.forEach(function (n) { if (!BY_NAME[n]) console.warn('Moment resource not found in data/resources.json:', n); }); });
    });
    window.addEventListener('hashchange', route);
    route();
  }

  fetch('data/resources.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(start)
    .catch(function () {
      app.innerHTML = '<section class="section"><div class="wrap"><h1 class="h2">The resource list didn’t load.</h1><p>Please refresh the page. If someone needs help right now, call or text 988.</p></div></section>';
    });
})();
