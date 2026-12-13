const pages = [
  {
    title: 'A sky-full idea',
    text: 'Johnny looked up at the twinkly night. “I wonder what Mars feels like?” he asked. Then he made a plan: build a rocket, pack a snack, and go see!',
    hint: 'Tap the arrows to help Johnny get ready.',
    art: 'rocket',
  },
  {
    title: 'Find the stardust',
    text: 'Before takeoff, Johnny needed stardust for his shiny rocket boots. The backyard was full of stars hiding in funny places.',
    hint: 'Find all 4 stars hiding in the sky!',
    art: 'stars',
  },
  {
    title: 'Blast off!',
    text: 'Johnny buckled in tight. “Three… two… one!” The rocket rumbled, wiggled, and zoomed right past the sleepy clouds.',
    hint: 'Give the rocket a countdown tap.',
    art: 'launch',
  },
  {
    title: 'A bumpy red hello',
    text: 'Mars was red and rocky, but Johnny spotted something wonderful: a tiny moon waving hello. He waved back with both hands.',
    hint: 'Tap the little moon to say hello.',
    art: 'mars',
  },
  {
    title: 'Home is a story',
    text: 'Johnny brought home a pocketful of Mars dust and a head full of stars. He built a new rocket for his friends—and the next adventure began.',
    hint: 'The end… or the beginning of your next adventure!',
    art: 'finish',
  },
];

let current = 0;
let soundOn = true;
const pageArt = document.querySelector('#pageArt');
const pageCopy = document.querySelector('#pageCopy');
const pageHint = document.querySelector('#pageHint');
const pageNumber = document.querySelector('#pageNumber');
const progressText = document.querySelector('#progressText');
const progressPercent = document.querySelector('#progressPercent');
const progressBar = document.querySelector('#progressBar');
const prevPage = document.querySelector('#prevPage');
const nextPage = document.querySelector('#nextPage');
const pagerDots = document.querySelector('#pagerDots');

function playFlip() {
  if (!soundOn) return;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  const audio = new AudioContext();
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = 'triangle'; osc.frequency.setValueAtTime(460, audio.currentTime); osc.frequency.exponentialRampToValueAtTime(180, audio.currentTime + .16);
  gain.gain.setValueAtTime(.0001, audio.currentTime); gain.gain.exponentialRampToValueAtTime(.08, audio.currentTime + .015); gain.gain.exponentialRampToValueAtTime(.0001, audio.currentTime + .18);
  osc.connect(gain); gain.connect(audio.destination); osc.start(); osc.stop(audio.currentTime + .2);
}

function artMarkup(type) {
  const base = '<div class="art-scene"><span class="star s1">✦</span><span class="star s2">✧</span><span class="star s3">✦</span><span class="star s4">✧</span><div class="moon"></div><div class="hill back"></div><div class="hill"></div>';
  if (type === 'rocket' || type === 'launch') return `${base}<div class="rocket"><span class="fin left"></span><span class="fin right"></span></div><div class="johnny"><div class="hair"></div><div class="head"></div><div class="body"></div><div class="arm left"></div><div class="arm right"></div><div class="leg left"></div><div class="leg right"></div></div></div>`;
  if (type === 'stars') return `${base}<div class="johnny"><div class="hair"></div><div class="head"></div><div class="body"></div><div class="arm left"></div><div class="arm right"></div><div class="leg left"></div><div class="leg right"></div></div><div class="activity-stars" id="starGame"><button class="tap-star" type="button" aria-label="Find star 1">✦</button><button class="tap-star" type="button" aria-label="Find star 2">✦</button><button class="tap-star" type="button" aria-label="Find star 3">✦</button><button class="tap-star" type="button" aria-label="Find star 4">✦</button></div><div class="activity-panel"><strong id="starCount">0 / 4</strong> stars found</div></div>`;
  if (type === 'mars') return `<div class="art-scene mars-scene"><div class="mars-planet"></div><button class="moon-button" id="moonButton" type="button" aria-label="Wave to the moon">☾</button><span class="mars-star">✦</span><span class="mars-star two">✦</span><div class="mars-rover">▰</div><div class="activity-panel"><strong id="moonMessage">Tap the moon!</strong></div></div>`;
  if (type === 'finish') return `<div class="art-scene finish-scene"><div class="finish-sun">☀</div><div class="finish-planet">♂</div><div class="finish-card"><span>Mission<br>complete!</span><strong>★★★★★</strong></div><div class="finish-rocket">🚀</div></div>`;
  return `${base}<button class="orbit-button" id="launchButton" type="button">Start countdown 🚀</button><div class="countdown" id="countdown"></div></div>`;
}

function render() {
  const page = pages[current];
  pageArt.innerHTML = artMarkup(page.art);
  pageCopy.innerHTML = `<h2>${page.title}</h2><p>${page.text}</p>`;
  pageHint.textContent = page.hint;
  pageNumber.textContent = String(current + 1).padStart(2, '0');
  progressText.textContent = `Page ${current + 1} of ${pages.length}`;
  const percent = Math.round(((current + 1) / pages.length) * 100);
  progressPercent.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;
  prevPage.disabled = current === 0; nextPage.disabled = current === pages.length - 1;
  pagerDots.querySelectorAll('.dot').forEach((dot, i) => dot.classList.toggle('active', i === current));
  bindActivities();
}

function bindActivities() {
  document.querySelectorAll('.tap-star').forEach((star) => star.addEventListener('click', () => {
    star.classList.add('found'); star.disabled = true;
    const found = document.querySelectorAll('.tap-star.found').length;
    document.querySelector('#starCount').textContent = `${found} / 4`;
    if (found === 4) document.querySelector('#starCount').textContent = 'All 4';
    playFlip();
  }));
  const launch = document.querySelector('#launchButton');
  if (launch) launch.addEventListener('click', () => {
    const display = document.querySelector('#countdown'); let count = 3;
    launch.disabled = true;
    const tick = () => { display.textContent = count ? count-- : 'BLAST OFF!'; if (count >= 0) setTimeout(tick, 600); else launch.disabled = false; playFlip(); };
    tick();
  });
  const moon = document.querySelector('#moonButton');
  if (moon) moon.addEventListener('click', () => { moon.textContent = '☽'; document.querySelector('#moonMessage').textContent = 'The moon waves back! ✨'; playFlip(); });
}

pages.forEach((_, i) => { const dot = document.createElement('button'); dot.className = `dot${i === 0 ? ' active' : ''}`; dot.type = 'button'; dot.ariaLabel = `Go to page ${i + 1}`; dot.addEventListener('click', () => { if (i !== current) { current = i; playFlip(); render(); } }); pagerDots.appendChild(dot); });
prevPage.addEventListener('click', () => { if (current > 0) { current--; playFlip(); render(); } });
nextPage.addEventListener('click', () => { if (current < pages.length - 1) { current++; playFlip(); render(); } });
document.querySelector('#soundToggle').addEventListener('click', (event) => { soundOn = !soundOn; event.currentTarget.ariaPressed = soundOn; event.currentTarget.querySelector('.sound-label').textContent = soundOn ? 'Sound on' : 'Sound off'; event.currentTarget.querySelector('span').textContent = soundOn ? '🔊' : '🔇'; });
document.addEventListener('keydown', (event) => { if (event.key === 'ArrowLeft') prevPage.click(); if (event.key === 'ArrowRight') nextPage.click(); });
render();
