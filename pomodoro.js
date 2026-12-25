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
    stopSound();
    if (s.date !== today()) { s.date = today(); s.count = 0; }
    if (s.phase === 'focus') {
      if (completed) {s.count++;if(window.WordSpringFocusStatsV2)s.sessions=window.WordSpringFocusStatsV2.record(s.sessions,s.sessionMinutes||s.minutes.focus);}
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
  const quote=document.createElement("p");quote.style.fontSize="13px";quote.style.lineHeight="1.5";const quoteBtn=document.createElement("button");quoteBtn.type="button";quoteBtn.className="btn secondary";quoteBtn.textContent="Yeni motivasyon sözü";let quoteIndex=0;const quotes=window.WordSpringMotivationV2?.list()||[];let currentQuote;function showQuote(q){currentQuote=q;quote.textContent=q?(s.quoteLang==="en"?q.en:q.tr)+" — "+q.author:"";if(q?.source){const a=document.createElement("a");a.href=q.source;a.target="_blank";a.rel="noopener noreferrer";a.textContent=q.kind==="attributed"?" (Atfedilen söz · kaynak)":" (Kaynak)";a.title=q.sourceNote||"";quote.append(a);}}showQuote(window.WordSpringMotivationV2?.daily());function filteredQuotes(){return quotes.filter(q=>(!s.quoteAuthor||q.author===s.quoteAuthor)&&(!s.quoteFavoritesOnly||(s.quoteFavorites||[]).includes(q.id)));}quoteBtn.onclick=()=>{const a=filteredQuotes();showQuote(a.length?a[quoteIndex++%a.length]:null);};const quoteControls=document.createElement("details");quoteControls.innerHTML='<summary>Motivasyon ayarları</summary>';const author=document.createElement("select"),lang=document.createElement("select");author.setAttribute("aria-label","Söz sahibi");lang.setAttribute("aria-label","Söz dili");for(const name of ["",...new Set(quotes.map(q=>q.author))]){const o=document.createElement("option");o.value=name;o.textContent=name||"Tüm kişiler";author.append(o);}for(const [v,t] of [["tr","Türkçe"],["en","English"]]){const o=document.createElement("option");o.value=v;o.textContent=t;lang.append(o);}author.value=s.quoteAuthor||"";lang.value=s.quoteLang==="en"?"en":"tr";author.onchange=()=>{s.quoteAuthor=author.value;save();quoteIndex=0;quoteBtn.click();};lang.onchange=()=>{s.quoteLang=lang.value;save();showQuote(currentQuote);};const fav=document.createElement("button"),only=document.createElement("button"),read=document.createElement("button");for(const b of [fav,only,read]){b.type="button";b.className="btn secondary";}fav.textContent="Favoriye ekle / çıkar";only.textContent="Favoriler / tüm sözler";read.textContent="Sesli oku";fav.onclick=()=>{if(!currentQuote)return;const ids=new Set(Array.isArray(s.quoteFavorites)?s.quoteFavorites:[]);if(ids.has(currentQuote.id))ids.delete(currentQuote.id);else ids.add(currentQuote.id);s.quoteFavorites=[...ids];save();fav.textContent=ids.has(currentQuote.id)?"Favoriden çıkar":"Favoriye ekle";};only.onclick=()=>{s.quoteFavoritesOnly=!s.quoteFavoritesOnly;save();quoteIndex=0;quoteBtn.click();};read.onclick=()=>{if(!currentQuote||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;const u=new SpeechSynthesisUtterance(s.quoteLang==="en"?currentQuote.en:currentQuote.tr);u.lang=s.quoteLang==="en"?"en-US":"tr-TR";speechSynthesis.cancel();speechSynthesis.speak(u);};quoteControls.append(author,lang,fav,only,read);panel.append(quote,quoteBtn,quoteControls);const focusAudio=window.WordSpringFocusAudioV2;const soundBox=document.createElement("div");soundBox.innerHTML='<label style="width:100%">Odak sesi<select id="pomo-sound"><option value="silent">Sessiz</option><option value="white">White Noise</option><option value="pink">Pink Noise (yaklaşık)</option><option value="brown">Brown Noise</option><option value="rain">Yağmur benzeri</option><option value="ocean">Dalga benzeri</option><option value="forest">Orman benzeri</option><option value="fire">Şömine benzeri</option><option value="lofi">Özgün Lo-Fi tarzı melodi</option></select></label><label style="width:100%">Ses seviyesi<input id="pomo-volume" type="range" min="0" max="100" value="35"></label><button type="button" class="btn secondary" id="pomo-preview">Sesi dene / durdur</button><p id="pomo-sound-status" aria-live="polite"></p>';panel.append(soundBox);const presets=document.createElement("div");for(const [focus,short,long] of [[25,5,15],[50,10,20],[90,20,30]]){const b=document.createElement("button");b.type="button";b.className="btn secondary";b.textContent=focus+"/"+short+" dk";b.onclick=()=>{if(s.end||s.left){status.textContent="Mod değiştirmek için önce sayacı sıfırla.";return;}s.minutes={focus,short,long};for(const k of Object.keys(NAMES))panel.querySelector(`[data-min="${k}"]`).value=s.minutes[k];save();paint();};presets.append(b);}panel.append(presets);const sound=soundBox.querySelector("#pomo-sound"),vol=soundBox.querySelector("#pomo-volume"),status=soundBox.querySelector("#pomo-sound-status");sound.value=focusAudio?.modes.includes(s.sound)?s.sound:"silent";vol.value=Number.isFinite(s.volume)?Math.max(0,Math.min(100,s.volume)):35;const mixer=document.createElement("details");mixer.innerHTML='<summary>Ses karıştırıcısı</summary><label style="width:100%"><input type="checkbox" id="pomo-mix-on"> Karışım kullan</label>';const mixOn=mixer.querySelector("#pomo-mix-on");mixOn.checked=!!s.mixOn;const layers=[];for(let i=0;i<3;i++){const row=document.createElement("div"),sel=sound.cloneNode(true),v=document.createElement("input");sel.removeAttribute("id");sel.setAttribute("aria-label","Ses katmanı "+(i+1));sel.value=s.mix?.[i]?.mode||["rain","brown","silent"][i];v.type="range";v.min=0;v.max=100;v.value=s.mix?.[i]?.volume??50;v.setAttribute("aria-label","Katman "+(i+1)+" ses seviyesi");row.append(sel,v);mixer.append(row);layers.push({sel,v});}soundBox.append(mixer);const presetsMix=document.createElement("div");for(const [name,items] of [["Derin odak",[["brown",70],["rain",30],["silent",0]]],["Gece",[["fire",60],["lofi",25],["rain",15]]],["Doğa",[["forest",60],["ocean",30],["pink",10]]]]){const b=document.createElement("button");b.type="button";b.className="btn secondary";b.textContent=name;b.onclick=()=>applyMix(items.map(([mode,volume])=>({mode,volume})));presetsMix.append(b);}mixer.append(presetsMix);function applyMix(items){mixOn.checked=true;layers.forEach((l,i)=>{l.sel.value=focusAudio.modes.includes(items[i]?.mode)?items[i].mode:"silent";l.v.value=items[i]?.volume??0;});changeMix();}const favorite=document.createElement("button"),restore=document.createElement("button");for(const b of [favorite,restore]){b.type="button";b.className="btn secondary";mixer.append(b);}favorite.textContent="Karışımı favoriye kaydet";restore.textContent="Favoriyi yükle";restore.disabled=!Array.isArray(s.favoriteMix);favorite.onclick=()=>{s.favoriteMix=mixItems();save();restore.disabled=false;status.textContent="Favori karışım kaydedildi.";};restore.onclick=()=>{if(Array.isArray(s.favoriteMix))applyMix(s.favoriteMix);};function mixItems(){return layers.map(l=>({mode:l.sel.value,volume:Number(l.v.value)}));}function changeMix(){s.mixOn=mixOn.checked;s.mix=mixItems();save();if(preview||(s.end&&s.phase==="focus"))startSound();}mixOn.onchange=changeMix;for(const l of layers){l.sel.onchange=changeMix;l.v.onchange=changeMix;}let preview=false;async function startSound(){const ok=await (mixOn.checked?focusAudio?.mix(mixItems(),Number(vol.value)):focusAudio?.play(sound.value,Number(vol.value)));status.textContent=ok?"":"Ses başlatılamadı veya durduruldu.";}function stopSound(){preview=false;focusAudio?.stop();}sound.onchange=()=>{s.sound=sound.value;save();if(preview||(s.end&&s.phase==="focus"))startSound();else stopSound();};vol.oninput=()=>{s.volume=Number(vol.value);save();focusAudio?.volume(s.volume);};soundBox.querySelector("#pomo-preview").onclick=()=>{if(preview){stopSound();}else{preview=true;startSound();}};const expand=document.createElement("button");expand.type="button";expand.className="btn secondary";expand.textContent="Tam ekran odak";expand.setAttribute("aria-pressed","false");panel.prepend(expand);const statsBox=document.createElement("details");statsBox.innerHTML='<summary>Çalışma istatistikleri</summary><label>Günlük hedef (dk)<input type="number" min="15" max="480" value="60"></label><div aria-live="off"></div>';panel.append(statsBox);const goalInput=statsBox.querySelector("input"),statsText=statsBox.querySelector("div");goalInput.value=Math.min(480,Math.max(15,Number(s.goal)||60));goalInput.onchange=()=>{s.goal=Math.min(480,Math.max(15,Math.round(Number(goalInput.value)||60)));goalInput.value=s.goal;save();paint();};function paintStats(){const a=window.WordSpringFocusStatsV2?.stats(s.sessions,new Date(),Number(goalInput.value)||60);if(!a)return;statsText.textContent="Bugün: "+a.today+" dk | Son 7 gün: "+a.week+" dk | Son 30 gün: "+a.month+" dk | Toplam: "+a.total+" dk | Seri: "+a.streak+" gün | Hedef: %"+a.percent+(a.peakHour===null?"":" | En çok tamamlanan odak saati: "+a.peakHour+":00");}function closeFocus(){panel.classList.remove("ws-focus-full");expand.textContent="Tam ekran odak";expand.setAttribute("aria-pressed","false");}expand.onclick=()=>{if(panel.classList.contains("ws-focus-full"))closeFocus();else{panel.classList.add("ws-focus-full");expand.textContent="Tam ekrandan çık";expand.setAttribute("aria-pressed","true");}};document.addEventListener("keydown",e=>{if(e.key==="Escape")closeFocus();});style.textContent+='#pomo-panel.ws-focus-full{position:fixed;inset:0;width:100%;max-width:none;height:100dvh;box-sizing:border-box;overflow:auto;z-index:1000;border-radius:0;padding:24px max(16px,calc((100vw - 520px)/2));background:#0b1429}#pomo-panel.ws-focus-full #pomo-time{font-size:clamp(64px,15vw,120px);margin:24px 0}';document.body.appendChild(panel); document.body.appendChild(chip);
  const $p = id => document.getElementById(id);
  function paint() {
    if (s.end && Date.now() >= s.end) { next(true); save(); beep(); panel.hidden = false; }
    paintStats(); const n = remaining();
    chip.textContent = '🍅 ' + clock(n);
    chip.setAttribute('aria-label', 'Pomodoro, ' + NAMES[s.phase] + ' ' + clock(n));
    $p('pomo-phase').textContent = NAMES[s.phase];
    $p('pomo-time').textContent = clock(n);
    $p('pomo-start').textContent = s.end ? 'Duraklat' : s.left ? 'Devam et' : 'Başlat';
    $p('pomo-count').textContent = 'Bugün tamamlanan pomodoro: ' + (s.date === today() ? s.count : 0);
  }
  chip.addEventListener('click', () => { panel.hidden = !panel.hidden; if(panel.hidden)closeFocus(); });
  $p('pomo-start').addEventListener('click', () => {
    if (s.end) { s.left = remaining(); s.end = 0; stopSound(); }
    else {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (Audio && !audio) audio = new Audio();
      audio?.resume();
      if(!s.left)s.sessionMinutes=s.minutes[s.phase];s.end = Date.now() + remaining() * 1000; s.left = 0; if(s.phase==='focus')startSound();else stopSound();
    }
    save(); paint();
  });
  $p('pomo-skip').addEventListener('click', () => { next(false); save(); paint(); });
  $p('pomo-reset').addEventListener('click', () => { s.end = 0; s.left = 0; stopSound(); save(); paint(); });
  panel.addEventListener('change', e => {
    const k = e.target.dataset.min;
    if (!k) return;
    s.minutes[k] = Math.min(90, Math.max(1, Math.round(Number(e.target.value)) || s.minutes[k]));
    e.target.value = s.minutes[k]; save(); paint();
  });
  paint();
  setInterval(paint, 500);
})();
