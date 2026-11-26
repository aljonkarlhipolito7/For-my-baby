/* ============ OUR LOVE STORY — SCRIPT ============ */

/* ---------------------------------------------------------
   EDIT YOUR MEMORIES HERE.
   Pictures: memory1.jpg ... memory10.jpg (same folder).
   --------------------------------------------------------- */
const MEMORIES = [
  { title:"The Day We Met", date:"January 1, 2024", note:"where it all began ♡",
    story:"I didn't know that an ordinary day was about to become my favorite one. You smiled, and somehow the whole room felt softer, warmer, brighter.",
    msg:"I'd choose that day all over again." },
  { title:"Our First Conversation", date:"January 3, 2024", note:"we talked for hours",
    story:"We started with small talk and ended up sharing pieces of our hearts. Time disappeared, and I remember thinking: I could listen to you forever.",
    msg:"You made words feel like home." },
  { title:"The First Time We Went Out", date:"February 14, 2024", note:"nervous but so happy",
    story:"I changed my outfit three times and still felt nervous. Then you laughed at my terrible joke, and every worry melted away.",
    msg:"Best first date, ever." },
  { title:"Little Moments, Big Feelings", date:"March 2024", note:"the small things ✨",
    story:"It's the quiet things I treasure: your hand finding mine, shared snacks, a look across the room that says everything without a single word.",
    msg:"Small moments, my biggest joys." },
  { title:"Our Favorite Memories", date:"April 2024", note:"keep this one forever",
    story:"If I could keep only a handful of days in a jar, these would be them. Golden light, easy laughter, and you beside me.",
    msg:"I'd relive them all." },
  { title:"The Days We Laughed the Most", date:"June 2024", note:"cheeks hurt from smiling",
    story:"We laughed until we couldn't breathe, over nothing and everything. You are the reason my smile feels real.",
    msg:"Your laugh is my favorite sound." },
  { title:"A Moment I Will Never Forget", date:"August 2024", note:"time stood still",
    story:"For one perfect moment the world went quiet. I looked at you and knew, completely and without doubt, that my heart had found its place.",
    msg:"That was the moment I knew." },
  { title:"The Unexpected Adventures", date:"October 2024", note:"wrong turn, best day",
    story:"Wrong turns, surprise plans, and spontaneous detours: with you, even getting lost becomes a story I love telling.",
    msg:"Adventure is better with you." },
  { title:"My Favorite Person", date:"December 2024", note:"my person ♡",
    story:"You are the first person I want to tell good news to, and the one I need on hard days. Somehow you are both my calm and my excitement.",
    msg:"Always you." },
  { title:"The Beginning of Forever", date:"Today, and always", note:"to be continued...",
    story:"Every memory led me here, to a love that feels like coming home. And I have a feeling the best pages haven't been written yet.",
    msg:"Forever starts with you." }
];

/* ---------------- setup ---------------- */
const $ = s => document.querySelector(s);
const TOTAL = MEMORIES.length;          // spreads 0..9 are memories, spread 10 is the ending
let cur = 0, busy = false;
const fx = $('#fx'), book = $('#book'), leftPage = $('#leftPage'), rightPage = $('#rightPage');
const isMobile = () => window.matchMedia('(max-width:820px)').matches;

/* decoration variety: each memory gets a different arrangement */
const TILTS = [-4,3,-2,4,-3,2,-5,3,-2,4];
const TAPES = ['t1','t2','t3'];
const POOL  = ['♡','✦','♡','✧','♡','✦'];
const SPOTS = [[['6%','8%'],['84%','80%']],[['82%','6%'],['8%','82%']],[['8%','45%'],['86%','40%']],[['50%','4%'],['12%','88%']]];

function stickers(i){
  return SPOTS[i % 4].map((p, k) =>
    `<span class="stk" style="left:${p[0]};top:${p[1]};animation-delay:${k*.8}s">${POOL[(i + k*3) % POOL.length]}</span>`).join('');
}
const img = i => `<div class="photo"><img src="memory${i+1}.jpg" alt="Memory ${i+1}" onerror="this.remove()"><span>♡<br>memory${i+1}.jpg</span></div>`;

/* ---------------- page templates ---------------- */
function leftHTML(i){
  if (i < TOTAL){
    return `<figure class="polaroid" style="--tilt:${TILTS[i]}deg">
      <i class="tape ${TAPES[i%3]}"></i>${i%2 ? '<i class="clip"></i>' : ''}
      ${img(i)}<figcaption>${MEMORIES[i].note}</figcaption></figure>${stickers(i)}<svg class="deco m-sprig"><use href="#sprig" width="100%" height="100%"/></svg>`;
  }
  let minis = MEMORIES.map((m,k) =>
    `<div class="mini" data-i="${k}" tabindex="0" title="Tap to view" style="--tilt:${TILTS[k]}deg">${img(k)}</div>`).join('');
  return `<div class="collage"><h3 class="ov-title">Our Memories ♡</h3>${minis}<p class="ov-cap">Tap a photo to view our special memory ♡</p></div><span class="stk" style="left:6%;top:6%">💜</span><span class="stk" style="left:88%;top:88%">✨</span>`;
}
function rightHTML(i){
  if (i < TOTAL){
    const m = MEMORIES[i];
    return `<div class="r-inner"><span class="num">Memory ${String(i+1).padStart(2,'0')}</span>
      <h2>${m.title}</h2><p class="date">${m.date}</p><div class="rule">❦</div>
      <p class="story">${m.story}</p><p class="msg">${m.msg} ♡</p></div>${stickers(i+5)}`;
  }
  return `<div class="r-inner ending"><h2>AND THIS IS JUST THE BEGINNING...</h2><div class="rule">❦</div>
    <p class="story">Thank you for every memory, every laugh, and every quiet moment in between. Thank you for the love you give so freely. I'm grateful for all that we've been, and so excited for everything still to come.</p>
    <p class="msg">The best chapters are still ahead. ♡</p>
    <button id="readBtn" class="glow-btn">READ MY LETTER ♡</button></div>${stickers(2)}`;
}

/* ---------------- rendering ---------------- */
function updateUI(){
  $('#counter').textContent = cur < TOTAL ? `MEMORY ${String(cur+1).padStart(2,'0')} / ${TOTAL}` : 'THE BEGINNING ♡';
  $('#bar').style.width = ((cur+1) / (TOTAL+1) * 100) + '%';
  $('#prevBtn').disabled = cur === 0;
  $('#nextBtn').disabled = cur === TOTAL;
}
function render(i){ leftPage.innerHTML = leftHTML(i); rightPage.innerHTML = rightHTML(i); }

function go(dir){
  const n = cur + dir;
  if (busy || n < 0 || n > TOTAL) return;
  busy = true; chime(dir > 0 ? 660 : 520); hearts(innerWidth/2, innerHeight/2, 8);
  const old = cur; cur = n; updateUI();

  if (isMobile()){                       // mobile: soft fade-and-lift instead of a 3D flip
    book.classList.add('swap');
    setTimeout(() => render(n), 350);
    setTimeout(() => { book.classList.remove('swap'); busy = false; }, 800);
    return;
  }
  const next = dir > 0, leaf = document.createElement('div');
  leaf.className = 'leaf ' + (next ? 'right' : 'left');
  leaf.innerHTML = `<div class="page face ${next?'right':'left'}">${next ? rightHTML(old) : leftHTML(old)}</div>
                    <div class="page face back ${next?'left':'right'}">${next ? leftHTML(n) : rightHTML(n)}</div>`;
  if (next) rightPage.innerHTML = rightHTML(n); else leftPage.innerHTML = leftHTML(n);
  book.appendChild(leaf);
  void leaf.offsetWidth;                 // force reflow so the transition runs
  leaf.classList.add('go');
  setTimeout(() => { render(n); leaf.remove(); busy = false; }, 980);
}

/* ---------------- password screen ----------------
   Change the code here. Music starts automatically once it is entered correctly. */
const PASSWORD = '040726';
$('#lockForm').addEventListener('submit', e => {
  e.preventDefault();
  const input = $('#pw'), card = $('#lockForm');
  if (input.value.trim() === PASSWORD){
    chime(880); hearts(innerWidth/2, innerHeight/2, 16);
    if (musicOn) startMusic();            // auto-play after logging in
    show('intro');
  } else {
    $('#pwMsg').textContent = 'Hmm, that\u2019s not it. Try again ♡';
    input.value = ''; dots(); card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
  }
});
$('#keypad').addEventListener('click', e => {      // on-screen number buttons
  const b = e.target.closest('.key'); if (!b) return;
  const input = $('#pw'), k = b.dataset.k; chime(500 + Math.random()*200);
  $('#pwMsg').textContent = '';
  if (k === 'del') input.value = input.value.slice(0, -1);
  else if (k === 'clr') input.value = '';
  else if (input.value.length < 6) input.value += k;
  dots();
});
$('#pw').addEventListener('input', e => { e.target.value = e.target.value.replace(/\D/g, ''); dots(); });
function dots(){ const n = $('#pw').value.length; document.querySelectorAll('#dots i').forEach((x,k) => x.classList.toggle('on', k < n)); }
$('#dots').onclick = () => $('#pw').focus();
setTimeout(() => $('#pw').focus(), 300);

/* ---------------- screens ---------------- */
function show(id){
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const t = document.getElementById(id); t.classList.add('active'); t.scrollTop = 0;
}
$('#openBtn').onclick = e => {
  chime(880); hearts(e.clientX, e.clientY, 14);
  $('#closedBook').classList.add('opening');
  setTimeout(() => { cur = 0; busy = false; render(0); updateUI(); show('bookScreen'); chime(660); }, 1500);
};
$('#prevBtn').onclick = () => go(-1);
$('#nextBtn').onclick = () => go(1);
$('#replayBtn').onclick = () => { chime(520); cur = 0; $('#closedBook').classList.remove('opening'); show('intro'); };
document.addEventListener('click', e => {
  const mini = e.target.closest('.mini');
  if (mini){ openLB(+mini.dataset.i); chime(700); hearts(e.clientX, e.clientY, 6); return; }
  if (e.target.closest('#readBtn')){ chime(740); hearts(e.clientX, e.clientY, 14); resetEnvelope(); show('letterScreen'); }
  else if (e.target.closest('#book')) hearts(e.clientX, e.clientY, 5);
});
document.addEventListener('keydown', e => {
  if (lbOpen){ if (e.key==='Escape') closeLB(); if (e.key==='ArrowRight') lbGo(1); if (e.key==='ArrowLeft') lbGo(-1); return; }
  if (!$('#bookScreen').classList.contains('active')) return;
  if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1);
});

/* ---------------- effects ---------------- */
function hearts(x, y, n){
  for (let k = 0; k < n; k++){
    const h = document.createElement('span'); h.className = 'burst'; h.textContent = '♡';
    h.style.cssText = `left:${x}px;top:${y}px;--dx:${(Math.random()-.5)*160}px;--dy:${-30-Math.random()*130}px;font-size:${12+Math.random()*16}px`;
    fx.appendChild(h); setTimeout(() => h.remove(), 900);
  }
}
let lastSpark = 0;
document.addEventListener('mousemove', e => {                // sparkles over photographs
  if (!e.target.closest || !e.target.closest('.photo') || Date.now() - lastSpark < 70) return;
  lastSpark = Date.now();
  const s = document.createElement('span'); s.className = 'spark'; s.textContent = '✦';
  s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--dx:${(Math.random()-.5)*50}px;--dy:${-10-Math.random()*40}px;font-size:${8+Math.random()*10}px`;
  fx.appendChild(s); setTimeout(() => s.remove(), 700);
});
for (let k = 0; k < 45; k++){                                  // twinkling stars
  const s = document.createElement('i'); s.className = 'star';
  s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*3}s`;
  fx.appendChild(s);
}
setInterval(() => {                                            // slowly rising hearts
  const h = document.createElement('span'); h.className = 'fh'; h.textContent = '♡';
  h.style.cssText = `left:${Math.random()*100}%;font-size:${12+Math.random()*22}px;animation-duration:${9+Math.random()*7}s;--dx:${(Math.random()-.5)*120}px`;
  fx.appendChild(h); setTimeout(() => h.remove(), 16000);
}, 1100);

/* soft chime (Web Audio, no files needed; silent if blocked) */
let ac;
function chime(freq){
  try{
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine'; o.frequency.value = freq; g.gain.setValueAtTime(.08, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + .8);
    o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + .8);
  }catch(err){}
}

/* ---------------- envelope -> letter ---------------- */
const env = $('#envelope'), letterEl = $('.letter');
function resetEnvelope(){
  env.classList.remove('open','gone'); env.style.display = '';
  letterEl.classList.remove('show'); $('#envHint').style.display = '';
}
function openEnvelope(e){
  if (env.classList.contains('open')) return;
  chime(740); if (e && e.clientX) hearts(e.clientX, e.clientY, 10);
  env.classList.add('open'); $('#envHint').style.display = 'none';
  setTimeout(() => env.classList.add('gone'), 1100);
  setTimeout(() => { env.style.display = 'none'; letterEl.classList.add('show'); $('#letterScreen').scrollTop = 0; chime(880); }, 1600);
}
env.addEventListener('click', openEnvelope);
env.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openEnvelope(); });

/* ---------------- memory viewer (overview collage) ---------------- */
let lbIdx = 0, lbOpen = false;
function openLB(i){
  lbIdx = (i + TOTAL) % TOTAL; const m = MEMORIES[lbIdx];
  $('#lbPhoto').innerHTML = `<figure class="polaroid" style="--tilt:${TILTS[lbIdx]}deg"><i class="tape ${TAPES[lbIdx%3]}"></i>${img(lbIdx)}<figcaption>${m.note}</figcaption></figure>`;
  $('#lbText').innerHTML = `<span class="num">Memory ${String(lbIdx+1).padStart(2,'0')}</span><h2>${m.title}</h2><p class="date">${m.date}</p><div class="rule">❦</div><p class="story">${m.story}</p><p class="msg">${m.msg} ♡</p>`;
  $('#lightbox').classList.add('open'); $('#lightbox').setAttribute('aria-hidden','false'); lbOpen = true;
}
function closeLB(){ $('#lightbox').classList.remove('open'); $('#lightbox').setAttribute('aria-hidden','true'); lbOpen = false; }
function lbGo(d){ chime(600); openLB(lbIdx + d); }
$('#lbClose').onclick = closeLB;
$('#lbPrev').onclick = () => lbGo(-1);
$('#lbNext').onclick = () => lbGo(1);
$('#lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') closeLB(); });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('mini')) openLB(+e.target.dataset.i); });

/* ---------------- background music ----------------
   Starts when "OPEN OUR SCRAPBOOK" is clicked (browsers need a click before audio).
   Put your own song in this folder as music.mp3 and it will be used automatically.
   If there is no music.mp3, a soft built-in melody plays instead. */
const bgm = new Audio('music.mp3'); bgm.loop = true; bgm.volume = .5;
let musicOn = true, synthTimer = null, synthStep = 0;
const MELODY = [261.63,329.63,392,523.25,392,329.63, 293.66,349.23,440,587.33,440,349.23,
                246.94,329.63,392,493.88,392,329.63, 261.63,329.63,392,523.25,659.25,523.25];
function startSynth(){
  try{
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
    clearInterval(synthTimer);
    synthTimer = setInterval(() => {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
      o.type = 'sine'; o.frequency.value = MELODY[synthStep++ % MELODY.length];
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.05, t + .05);
      g.gain.exponentialRampToValueAtTime(.0001, t + 1.8);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 1.9);
    }, 650);
  }catch(err){}
}
function startMusic(){ bgm.play().catch(startSynth); }
function stopMusic(){ bgm.pause(); clearInterval(synthTimer); synthTimer = null; }
$('#musicBtn').onclick = () => {
  musicOn = !musicOn;
  $('#musicBtn').textContent = musicOn ? '♪ Music: ON' : '♪ Music: OFF';
  if (musicOn) startMusic(); else stopMusic();
};

render(0); updateUI();
