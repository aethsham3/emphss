/* EMPHSS Bawli Saaj — dynamic site data + public render + admin panel.
   No build step, no external backend. All edits save to localStorage.
   Admin password is NEVER hardcoded: on first use the admin sets it,
   and only a salted SHA-256 hash is stored. */
'use strict';

var STORE_KEY = 'emphss_site_v1';
var AUTH_KEY = 'emphss_admin_auth_v1';
var ADMIN_EMAIL = 'aethsham3@gmail.com';
var CLASSES = ['Nursery', 'LKG', 'UKG', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'];

/* ---------- Default content: the owner's own 15-section detail ---------- */
var DEFAULT_DATA = {
  settings: {
    schoolName: 'English Medium Public Higher Secondary School',
    shortName: 'EMPHSS, Bawli Saaj',
    tagline: 'Excellence in Education Since 2002',
    motto: 'Education for Excellence',
    owner: 'Ahtasham Bhatti',
    incharge: 'Khalid Latief',
    phone: '+91 97979 68278',
    address: 'Bawli Saaj, Thanamandi, Rajouri, Jammu & Kashmir 185212',
    hours: '8:00 am – 3:00 pm, Monday to Saturday (Sunday Closed)',
    board: 'JKBOSE',
    classesRange: 'Nursery to Class 12',
    admissionsText: 'Admissions Open 2026–27'
  },
  stats: [
    { value: '2002', label: 'Established' },
    { value: '600+', label: 'Students' },
    { value: '25', label: 'Teaching Staff' },
    { value: '6', label: 'School Buses' },
    { value: '2', label: 'Campus Buildings' },
    { value: '2,000+', label: 'Library Books' },
    { value: 'Nursery–12', label: 'Classes' },
    { value: 'JKBOSE', label: 'Board' }
  ],
  sections: [
    { id: 'about', title: '1. About Our School', image: 'assets/building-wide.jpg', imageTitle: 'EMPHSS campus, Bawli Saaj', body: 'English Medium Public Higher Secondary School (EMPHSS), Bawli Saaj, is an educational institution dedicated to providing quality education and building a strong foundation for the future of young learners. Established in 2002, the school has been serving the educational needs of students in Bawli Saaj, Thanamandi, Rajouri, Jammu & Kashmir.\n\nWith a commitment to academic excellence, discipline, personal development and moral values, EMPHSS aims to create an environment where students can learn, grow, discover their abilities and prepare themselves for future opportunities.\n\nOver the years, the school has continued to develop its educational facilities and learning environment. Today, it serves a community of more than 600 students, supported by a dedicated team of 25 teaching staff members and a school transport fleet of 6 buses.', bullets: [] },
    { id: 'vision', title: '2. Our Vision', body: 'Our vision is to become a leading centre of quality education where every student receives opportunities to develop knowledge, confidence, creativity, leadership and a strong sense of responsibility.\n\nWe aspire to prepare students not only for academic success but also for the challenges of a changing world.', bullets: [] },
    { id: 'mission', title: '3. Our Mission', body: 'Our mission is to provide a supportive, disciplined and student-focused learning environment through:', bullets: ['Quality education and effective teaching.', 'Strong academic foundations.', 'Individual attention and student support.', 'Development of communication and leadership skills.', 'Encouragement of creativity and critical thinking.', 'Moral education, discipline and good manners.', 'Equal opportunities for students to discover their potential.'] },
    { id: 'academics', title: '4. Academic Excellence', body: 'EMPHSS provides education from Nursery to Class 12, following the Jammu and Kashmir Board of School Education (JKBOSE) curriculum.\n\nOur academic approach focuses on developing conceptual understanding, subject knowledge, confidence and independent thinking.\n\nWe aim to make learning meaningful and engaging so that students can build the knowledge and skills required for higher education and future careers.', bullets: [] },
    { id: 'faculty', title: '5. Our Teaching Faculty', body: 'The school is supported by a team of 25 teaching staff members who contribute to students\' academic development and overall learning experience.\n\nOur focus is on maintaining a positive teacher-student relationship, encouraging classroom participation and helping students understand concepts effectively.\n\nWe believe that teachers play an important role in shaping students\' knowledge, confidence, discipline and future aspirations.', bullets: [] },
    { id: 'leadership', title: '6. School Leadership and Administration', body: 'The school operates with a focus on responsible leadership, effective administration and continuous development.\n\nOwner: Ahtasham Bhatti\nSchool Incharge: Khalid Latief\n\nThe school leadership aims to maintain educational standards, support teachers, strengthen administration and provide students with a positive learning environment.', bullets: [] },
    { id: 'campus', title: '7. Campus and Learning Environment', body: 'EMPHSS has developed its campus facilities over the years to support teaching, learning and student activities.\n\nThe school operates across two campus buildings in the Bawli Saaj area, providing space for academic activities and the daily functioning of the institution.\n\nWe aim to maintain a welcoming, organised and disciplined environment where students feel encouraged to participate, learn and improve.', bullets: [] },
    { id: 'library', title: '8. Library and Reading Culture', body: 'The school promotes reading and knowledge beyond classroom textbooks.\n\nIts library, with a collection of more than 2,000 books as previously reported, supports students in developing reading habits, improving vocabulary and exploring different subjects.\n\nWe encourage students to develop curiosity and make reading a regular part of their learning journey.', bullets: [] },
    { id: 'transport', title: '9. Transportation Facilities', body: 'To support students travelling from different surrounding areas, EMPHSS provides school transportation facilities.\n\nThe school operates a fleet of 6 buses, helping students travel to and from school.\n\nOur aim is to make daily commuting more convenient for students and parents.', bullets: [] },
    { id: 'activities', title: '10. Co-Curricular Activities and Student Development', body: 'Education is not limited to textbooks and examinations. We believe students should also get opportunities to develop their interests, confidence and abilities.\n\nThe school encourages participation in activities that support:', bullets: ['Communication and public speaking.', 'Creativity and self-expression.', 'Teamwork and cooperation.', 'Leadership and responsibility.', 'Sportsmanship and discipline.', 'Cultural and educational participation.', 'These experiences help students develop skills that are valuable throughout life.'] },
    { id: 'discipline', title: '11. Discipline and Moral Values', body: 'At EMPHSS, discipline, respect, honesty and responsibility are important parts of the educational environment.\n\nWe encourage students to respect teachers, classmates, parents and the wider community.\n\nOur aim is to help students become responsible individuals who value education, understand their duties and contribute positively to society.', bullets: [] },
    { id: 'parents', title: '12. Partnership with Parents', body: 'We recognise that parents and teachers share an important responsibility in a child\'s education.\n\nEMPHSS values communication and cooperation with parents to support students\' academic progress, behaviour and overall development.\n\nWe believe that a strong partnership between home and school creates a better foundation for student success.', bullets: [] },
    { id: 'numbers', title: '13. Our Strength in Numbers', body: '', bullets: ['Established: 2002', 'Students: 600+', 'Teaching Staff: 25', 'School Buses: 6', 'Campus Buildings: 2', 'Library Collection: 2,000+ books (previously reported)', 'Classes: Nursery to 12', 'Board: JKBOSE'] },
    { id: 'future', title: '14. Our Commitment to the Future', body: 'As education continues to evolve, EMPHSS remains committed to improving its academic environment, strengthening educational practices and creating better opportunities for students.\n\nOur goal is to encourage every learner to recognise their abilities, work towards their ambitions and move forward with confidence.\n\nWe believe that every child has the potential to achieve something meaningful when given the right guidance, encouragement and opportunities.', bullets: [] },
    { id: 'why', title: '15. Why Choose EMPHSS?', body: '', bullets: ['Established educational institution serving the community since 2002.', 'Education from Nursery to Class 12.', 'JKBOSE-based academic curriculum.', 'More than 600 students.', 'Dedicated teaching team of 25 members.', 'School transportation through 6 buses.', 'Library and reading resources.', 'Focus on discipline, values and student development.', 'Two campus buildings supporting school activities.'] },
    { id: 'message', title: 'Our Message', body: 'At English Medium Public Higher Secondary School, Bawli Saaj, we believe that education is the foundation of a brighter future.\n\nFor more than two decades, our aim has been to support young minds through learning, discipline, knowledge and personal development.\n\nEMPHSS – Excellence in Education Since 2002.\n\nEducation for Excellence.', bullets: [] }
  ],
  gallery: [
    { src: 'assets/banner.jpg', title: 'English Medium Public Higher Secondary School, Bawli Saaj' },
    { src: 'assets/building-wide.jpg', title: 'School building, Bawli Saaj' },
    { src: 'assets/building-wide2.jpg', title: 'School campus on the hill' },
    { src: 'assets/building-closeup.jpg', title: 'English Medium Public Higher Secondary School Bawli' }
  ],
  notices: [
    { id: 'n1', title: 'Admissions Open 2026–27', body: 'Admissions are open for Nursery to Class 12 for the academic session 2026–27. Please fill the admission enquiry form below or call the school office.', date: '2026-12-11' }
  ],
  enquiries: []
};

/* ---------- Storage ---------- */
function loadData() {
  try {
    var raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      var d = JSON.parse(raw);
      if (d && d.settings && Array.isArray(d.sections)) return d;
    }
  } catch (e) { /* fall through to defaults */ }
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}
function saveData() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch (e) { alert('Could not save: browser storage is full or blocked.'); }
}
var data = loadData();

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function paras(text) {
  return String(text || '').split(/\n\s*\n/).filter(function (p) { return p.trim(); })
    .map(function (p) { return '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>'; }).join('');
}
function bullets(list) {
  if (!list || !list.length) return '';
  return '<ul>' + list.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>';
}
function uid(prefix) { return prefix + Date.now().toString(36) + Math.floor(Math.random() * 1000); }

/* ---------- Public render ---------- */
function renderPublic() {
  var s = data.settings;
  document.title = s.schoolName + ', ' + s.shortName;
  var el;
  el = document.getElementById('siteName'); if (el) el.textContent = s.schoolName;
  el = document.getElementById('siteShort'); if (el) el.textContent = s.shortName + '  •  ' + s.tagline;
  el = document.getElementById('heroTitle'); if (el) { el.textContent = s.schoolName + ', ' + s.shortName; splitHeroTitle(el); }
  el = document.getElementById('heroTag'); if (el) el.textContent = s.tagline;
  el = document.getElementById('heroMotto'); if (el) el.textContent = '“' + s.motto + '”';
  el = document.getElementById('admissionsBadge'); if (el) el.textContent = s.admissionsText;
  el = document.getElementById('heroEyebrow'); if (el) el.textContent = s.admissionsText;
  el = document.getElementById('heroChip1'); if (el) el.textContent = s.classesRange;
  el = document.getElementById('heroChip2'); if (el) el.textContent = s.board + ' Board';
  el = document.getElementById('heroChip3'); if (el) el.textContent = s.admissionsText;
  el = document.getElementById('footName'); if (el) el.textContent = s.schoolName + ' (' + s.shortName + ')';
  el = document.getElementById('footOwner'); if (el) el.innerHTML = 'Owner: <b>' + esc(s.owner) + '</b><br>School Incharge: <b>' + esc(s.incharge) + '</b>';
  el = document.getElementById('footContact'); if (el) el.innerHTML = esc(s.address) + '<br>Phone: <a href="tel:+919797968278">' + esc(s.phone) + '</a><br>Hours: ' + esc(s.hours);
  el = document.getElementById('footBoard'); if (el) el.textContent = s.classesRange + '  •  ' + s.board + '  •  ' + s.tagline;

  var stats = document.getElementById('statsBar');
  if (stats) {
    stats.innerHTML = data.stats.slice(0, 8).map(function (st) {
      var m = String(st.value).match(/^([\d,]+)(.*)$/);
      var num = m ? m[1].replace(/,/g, '') : '';
      var suf = m ? m[2] : '';
      return '<div class="stat tilt"><b class="stat-num" data-num="' + esc(num) + '" data-suffix="' + esc(suf) + '" data-raw="' + esc(st.value) + '">' + esc(st.value) + '</b><span>' + esc(st.label) + '</span></div>';
    }).join('');
  }
  var wrap = document.getElementById('sectionsWrap');
  if (wrap) {
    var themes = ['cream', 'navy', 'gold'];
    wrap.innerHTML = data.sections.filter(function (sec) { return !sec.hidden; }).map(function (sec, i) {
      var img = sec.image ? '<img class="section-img parallax" data-speed="0.06" src="' + esc(sec.image) + '" alt="' + esc(sec.imageTitle || sec.title) + '">' : '';
      return '<section class="block reveal" data-theme="' + themes[i % 3] + '" id="sec-' + esc(sec.id) + '"><h2 class="mask-title">' + esc(sec.title) + '</h2>' + img + paras(sec.body) + bullets(sec.bullets) + '</section>';
    }).join('');
    wrap.querySelectorAll('h2.mask-title').forEach(wrapHeadingWords);
  }
  var gal = document.getElementById('galleryGrid');
  if (gal) {
    gal.innerHTML = data.gallery.map(function (g) {
      return '<figure class="tilt reveal"><img src="' + esc(g.src) + '" alt="' + esc(g.title) + '" loading="lazy"><figcaption>' + esc(g.title) + '</figcaption></figure>';
    }).join('');
  }
  var not = document.getElementById('noticesList');
  if (not) {
    not.innerHTML = data.notices.length ? data.notices.map(function (n) {
      return '<div class="notice reveal"><h3>' + esc(n.title) + '</h3><div class="date">' + esc(n.date || '') + '</div><p>' + esc(n.body) + '</p></div>';
    }).join('') : '<p class="form-note">No notices at the moment.</p>';
  }
  var cls = document.getElementById('classSelect');
  if (cls && !cls.options.length) {
    CLASSES.forEach(function (c) { var o = document.createElement('option'); o.value = c; o.textContent = c; cls.appendChild(o); });
  }
  if (typeof observeReveals === 'function') observeReveals();
  if (typeof initTilt === 'function') initTilt();
  if (typeof initCarousel === 'function') initCarousel();
  if (typeof initThemeObserver === 'function') initThemeObserver();
}

/* ---------- Cinematic motion: kinetic type, themes, collage, parallax ---------- */
function splitHeroTitle(el) {
  if (!el || REDUCED_MOTION) return;
  var words = el.textContent.split(/\s+/).filter(Boolean);
  el.innerHTML = words.map(function (w, i) {
    return '<span class="word"><span class="word-inner" style="--wd:' + (0.08 + i * 0.07).toFixed(2) + 's">' + esc(w) + '</span></span>';
  }).join(' ');
}
function wrapHeadingWords(h2) {
  if (!h2 || REDUCED_MOTION || h2.dataset.wrapped) return;
  h2.dataset.wrapped = '1';
  var words = h2.textContent.split(/\s+/).filter(Boolean);
  h2.innerHTML = words.map(function (w) {
    return '<span class="mask-line" style="display:inline-block"><span>' + esc(w) + '</span></span>';
  }).join(' ');
}
var themeObserver = null, themeInit = false;
function initThemeObserver() {
  if (REDUCED_MOTION || !('IntersectionObserver' in window)) return;
  if (!themeObserver) {
    themeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var t = entry.target.getAttribute('data-theme');
          if (t) document.body.setAttribute('data-theme', t);
        }
      });
    }, { threshold: 0.35 });
  }
  themeInit = true;
  document.querySelectorAll('[data-theme]:not([data-t-observed])').forEach(function (el) {
    el.setAttribute('data-t-observed', '1');
    themeObserver.observe(el);
  });
}
/* Collage: one centred photo spreads into an 8-photo 4x2 grid on scroll.
   FIX 2026-12-11: the old version set a --cp custom property and let CSS
   compute transforms with calc(var(--cp) * -26%) / scale(calc(...)).
   Multiplying a percentage by an unregistered custom property is invalid
   CSS, so browsers dropped the transform entirely — every photo stayed
   stacked at inset:0 behind photo 1 and the section felt stuck.
   This version computes plain pixel transforms in JS (no calc/var maths
   in CSS) and writes them straight onto each photo's inline style. */
function initCollage() {
  var sec = document.getElementById('collage');
  var stage = document.getElementById('collageStage');
  var bar = document.getElementById('collageBar');
  var hint = document.getElementById('collageHint');
  if (!sec || !stage) return;
  var photos = Array.prototype.slice.call(stage.querySelectorAll('.collage-photo'));
  if (!photos.length) return;
  /* GPS-style staggered mosaic (redesign 2026-12-11): NOT a uniform grid.
     Each photo has its own target rect (centre x/y as fractions of the
     stage, width/height as fractions) plus a slight rotation, so the
     finished state looks like a scrapbook mosaic: different sizes,
     vertical offsets, slight overlaps, centre photo biggest. Photos fly
     out from the centre stack in different directions as you scroll.
     z: centre photo on top, neighbours just below it.
     Mobile (<600px stage width) uses a 2-column staggered mosaic so
     tiles stay big enough for readable captions on a phone. */
  var MOSAIC = [
    /* cx, cy, w, h, rot(deg), z — desktop */
    { cx: 0.50, cy: 0.50, w: 0.40, h: 0.66, rot: -1.0, z: 8 },  /* p1 centre hero */
    { cx: 0.14, cy: 0.24, w: 0.27, h: 0.44, rot: -2.0, z: 6 },  /* p2 top-left tall */
    { cx: 0.86, cy: 0.22, w: 0.27, h: 0.40, rot: 1.5, z: 6 },   /* p3 top-right */
    { cx: 0.15, cy: 0.76, w: 0.29, h: 0.44, rot: 1.0, z: 6 },   /* p4 bottom-left */
    { cx: 0.85, cy: 0.78, w: 0.29, h: 0.42, rot: -1.5, z: 6 },  /* p5 bottom-right */
    { cx: 0.33, cy: 0.16, w: 0.21, h: 0.30, rot: 2.0, z: 7 },   /* p6 top-mid small */
    { cx: 0.68, cy: 0.85, w: 0.23, h: 0.30, rot: -2.0, z: 7 },  /* p7 bottom-mid small */
    { cx: 0.64, cy: 0.15, w: 0.22, h: 0.28, rot: 1.0, z: 7 }    /* p8 top-centre small */
  ];
  var MOSAIC_MOBILE = [
    /* 2-column staggered mosaic for phones: big readable tiles, all
       rects kept fully inside the stage (cx±w/2, cy±h/2 within 0–1). */
    { cx: 0.25, cy: 0.13, w: 0.50, h: 0.24, rot: -1.0, z: 8 },
    { cx: 0.76, cy: 0.14, w: 0.46, h: 0.22, rot: 1.5, z: 6 },
    { cx: 0.24, cy: 0.38, w: 0.45, h: 0.22, rot: 1.0, z: 6 },
    { cx: 0.75, cy: 0.40, w: 0.47, h: 0.23, rot: -1.5, z: 6 },
    { cx: 0.26, cy: 0.63, w: 0.49, h: 0.24, rot: -1.5, z: 6 },
    { cx: 0.74, cy: 0.65, w: 0.45, h: 0.22, rot: 1.0, z: 7 },
    { cx: 0.25, cy: 0.88, w: 0.46, h: 0.22, rot: 1.5, z: 7 },
    { cx: 0.75, cy: 0.88, w: 0.47, h: 0.22, rot: -1.0, z: 7 }
  ];
  var lastP = -1, ticking = false;

  function apply(p) {
    // p: 0 = one centred photo, 1 = full staggered mosaic. Eased for spread.
    var e = p * p * (3 - 2 * p); // smoothstep
    var w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    var layout = w < 600 ? MOSAIC_MOBILE : MOSAIC;
    photos.forEach(function (ph, i) {
      var t = layout[i] || layout[0];
      var tileW = t.w * w, tileH = t.h * h;
      var sx = 1 - e * (1 - tileW / w);   // element is full-stage; shrink to tile width
      var sy = 1 - e * (1 - tileH / h);   // shrink to tile height (cover img crops, never stretches)
      var tx = e * (t.cx * w - w / 2);
      var ty = e * (t.cy * h - h / 2);
      var rot = (e * t.rot).toFixed(2);
      ph.style.transform = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) rotate(' + rot + 'deg) scale(' + sx.toFixed(4) + ',' + sy.toFixed(4) + ')';
      // Photo 1 is always visible; the other 7 fade in as they leave the stack.
      ph.style.opacity = i === 0 ? '1' : Math.min(Math.max(p * 2.2, 0), 1).toFixed(3);
      ph.style.zIndex = String(t.z);
      // Caption fix 2026-12-11 (kept, now per-photo): the caption is a child
      // of the scaled figure, so without counter-scaling it renders squished
      // with its bottom flush on the tile edge, half-clipped by the tile's
      // overflow:hidden. Counter-scale it back to natural size and anchor
      // it 10px inside the tile's bottom-left corner, using THIS tile's
      // own sx/sy (mosaic tiles all have different sizes).
      if (REDUCED_MOTION) {
        ph.style.setProperty('--csx', '1');
        ph.style.setProperty('--csy', '1');
        ph.style.setProperty('--capx', '10px');
        ph.style.setProperty('--capy', '10px');
        ph.style.setProperty('--capw', 'calc(100% - 20px)');
      } else {
        ph.style.setProperty('--csx', (1 / sx).toFixed(3));
        ph.style.setProperty('--csy', (1 / sy).toFixed(3));
        ph.style.setProperty('--capx', (10 / sx).toFixed(1) + 'px');
        ph.style.setProperty('--capy', (10 / sy).toFixed(1) + 'px');
        ph.style.setProperty('--capw', Math.max(tileW - 20, 40).toFixed(1) + 'px');
      }
    });
    stage.classList.toggle('open', p > 0.85);
    if (bar) bar.style.width = (p * 100).toFixed(1) + '%';
    if (hint) hint.textContent = p >= 1 ? 'Campus collage — 8 moments' : (p > 0 ? 'Opening the collage…' : 'Scroll to open the collage');
  }
  var sticky = sec.querySelector('.collage-sticky');
  var pinFallback = false; // latched on only if position:sticky ever fails live
  function measure() {
    var r = sec.getBoundingClientRect();
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    // Heading reveal: the collage title uses .mask-line spans, which stay
    // translated out of view until an .in ancestor exists. The section is
    // not .reveal, so observeReveals() never touches it — add .in here.
    if (r.top < vh && r.bottom > 0) sec.classList.add('in');
    if (REDUCED_MOTION) { apply(1); return; } // static open collage (CSS grid handles layout)
    var total = r.height - vh; // scroll distance across the sticky section
    var p;
    if (total <= 0) { p = r.bottom <= vh ? 1 : 0; } // section shorter than viewport: open once passed
    // Reach p=1 over the first 85% of the runway so the finished 4x2 grid
    // holds pinned on screen for the last ~15% (p=1 otherwise coincides
    // exactly with the moment the pin releases, so the full grid would
    // only flash for an instant).
    else { p = Math.min(Math.max(-r.top / (total * 0.85), 0), 1); }
    if (p !== lastP) { lastP = p; apply(p); }
    // SAFETY NET for the pin: if the sticky stage has scrolled above the
    // viewport while the section still spans it, sticky failed in this
    // browser — latch the stage to position:fixed until the section ends.
    // (Root fix is CSS: html/body use overflow-x:clip, not hidden, which
    // was the scroll container breaking sticky. This only fires if some
    // other browser still breaks it.)
    if (sticky && !pinFallback && r.top < -4 && r.bottom > vh && sticky.getBoundingClientRect().top < -4) {
      pinFallback = true;
      sticky.style.position = 'fixed';
      sticky.style.top = '0';
      sticky.style.left = '0';
      sticky.style.right = '0';
      sticky.style.zIndex = '5';
    } else if (pinFallback && (r.top >= 0 || r.bottom <= vh)) {
      pinFallback = false;
      sticky.style.position = '';
      sticky.style.top = '';
      sticky.style.left = '';
      sticky.style.right = '';
      sticky.style.zIndex = '';
      requestMeasure();
    }
  }
  function requestMeasure() {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; measure(); }); }
  }
  window.addEventListener('scroll', requestMeasure, { passive: true });
  window.addEventListener('resize', requestMeasure);
  window.addEventListener('orientationchange', requestMeasure);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) requestMeasure(); });
  // Safety nets so a missed scroll event can never leave the collage stuck:
  // measure once now, again after layout settles, and whenever the section
  // scrolls into view (covers jump-links / restored scroll positions).
  measure();
  setTimeout(measure, 400);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { sec.classList.add('in'); requestMeasure(); } });
    }, { threshold: 0 }).observe(sec);
  }
}
var carouselInit = false;
function initCarousel() {
  var grid = document.getElementById('galleryGrid');
  var dots = document.getElementById('galleryDots');
  if (!grid || !dots || carouselInit) return;
  carouselInit = true;
  function buildDots() {
    var figs = grid.querySelectorAll('figure');
    dots.innerHTML = '';
    figs.forEach(function (f, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Photo ' + (i + 1));
      b.addEventListener('click', function () { carouselGo(i); });
      dots.appendChild(b);
    });
    markDot();
  }
  function markDot() {
    var figs = grid.querySelectorAll('figure');
    if (!figs.length) return;
    var idx = Math.round(grid.scrollLeft / (figs[0].offsetWidth + 18));
    dots.querySelectorAll('button').forEach(function (b, i) { b.classList.toggle('active', i === idx); });
  }
  grid.addEventListener('scroll', markDot, { passive: true });
  buildDots();
  // Rebuild dots after gallery re-renders (admin edits).
  new MutationObserver(function () { buildDots(); }).observe(grid, { childList: true });
}
function carouselGo(i) {
  var grid = document.getElementById('galleryGrid');
  if (!grid) return;
  var figs = grid.querySelectorAll('figure');
  if (!figs.length) return;
  var n = ((i % figs.length) + figs.length) % figs.length;
  grid.scrollTo({ left: n * (figs[0].offsetWidth + 18), behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
}
function carouselMove(dir) {
  var grid = document.getElementById('galleryGrid');
  if (!grid) return;
  var figs = grid.querySelectorAll('figure');
  if (!figs.length) return;
  var idx = Math.round(grid.scrollLeft / (figs[0].offsetWidth + 18));
  carouselGo(idx + dir);
}
function initParallaxScroll() {
  if (REDUCED_MOTION) return;
  var heroImg = document.getElementById('heroImg');
  var hero = document.getElementById('hero');
  var ticking = false;
  function update() {
    ticking = false;
    var y = window.scrollY;
    if (hero && heroImg && y < hero.offsetHeight + 200) {
      heroImg.style.setProperty('--sy', (y * 0.18).toFixed(1) + 'px');
    }
    document.querySelectorAll('.parallax[data-speed]').forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      var off = (r.top + r.height / 2 - window.innerHeight / 2) * parseFloat(el.dataset.speed || '0.06');
      el.style.transform = 'translateY(' + (-off).toFixed(1) + 'px)';
    });
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}
function observeStatsCounters() {
  var bar = document.getElementById('statsBar');
  if (!bar) { animateCounters(); return; }
  if (REDUCED_MOTION || !('IntersectionObserver' in window)) { animateCounters(); return; }
  new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (e) { if (e.isIntersecting) { animateCounters(); obs.disconnect(); } });
  }, { threshold: 0.3 }).observe(bar);
}

/* ---------- Motion: scroll-reveal, animated counters, 3D tilt, parallax ---------- */
var REDUCED_MOTION = (typeof window.matchMedia === 'function') && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var COUNTERS_DONE = false;
var revealObserver = null;
function observeReveals() {
  var els = document.querySelectorAll('.reveal:not(.in):not([data-observed])');
  if (!els.length) return;
  if (REDUCED_MOTION || !('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('in'); revealObserver.unobserve(entry.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });
  }
  els.forEach(function (el) { el.setAttribute('data-observed', '1'); revealObserver.observe(el); });
}
function formatCount(n, raw) {
  if (String(raw || '').indexOf(',') !== -1) return n.toLocaleString('en-US');
  return String(n);
}
function animateCounters() {
  if (COUNTERS_DONE) return;
  COUNTERS_DONE = true;
  var nums = document.querySelectorAll('.stat-num[data-num]');
  nums.forEach(function (el) {
    var target = parseInt(el.getAttribute('data-num'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    var raw = el.getAttribute('data-raw') || '';
    if (!target && target !== 0) return;
    if (REDUCED_MOTION) { el.textContent = raw; return; }
    var start = null, dur = 1300;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = formatCount(Math.round(target * eased), raw) + suffix;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = raw;
    }
    requestAnimationFrame(step);
  });
}
function initTilt() {
  if (REDUCED_MOTION || !window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;
  document.querySelectorAll('.tilt:not([data-tilt])').forEach(function (el) {
    el.setAttribute('data-tilt', '1');
    el.addEventListener('mousemove', function (ev) {
      var r = el.getBoundingClientRect();
      var rx = ((ev.clientY - r.top) / r.height - 0.5) * -7;
      var ry = ((ev.clientX - r.left) / r.width - 0.5) * 7;
      el.style.transform = 'perspective(700px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(-4px)';
    });
    el.addEventListener('mouseleave', function () { el.style.transform = ''; });
  });
}
function initHeroParallax() {
  if (REDUCED_MOTION || !window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;
  var hero = document.getElementById('hero');
  var img = document.getElementById('heroImg');
  if (!hero || !img) return;
  hero.addEventListener('mousemove', function (ev) {
    var r = hero.getBoundingClientRect();
    var px = ((ev.clientX - r.left) / r.width - 0.5) * 14;
    var py = ((ev.clientY - r.top) / r.height - 0.5) * 10;
    img.style.setProperty('--px', (-px).toFixed(1) + 'px');
    img.style.setProperty('--py', (-py).toFixed(1) + 'px');
  });
  hero.addEventListener('mouseleave', function () {
    img.style.setProperty('--px', '0px');
    img.style.setProperty('--py', '0px');
  });
}
function initScrollProgress() {
  var bar = document.getElementById('scrollProgress');
  var header = document.getElementById('siteHeader');
  if (!bar && !header) return;
  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Admission form (Netlify Forms + local copy) ---------- */
function bindAdmissionForm() {
  var form = document.getElementById('admissionForm');
  if (!form) return;
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var fd = new FormData(form);
    var rec = {
      id: uid('e'), date: new Date().toISOString().slice(0, 10),
      student: fd.get('student_name') || '', parent: fd.get('parent_name') || '',
      phone: fd.get('phone') || '', cls: fd.get('class_applying') || '',
      message: fd.get('message') || '', status: 'New'
    };
    data.enquiries.unshift(rec);
    saveData();
    var ok = document.getElementById('formOk');
    if (ok) ok.style.display = 'block';
    form.reset();
    // Also send to Netlify Forms (works once deployed on Netlify; ignored locally).
    try {
      var body = new URLSearchParams();
      fd.forEach(function (v, k) { body.append(k, v); });
      body.append('form-name', 'admission-enquiry');
      fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() }).catch(function () {});
    } catch (e) { /* local preview: Netlify capture unavailable, local copy is saved */ }
  });
}

/* ---------- Admin auth (salted SHA-256, never hardcoded) ---------- */
function getAuth() {
  try { return JSON.parse(localStorage.getItem(AUTH_KEY) || 'null'); } catch (e) { return null; }
}
function setAuth(a) { try { localStorage.setItem(AUTH_KEY, JSON.stringify(a)); } catch (e) {} }
function isLoggedIn() { return sessionStorage.getItem('emphss_admin') === '1'; }
async function sha256hex(text) {
  if (window.crypto && crypto.subtle) {
    var buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  }
  var h = 0; for (var i = 0; i < text.length; i++) { h = ((h << 5) - h + text.charCodeAt(i)) | 0; }
  return 'fallback-' + (h >>> 0).toString(16);
}
function randomSalt() { var a = []; for (var i = 0; i < 16; i++) a.push(Math.floor(Math.random() * 256).toString(16).padStart(2, '0')); return a.join(''); }

/* ---------- Admin UI ---------- */
function showAdmin() {
  document.getElementById('publicView').style.display = 'none';
  document.getElementById('adminView').style.display = 'block';
  window.scrollTo(0, 0);
  var auth = getAuth();
  document.getElementById('loginBox').style.display = isLoggedIn() ? 'none' : 'block';
  document.getElementById('setupBox').style.display = (!isLoggedIn() && !auth) ? 'block' : 'none';
  document.getElementById('loginFormBox').style.display = (!isLoggedIn() && auth) ? 'block' : 'none';
  document.getElementById('dashboardBox').style.display = isLoggedIn() ? 'block' : 'none';
  if (isLoggedIn()) renderDashboard();
}
function showPublic() {
  document.getElementById('adminView').style.display = 'none';
  document.getElementById('publicView').style.display = 'block';
  renderPublic();
}
function toggleMenu() {
  var nav = document.getElementById('mainNav');
  var btn = document.getElementById('menuBtn');
  if (nav) {
    nav.classList.toggle('open');
    if (btn) btn.setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
  }
}
function closeMenu() {
  var nav = document.getElementById('mainNav');
  var btn = document.getElementById('menuBtn');
  if (nav) nav.classList.remove('open');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}
function switchTab(name) {
  document.querySelectorAll('.tabs button').forEach(function (b) { b.classList.toggle('active', b.dataset.tab === name); });
  document.querySelectorAll('.tabpane').forEach(function (p) { p.classList.toggle('active', p.id === 'tab-' + name); });
}

function renderDashboard() {
  renderContentTab(); renderGalleryTab(); renderNoticesTab(); renderEnquiriesTab(); renderStatsTab(); renderSettingsTab();
}
function renderContentTab() {
  var w = document.getElementById('contentEditors');
  w.innerHTML = data.sections.map(function (sec, i) {
    return '<div class="editor"><h4>' + esc(sec.title) + '</h4>' +
      '<label>Title</label><input data-sec="' + i + '" data-f="title" value="' + esc(sec.title) + '">' +
      '<label>Text (blank line = new paragraph)</label><textarea rows="5" data-sec="' + i + '" data-f="body">' + esc(sec.body || '') + '</textarea>' +
      '<label>Points (one per line)</label><textarea rows="4" data-sec="' + i + '" data-f="bullets">' + esc((sec.bullets || []).join('\n')) + '</textarea>' +
      '<label>Image URL (e.g. assets/building-wide.jpg) + image title</label><div class="row"><input data-sec="' + i + '" data-f="image" value="' + esc(sec.image || '') + '" placeholder="assets/...jpg"><input data-sec="' + i + '" data-f="imageTitle" value="' + esc(sec.imageTitle || '') + '" placeholder="Image title"></div>' +
      '<div class="row" style="margin-top:10px"><button class="btn small" onclick="saveSection(' + i + ')">Save section</button>' +
      '<button class="btn small secondary" onclick="toggleSection(' + i + ')">' + (sec.hidden ? 'Show section' : 'Hide section') + '</button>' +
      '<button class="btn small danger" onclick="deleteSection(' + i + ')">Delete</button></div></div>';
  }).join('');
}
function saveSection(i) {
  var sec = data.sections[i];
  document.querySelectorAll('[data-sec="' + i + '"]').forEach(function (inp) {
    var f = inp.dataset.f;
    if (f === 'bullets') sec.bullets = inp.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
    else sec[f] = inp.value;
  });
  saveData(); renderPublic(); alert('Section saved and live on the website.');
}
function toggleSection(i) { data.sections[i].hidden = !data.sections[i].hidden; saveData(); renderPublic(); renderContentTab(); }
function deleteSection(i) {
  if (!confirm('Delete this section?')) return;
  data.sections.splice(i, 1); saveData(); renderPublic(); renderContentTab();
}
function addSection() {
  var t = document.getElementById('newSecTitle').value.trim();
  var b = document.getElementById('newSecBody').value.trim();
  if (!t) { alert('Please enter a section title.'); return; }
  data.sections.push({ id: uid('s'), title: t, body: b, bullets: [] });
  document.getElementById('newSecTitle').value = ''; document.getElementById('newSecBody').value = '';
  saveData(); renderPublic(); renderContentTab(); alert('New section added and live on the website.');
}
function renderGalleryTab() {
  var w = document.getElementById('galleryEditors');
  w.innerHTML = data.gallery.map(function (g, i) {
    return '<div class="editor"><img src="' + esc(g.src) + '" alt="" style="max-height:140px;border-radius:8px">' +
      '<label>Title</label><input data-gal="' + i + '" value="' + esc(g.title) + '">' +
      '<div class="row" style="margin-top:8px"><button class="btn small" onclick="saveGallery(' + i + ')">Save title</button>' +
      '<button class="btn small danger" onclick="deleteGallery(' + i + ')">Delete photo</button></div></div>';
  }).join('');
}
function saveGallery(i) {
  data.gallery[i].title = document.querySelector('[data-gal="' + i + '"]').value;
  saveData(); renderPublic(); alert('Gallery title saved.');
}
function deleteGallery(i) { if (!confirm('Delete this photo?')) return; data.gallery.splice(i, 1); saveData(); renderPublic(); renderGalleryTab(); }
function addGalleryFromFile(input) {
  var file = input.files && input.files[0];
  if (!file) return;
  var title = document.getElementById('newGalTitle').value.trim() || file.name;
  var reader = new FileReader();
  reader.onload = function () {
    data.gallery.push({ src: reader.result, title: title });
    document.getElementById('newGalTitle').value = ''; input.value = '';
    saveData(); renderPublic(); renderGalleryTab(); alert('Photo added to the gallery.');
  };
  reader.readAsDataURL(file);
}
function renderNoticesTab() {
  var w = document.getElementById('noticeEditors');
  w.innerHTML = data.notices.map(function (n, i) {
    return '<div class="editor"><label>Title</label><input data-not="' + i + '" data-f="title" value="' + esc(n.title) + '">' +
      '<label>Text</label><textarea rows="3" data-not="' + i + '" data-f="body">' + esc(n.body) + '</textarea>' +
      '<label>Date</label><input data-not="' + i + '" data-f="date" value="' + esc(n.date || '') + '">' +
      '<div class="row" style="margin-top:8px"><button class="btn small" onclick="saveNotice(' + i + ')">Save notice</button>' +
      '<button class="btn small danger" onclick="deleteNotice(' + i + ')">Delete</button></div></div>';
  }).join('') || '<p class="mini">No notices yet.</p>';
}
function saveNotice(i) {
  var n = data.notices[i];
  document.querySelectorAll('[data-not="' + i + '"]').forEach(function (inp) { n[inp.dataset.f] = inp.value; });
  saveData(); renderPublic(); alert('Notice saved and live on the website.');
}
function deleteNotice(i) { if (!confirm('Delete this notice?')) return; data.notices.splice(i, 1); saveData(); renderPublic(); renderNoticesTab(); }
function addNotice() {
  var t = document.getElementById('newNotTitle').value.trim();
  var b = document.getElementById('newNotBody').value.trim();
  if (!t) { alert('Please enter a notice title.'); return; }
  data.notices.unshift({ id: uid('n'), title: t, body: b, date: new Date().toISOString().slice(0, 10) });
  document.getElementById('newNotTitle').value = ''; document.getElementById('newNotBody').value = '';
  saveData(); renderPublic(); renderNoticesTab(); alert('Notice published on the website.');
}
function renderEnquiriesTab() {
  var w = document.getElementById('enquiriesList');
  if (!data.enquiries.length) { w.innerHTML = '<p class="mini">No admission enquiries yet. New form submissions appear here (and in the Netlify dashboard once deployed).</p>'; return; }
  w.innerHTML = '<table><tr><th>Date</th><th>Student</th><th>Parent / Phone</th><th>Class</th><th>Message</th><th>Status</th><th></th></tr>' +
    data.enquiries.map(function (e, i) {
      return '<tr><td>' + esc(e.date) + '</td><td>' + esc(e.student) + '</td><td>' + esc(e.parent) + '<br><a href="tel:' + esc(e.phone) + '">' + esc(e.phone) + '</a></td><td>' + esc(e.cls) + '</td><td>' + esc(e.message) + '</td>' +
        '<td><select onchange="setEnquiryStatus(' + i + ',this.value)">' + ['New', 'Contacted', 'Admitted', 'Closed'].map(function (s) { return '<option' + (e.status === s ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select></td>' +
        '<td><button class="btn small danger" onclick="deleteEnquiry(' + i + ')">Delete</button></td></tr>';
    }).join('') + '</table>';
}
function setEnquiryStatus(i, v) { data.enquiries[i].status = v; saveData(); }
function deleteEnquiry(i) { if (!confirm('Delete this enquiry?')) return; data.enquiries.splice(i, 1); saveData(); renderEnquiriesTab(); }
function renderStatsTab() {
  var w = document.getElementById('statsEditors');
  w.innerHTML = data.stats.map(function (st, i) {
    return '<div class="row"><input data-stat="' + i + '" data-f="value" value="' + esc(st.value) + '"><input data-stat="' + i + '" data-f="label" value="' + esc(st.label) + '"></div>';
  }).join('') + '<p style="margin-top:10px"><button class="btn small" onclick="saveStats()">Save stats</button></p>';
}
function saveStats() {
  document.querySelectorAll('[data-stat]').forEach(function (inp) { data.stats[+inp.dataset.stat][inp.dataset.f] = inp.value; });
  saveData(); renderPublic(); alert('Stats saved.');
}
function renderSettingsTab() {
  var s = data.settings;
  var fields = [['schoolName', 'School name'], ['shortName', 'Short name'], ['tagline', 'Tagline'], ['motto', 'Motto'], ['owner', 'Owner'], ['incharge', 'School Incharge'], ['phone', 'Phone'], ['address', 'Address'], ['hours', 'Hours'], ['board', 'Board'], ['classesRange', 'Classes'], ['admissionsText', 'Admissions text']];
  document.getElementById('settingsEditors').innerHTML = fields.map(function (f) {
    return '<label>' + f[1] + '</label><input data-set="' + f[0] + '" value="' + esc(s[f[0]]) + '">';
  }).join('') + '<p style="margin-top:10px"><button class="btn small" onclick="saveSettings()">Save settings</button></p>';
}
function saveSettings() {
  document.querySelectorAll('[data-set]').forEach(function (inp) { data.settings[inp.dataset.set] = inp.value; });
  saveData(); renderPublic(); alert('Settings saved.');
}

/* ---------- Backup: export / import / reset ---------- */
function exportData() {
  var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'emphss-website-backup.json'; a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
}
function importData(input) {
  var file = input.files && input.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function () {
    try {
      var d = JSON.parse(reader.result);
      if (!d.settings || !Array.isArray(d.sections)) throw new Error('bad file');
      data = d; saveData(); renderPublic(); renderDashboard();
      alert('Backup imported. Website restored from the file.');
    } catch (e) { alert('That file is not a valid EMPHSS backup.'); }
    input.value = '';
  };
  reader.readAsText(file);
}
function resetData() {
  if (!confirm('Reset the whole website back to the original school detail? Your edits will be lost (export a backup first if you need them).')) return;
  data = JSON.parse(JSON.stringify(DEFAULT_DATA));
  saveData(); renderPublic(); renderDashboard(); alert('Website reset to the original content.');
}

/* ---------- Auth wiring ---------- */
async function handleSetup(ev) {
  ev.preventDefault();
  var p1 = document.getElementById('setupPass').value;
  var p2 = document.getElementById('setupPass2').value;
  if (p1.length < 6) { alert('Password must be at least 6 characters.'); return; }
  if (p1 !== p2) { alert('Passwords do not match.'); return; }
  var salt = randomSalt();
  setAuth({ email: ADMIN_EMAIL, salt: salt, hash: await sha256hex(salt + ':' + p1) });
  sessionStorage.setItem('emphss_admin', '1');
  showAdmin(); alert('Admin password set. You are now logged in.');
}
async function handleLogin(ev) {
  ev.preventDefault();
  var email = document.getElementById('loginEmail').value.trim().toLowerCase();
  var pass = document.getElementById('loginPass').value;
  var auth = getAuth();
  var msg = document.getElementById('loginMsg');
  if (!auth) { msg.textContent = 'No admin password set yet — please set one first.'; return; }
  if (email !== ADMIN_EMAIL) { msg.textContent = 'Wrong email. Admin email is ' + ADMIN_EMAIL + '.'; return; }
  var hash = await sha256hex(auth.salt + ':' + pass);
  if (hash !== auth.hash) { msg.textContent = 'Wrong password. Please try again.'; return; }
  sessionStorage.setItem('emphss_admin', '1');
  showAdmin();
}
async function handleChangePass(ev) {
  ev.preventDefault();
  var cur = document.getElementById('curPass').value;
  var p1 = document.getElementById('newPass').value;
  var p2 = document.getElementById('newPass2').value;
  var auth = getAuth();
  if (await sha256hex(auth.salt + ':' + cur) !== auth.hash) { alert('Current password is wrong.'); return; }
  if (p1.length < 6) { alert('New password must be at least 6 characters.'); return; }
  if (p1 !== p2) { alert('New passwords do not match.'); return; }
  var salt = randomSalt();
  setAuth({ email: ADMIN_EMAIL, salt: salt, hash: await sha256hex(salt + ':' + p1) });
  alert('Password changed.');
  ev.target.reset();
}
function logoutAdmin() { sessionStorage.removeItem('emphss_admin'); showPublic(); location.hash = ''; }

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', function () {
  renderPublic();
  bindAdmissionForm();
  observeReveals();
  observeStatsCounters();
  initTilt();
  initHeroParallax();
  initScrollProgress();
  initCollage();
  initParallaxScroll();
  var sf = document.getElementById('setupForm'); if (sf) sf.addEventListener('submit', handleSetup);
  var lf = document.getElementById('loginForm'); if (lf) lf.addEventListener('submit', handleLogin);
  var cf = document.getElementById('changePassForm'); if (cf) cf.addEventListener('submit', handleChangePass);
  function route() {
    if (location.hash === '#admin') showAdmin(); else showPublic();
  }
  window.addEventListener('hashchange', route);
  route();
});
