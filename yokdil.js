/* YDS and YÖKDİL Fen 70+ centre and mobile navigation. */
(function () {
  // key, label, exam question count, tactic, existing bank categories
  const YOKDIL_TYPES = [
    ['vocabulary', 'Kelime', 6, 'Önce boşluğun olumlu mu olumsuz mu anlam istediğine bak, sonra eşdizimi (account for, resistant to) ara.', ['Vocabulary', 'Collocations']],
    ['grammar', 'Dilbilgisi', 14, 'Zaman zarfını bul (since, by the time). Bağlaçtan sonra cümle mi isim mi geldiğini kontrol et.', ['Grammar', 'Connectors']],
    ['cloze', 'Cloze test', 10, 'Paragrafın tamamını bir kez oku; bağlaç boşlukları önceki cümleyle ilişkiye bakılarak çözülür.', ['Cloze Test']],
    ['completion', 'Cümle tamamlama', 11, 'Bağlacın mantığını belirle (zıtlık, neden, amaç, koşul); zaman uyumuyla iki şık ele.', ['Sentence completion']],
    ['translation', 'Çeviri', 12, 'Önce ana fiili ve kipini eşleştir; "yalnızca, henüz, -ebilir" gibi ekleri kaçıran şıkları ele.', ['Translation']],
    ['reading', 'Paragraf okuma', 15, 'Önce soru kökünü oku, sonra ilgili cümleyi bul. Metinde olmayan kesin ifadeleri (always, only) ele.', ['Reading', 'Academic']],
    ['paragraph', 'Paragraf tamamlama', 6, 'Boşluktan sonraki "this, these, it, therefore" sözcükleri neyin gelmesi gerektiğini söyler.', ['Paragraph']],
    ['irrelevant', 'Akışı bozan cümle', 6, 'İlk cümle konuyu verir; aynı kelimeyi kullansa da bakış açısı değişen cümleyi seç.', ['Irrelevant sentence']]
  ];
  const tactic = key => YOKDIL_TYPES.find(t => t[0] === key)?.[3];
  const YDS_TYPES = [
    ['vocabulary', 'Kelime', 6], ['grammar', 'Dilbilgisi', 10], ['cloze', 'Cloze test', 10], ['completion', 'Cümle tamamlama', 10],
    ['dialogue', 'Diyalog tamamlama', 5, 'Boşluktan sonraki yanıtı oku; doğru soru ya da cümle o yanıtı doğal kılmalı.', []],
    ['paragraph', 'Paragraf tamamlama', 4], ['translation', 'Çeviri', 6], ['reading', 'Paragraf okuma', 20],
    ['restatement', 'Yakın anlam', 4, 'Kipliği, olumsuzluğu ve neden-sonuç yönünü tek tek karşılaştır; bilgi ekleyen ya da eksilten şıkkı ele.', ['Paraphrase']],
    ['irrelevant', 'Akışı bozan cümle', 5]
  ].map(([key, label, count, tip, cats]) => [key, label, count, tip || tactic(key), cats || YOKDIL_TYPES.find(t => t[0] === key)[4]]);
  const EXAMS = {
    'YÖKDİL': { types: YOKDIL_TYPES, set: window.WordSpringFenSet, field: 'Fen', heading: 'YÖKDİL Fen · Hedef 70' },
    'YDS': { types: YDS_TYPES, set: window.WordSpringYdsSet, field: 'YDS', heading: 'YDS · Hedef 70' }
  };
  const current = () => EXAMS[db.targetExam] ? db.targetExam : 'YÖKDİL';
  const types = () => EXAMS[current()].types;
  const own = { 'YÖKDİL': {}, 'YDS': {} };
  function seeded(text) {
    let h = 2166136261;
    for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
    return () => (h = (Math.imul(h, 1664525) + 1013904223) >>> 0) / 4294967296;
  }
  function make(exam, type, stem, options, why, passage, passageId) {
    const q = passage ? passage + '\n\n' + stem : stem;
    const a = options.slice(), rand = seeded(q);
    if (type !== 'irrelevant') {
      for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    } else a.sort((x, y) => ['I', 'II', 'III', 'IV', 'V'].indexOf(x) - ['I', 'II', 'III', 'IV', 'V'].indexOf(y));
    const item = { q, a, c: a.indexOf(options[0]), why, category: exam + ' · ' + EXAMS[exam].types.find(t => t[0] === type)[1], type, exam, field: EXAMS[exam].field };
    if (passageId) item.passageId = passageId;
    return item;
  }
  for (const [exam, { types: list, set }] of Object.entries(EXAMS)) {
    for (const [type] of list) {
      own[exam][type] = [];
      set[type].forEach((row, n) => {
        if (row.passage) row.items.forEach(it => own[exam][type].push(make(exam, type, it[0], it[1], it[2], row.passage, exam + type + n)));
        else own[exam][type].push(make(exam, type, row[0], row[1], row[2]));
      });
      examQuestions.push(...own[exam][type]);
    }
  }

  const bank = type => {
    const exam = current(), cats = types().find(t => t[0] === type)[4];
    return examQuestions.filter(q => q.exam ? q.exam === exam && q.type === type
      : cats.includes(q.category) && (!q.field || (exam === 'YÖKDİL' && q.field === 'Fen')));
  };
  // Accuracy per type from the latest answer history; unanswered types count as unknown.
  function progress() {
    let expected = 0, covered = 0, answered = 0;
    const rows = types().map(([key, label, count]) => {
      let tries = 0, right = 0;
      for (const q of bank(key)) { const m = (db.examMastery || {})[q.q]; if (m) { tries += m.attempts; right += m.correct; } }
      answered += tries;
      if (tries >= 5) { expected += count * right / tries; covered += count; }
      return { key, label, count, tries, rate: tries ? Math.round(100 * right / tries) : null };
    });
    return { rows, answered, covered, score: covered ? Math.round(100 * expected / covered) : null };
  }

  window.yokdilPractice = function (key) {
    const unseen = q => ((db.examMastery || {})[q.q]?.streak || 0);
    let pool = shuffle(bank(key).slice()).sort((a, b) => unseen(a) - unseen(b) || (a.type ? 0 : 1) - (b.type ? 0 : 1));
    const first = pool.slice(0, 10);
    mock = null; examCategory = current() + ' · ' + key; examPool = first; examIndex = 0; examScore = 0; examAnswered = false;
    go('exam');
  };
  window.yokdilMock = function () {
    if (db.activeMock && !confirm('Devam eden denemen silinsin mi?')) return;
    clearInterval(mockTimer);
    const qs = types().flatMap(([key]) => own[current()][key]);
    mock = { qs, field: EXAMS[current()].field, requested: 80, answers: {}, marked: {}, index: 0, end: Date.now() + 180 * 60000, done: false };
    persistMock(); mockTimer = setInterval(mockTick, 1000); go('exam'); scrollTo(0, 0);
  };
  window.yokdilExam = function (value) { db.targetExam = value; save(); render(); };
  window.yokdilDate = function (value) { db.examDate = value; save(); render(); };

  function centre() {
    title(EXAMS[current()].heading, '80 soru · 180 dakika · 70 puan = 56 doğru');
    const p = progress();
    const days = db.examDate ? Math.ceil((new Date(db.examDate + 'T00:00') - new Date().setHours(0, 0, 0, 0)) / 86400000) : null;
    const weakest = p.rows.slice().sort((a, b) => (a.tries < 5 ? -1 : a.rate) - (b.tries < 5 ? -1 : b.rate) || b.count - a.count)[0];
    const resume = db.activeMock ? '<button class="btn yk-wide" onclick="go(\'exam\')">Devam eden denemeye dön →</button>' : '';
    return '<div class="yk-switch">' + Object.keys(EXAMS).map(x => '<button class="btn' + (x === current() ? '' : ' secondary') + '" aria-pressed="' + (x === current()) + '" onclick="yokdilExam(\'' + x + '\')">' + x + '</button>').join('') + '</div><div class="card yk-hero"><div class="tag">TAHMİNİ PUAN</div><div class="yk-score">' + (p.score === null ? '?' : p.score) + '<small> / 70</small></div>' +
      '<div class="bar"><i style="width:' + Math.min(100, (p.score || 0) / 70 * 100) + '%"></i></div><p class="muted">' +
      (p.score === null ? 'Tahmin için bir soru tipinde en az 5 soru çöz.' : 'Ölçülen soru tipleri sınavın ' + p.covered + '/80 sorusunu kapsıyor. Kaba bir tahmindir, puan garantisi değildir.') +
      '</p>' + resume + '<button class="btn yk-wide" onclick="yokdilPractice(\'' + weakest.key + '\')">Sıradaki çalışma: ' + weakest.label + ' →</button>' +
      '<button class="btn secondary yk-wide" onclick="yokdilMock()">80 soruluk ' + current() + ' denemesi başlat</button></div>' +
      '<div class="yk-types">' + p.rows.map(r => '<button class="yk-type" onclick="yokdilPractice(\'' + r.key + '\')"><b>' + r.label + '</b><span>' + r.count + ' soru · ' +
        (r.rate === null ? 'henüz çözülmedi' : r.tries < 5 ? r.tries + ' soru çözüldü' : '%' + r.rate + ' doğru') + '</span><span class="bar"><i style="width:' + (r.rate || 0) + '%"></i></span></button>').join('') + '</div>' +
      '<div class="card"><h3>Sınav tarihim</h3><input type="date" aria-label="Sınav tarihi" value="' + esc(db.examDate || '') + '" onchange="yokdilDate(this.value)">' +
      (days === null ? '' : '<p>' + (days > 0 ? days + ' gün kaldı.' : days === 0 ? 'Sınav bugün. Başarılar!' : 'Bu tarih geçti.') + '</p>') + '</div>' +
      '<div class="card"><h3>Günlük 45 dakika</h3><p>1. 10 dk kelime tekrarı<br>2. 25 dk en zayıf soru tipi<br>3. 10 dk yanlışların çözümü</p><p class="muted">Haftada bir tam deneme çöz.</p>' +
      '<button class="btn secondary yk-wide" onclick="go(\'review\')">Kelime tekrarı</button><button class="btn secondary yk-wide" onclick="go(\'mistakeAcademy\')">Yanlışlarım</button></div>' +
      '<div class="card"><h3>Soru tipi taktikleri</h3>' + types().map(t => '<details><summary>' + t[1] + ' (' + t[2] + ')</summary><p>' + t[3] + '</p></details>').join('') + '</div>';
  }

  const fullExam = exam;
  exam = function () {
    if (mock || !/^(YDS|YÖKDİL) · /.test(String(examCategory))) return fullExam();
    const t = types().find(x => examCategory.endsWith(x[0])), q = examPool[examIndex];
    title(t[1] + ' çalışması', q ? (examIndex + 1) + ' / ' + examPool.length : 'Tamamlandı');
    if (!q) return '<div class="card"><h2>' + examScore + ' / ' + examPool.length + ' doğru</h2><button class="btn yk-wide" onclick="yokdilPractice(\'' + t[0] + '\')">10 soru daha</button><button class="btn secondary yk-wide" onclick="go(\'yokdil\')">Hedef 70 ekranına dön</button></div>';
    return '<div class="card"><p class="yk-q">' + esc(q.q) + '</p>' + q.a.map((a, i) => '<button class="yk-opt" onclick="examGrade(' + i + ')"><b>' + 'ABCDE'[i] + '</b><span>' + esc(a) + '</span></button>').join('') + '</div><div id="examFeedback" aria-live="polite"></div>';
  };

  // One question per screen, with the navigator folded away.
  const resultPage = mockPage;
  mockPage = function () {
    if (!mock || mock.done) return resultPage();
    const q = mock.qs[mock.index], s = Math.max(0, Math.ceil((mock.end - Date.now()) / 1000)), last = mock.qs.length - 1;
    const open = document.getElementById('yk-nav')?.open ? ' open' : '';
    return '<div class="yk-bar"><b>Soru ' + (mock.index + 1) + '/' + mock.qs.length + '</b><span id="mockClock">' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') + '</span></div>' +
      '<div class="card"><p class="yk-q">' + esc(q.q) + '</p>' +
      q.a.map((a, i) => '<button class="yk-opt' + (mock.answers[mock.index] === i ? ' on' : '') + '" aria-pressed="' + (mock.answers[mock.index] === i) + '" onclick="mockPick(' + i + ')"><b>' + 'ABCDE'[i] + '</b><span>' + esc(a) + '</span></button>').join('') +
      '<div class="yk-actions"><button class="btn secondary" ' + (mock.index ? '' : 'disabled') + ' onclick="mockGo(' + (mock.index - 1) + ')">← Önceki</button>' +
      '<button class="btn secondary" onclick="mockMark()">' + (mock.marked[mock.index] ? '⚑ İşaretli' : '⚐ İşaretle') + '</button>' +
      '<button class="btn" ' + (mock.index < last ? '' : 'disabled') + ' onclick="mockGo(' + (mock.index + 1) + ')">Sonraki →</button></div></div>' +
      '<details class="card" id="yk-nav"' + open + '><summary>Soru listesi · ' + Object.keys(mock.answers).length + ' cevaplandı</summary><div class="yk-grid">' +
      mock.qs.map((x, i) => '<button class="' + (i === mock.index ? 'now ' : '') + (mock.answers[i] !== undefined ? 'done' : '') + '" onclick="mockGo(' + i + ')">' + (i + 1) + (mock.marked[i] ? '⚑' : '') + '</button>').join('') +
      '</div><button class="btn yk-wide" onclick="if(confirm(\'Deneme bitirilsin mi?\'))mockFinish()">Denemeyi bitir</button></details>';
  };
  window.mockMark = function () { mock.marked[mock.index] = !mock.marked[mock.index]; persistMock(); render(); };

  const style = document.createElement('style');
  style.textContent = '.yk-switch{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}' +
    '.yk-q{white-space:pre-line;font-size:16px;line-height:1.65}#content details>summary{white-space:pre-line}' +
    '.yk-score{font-size:56px;font-weight:850;line-height:1.1}.yk-score small{font-size:20px;color:var(--muted)}.yk-wide{display:block;width:100%;margin-top:8px}' +
    '.yk-types{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.yk-type{background:var(--panel);border:1px solid var(--line);border-radius:14px;color:var(--text);padding:12px;text-align:left;cursor:pointer}.yk-type b,.yk-type span{display:block}.yk-type span{font-size:12px;color:var(--muted)}.yk-type .bar{margin:8px 0 0;height:6px}' +
    '.yk-opt{display:flex;gap:12px;width:100%;text-align:left;background:#203553;color:#fff;border:1px solid var(--line);border-radius:12px;padding:13px;margin:8px 0;min-height:48px;cursor:pointer;font:inherit}.yk-opt.on{border-color:var(--mint);background:#1d4a4a}.yk-opt b{color:var(--mint)}' +
    '.yk-bar{display:flex;justify-content:space-between;padding:10px 2px;font-size:17px}.yk-actions{display:flex;gap:8px;margin-top:14px}.yk-actions .btn{flex:1}.btn:disabled{opacity:.4}' +
    '.yk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:6px;margin-top:10px}.yk-grid button{min-height:44px;border-radius:8px;border:1px solid var(--line);background:#14223d;color:#fff}.yk-grid .done{background:#1d4a4a}.yk-grid .now{border:2px solid var(--mint)}' +
    '#yk-tabs{display:none}@media(max-width:850px){#yk-tabs{display:grid;grid-template-columns:repeat(5,1fr);position:fixed;left:0;right:0;bottom:0;z-index:40;background:#0b1429;border-top:1px solid var(--line);padding:4px 4px calc(4px + env(safe-area-inset-bottom))}' +
    '#yk-tabs button{background:none;border:0;color:var(--muted);font-size:11px;min-height:52px;padding:2px}#yk-tabs button i{display:block;font-style:normal;font-size:19px}#yk-tabs button.on{color:var(--mint);font-weight:800}' +
    '.side{padding:8px 14px!important;max-height:none!important}.side .mobile-menu{display:none}.side .brand{margin:2px 0;font-size:18px}.side[data-menu="open"]{position:fixed;z-index:1100;inset:0 0 64px 0;height:auto;overflow-y:auto;max-height:none!important}.side[data-menu="open"] nav{max-height:none;display:grid;grid-template-columns:1fr 1fr;gap:6px}.side[data-menu="open"] nav button{background:#14223d;margin:0;font-size:13px}' +
    '.main{padding-bottom:92px!important}.top{display:block}.top>.btn{display:none}.eyebrow{display:none}.h1{font-size:23px!important}}';
  document.head.appendChild(style);

  const nav = document.getElementById('nav');
  const entry = document.createElement('button');
  entry.dataset.p = 'yokdil'; entry.textContent = '🎯 YDS / YÖKDİL 70+';
  if (nav.prepend) nav.prepend(entry);
  const tabs = document.createElement('div');
  tabs.id = 'yk-tabs';
  tabs.innerHTML = [['yokdil', '🎯', 'Hedef 70'], ['books', '📚', 'Dersler'], ['review', '↻', 'Tekrar'], ['dictionary', '🔎', 'Sözlük'], ['menu', '☰', 'Menü']]
    .map(t => '<button type="button" data-tab="' + t[0] + '"><i>' + t[1] + '</i>' + t[2] + '</button>').join('');
  document.body.appendChild(tabs);
  const mark = () => tabs.querySelectorAll?.('button').forEach(b => b.classList.toggle('on', b.dataset.tab === page));
  const menu = document.getElementById('mobile-menu');
  const isOpen = () => document.querySelector('.side')?.dataset?.menu === 'open';
  tabs.addEventListener('click', e => {
    const b = e.target.closest('button[data-tab]');
    if (!b) return;
    if (b.dataset.tab === 'menu') return menu.click();
    if (isOpen()) menu.click();
    go(b.dataset.tab); scrollTo(0, 0);
  });
  nav.addEventListener('click', e => { if (e.target.closest('button') && isOpen()) { menu.click(); scrollTo(0, 0); } });

  const baseRender = render;
  render = function () {
    if (page === 'yokdil') document.querySelector('#content').innerHTML = centre();
    else baseRender();
    mark();
  };
  window.WordSpringYokdil = { EXAMS, own, progress };
  if (page === 'home') go('yokdil');
  else render(); // a resumed exam was drawn before this module loaded
})();
