/* Pomodoro timer: end time is stored, so it stays correct across reloads and backgrounding. */
(function () {
  if (!document.body?.appendChild) return;
  const KEY = 'ws-pomodoro';
  const NAMES = { focus: 'Odak', short: 'Kısa mola', long: 'Uzun mola' };
  let s = { phase: 'focus', end: 0, left: 0, date: '', count: 0, minutes: { focus: 25, short: 5, long: 15 } };
  try { s = Object.assign(s, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const today = () => new Date().toLocaleDateString('sv');
  const remaining = () => s.end ? Math.max(0, Math.ceil((s.end - Date.now()) / 1000)) : s.left || s.minutes[s.phase] * 60;
  const clock = n => String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0');
  let audio;
  function beep() {
    navigator.vibrate?.([300, 150, 300]);
    if (!audio) return;
    [0, .4, .8].forEach(t => {
      const o = audio.createOscillator(), g = audio.createGain();
      o.frequency.value = 880; g.gain.value = .15; o.connect(g); g.connect(audio.destination);
      o.start(audio.currentTime + t); o.stop(audio.currentTime + t + .25);
    });
  }
  function next(completed) {
    if (s.date !== today()) { s.date = today(); s.count = 0; }
    if (s.phase === 'focus') {
      if (completed) s.count++;
      s.phase = completed && s.count % 4 === 0 ? 'long' : 'short';
    } else s.phase = 'focus';
    s.end = 0; s.left = 0;
  }

  const style = document.createElement('style');
  style.textContent = '#pomo-chip{position:fixed;right:12px;bottom:14px;z-index:45;border:1px solid var(--mint);background:#0b1429;color:#fff;border-radius:30px;padding:10px 14px;min-height:44px;font-weight:800;cursor:pointer;box-shadow:0 4px 14px #0008}' +
    '#pomo-panel{position:fixed;right:12px;bottom:66px;z-index:46;width:min(310px,calc(100vw - 24px));background:#14223d;border:1px solid var(--line);border-radius:18px;padding:16px;text-align:center;box-shadow:0 8px 30px #000a}#pomo-panel[hidden]{display:none}' +
    '#pomo-time{font-size:54px;font-weight:850;font-variant-numeric:tabular-nums}#pomo-panel .btn{margin:4px}#pomo-panel label{display:inline-block;width:31%;font-size:12px;color:var(--muted)}#pomo-panel input{text-align:center}' +
    '@media(max-width:850px){#pomo-chip{bottom:76px}#pomo-panel{bottom:128px}.main{padding-bottom:150px!important}}';
  document.head.appendChild(style);
  const chip = document.createElement('button');
  chip.id = 'pomo-chip'; chip.type = 'button';
  const panel = document.createElement('div');
  panel.id = 'pomo-panel'; panel.hidden = true;
  panel.innerHTML = '<b id="pomo-phase"></b><div id="pomo-time"></div><button type="button" class="btn" id="pomo-start"></button><button type="button" class="btn secondary" id="pomo-skip">Atla</button><button type="button" class="btn secondary" id="pomo-reset">Sıfırla</button><p id="pomo-count"></p>' +
    Object.keys(NAMES).map(k => '<label>' + NAMES[k] + ' (dk)<input type="number" inputmode="numeric" min="1" max="90" data-min="' + k + '" value="' + s.minutes[k] + '"></label> ').join('');
  const quote=document.createElement("p");quote.style.fontSize="13px";quote.style.lineHeight="1.5";const quoteBtn=document.createElement("button");quoteBtn.type="button";quoteBtn.className="btn secondary";quoteBtn.textContent="Yeni motivasyon sözü";let quoteIndex=0;const quotes=window.WordSpringMotivationV2?.list()||[];function showQuote(q){quote.textContent=q?q.tr+" — "+q.author:"";if(q?.source){const a=document.createElement("a");a.href=q.source;a.target="_blank";a.rel="noopener noreferrer";a.textContent=q.kind==="attributed"?" (Atfedilen söz · kaynak)":" (Kaynak)";a.title=q.sourceNote||"";quote.append(a);}}showQuote(window.WordSpringMotivationV2?.daily());quoteBtn.onclick=()=>{if(quotes.length)showQuote(quotes[quoteIndex++%quotes.length]);};panel.append(quote,quoteBtn);document.body.appendChild(panel); document.body.appendChild(chip);
  const $p = id => document.getElementById(id);
  function paint() {
    if (s.end && Date.now() >= s.end) { next(true); save(); beep(); panel.hidden = false; }
    const n = remaining();
    chip.textContent = '🍅 ' + clock(n);
    chip.setAttribute('aria-label', 'Pomodoro, ' + NAMES[s.phase] + ' ' + clock(n));
    $p('pomo-phase').textContent = NAMES[s.phase];
    $p('pomo-time').textContent = clock(n);
    $p('pomo-start').textContent = s.end ? 'Duraklat' : s.left ? 'Devam et' : 'Başlat';
    $p('pomo-count').textContent = 'Bugün tamamlanan pomodoro: ' + (s.date === today() ? s.count : 0);
  }
  chip.addEventListener('click', () => { panel.hidden = !panel.hidden; });
  $p('pomo-start').addEventListener('click', () => {
    if (s.end) { s.left = remaining(); s.end = 0; }
    else {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (Audio && !audio) audio = new Audio();
      audio?.resume();
      s.end = Date.now() + remaining() * 1000; s.left = 0;
    }
    save(); paint();
  });
  $p('pomo-skip').addEventListener('click', () => { next(false); save(); paint(); });
  $p('pomo-reset').addEventListener('click', () => { s.end = 0; s.left = 0; save(); paint(); });
  panel.addEventListener('change', e => {
    const k = e.target.dataset.min;
    if (!k) return;
    s.minutes[k] = Math.min(90, Math.max(1, Math.round(Number(e.target.value)) || s.minutes[k]));
    e.target.value = s.minutes[k]; save(); paint();
  });
  paint();
  setInterval(paint, 500);
})();
