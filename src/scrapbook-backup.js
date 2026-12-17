import './style.css';
import * as THREE from 'three';

const heart = '♡';
const memories = [
  { title: 'My favorite kind of cozy', note: 'Big bears. Bigger feelings.', tag: 'THE COZY CHAPTER', image: 1, color: 'rose' },
  { title: 'Just you, me & this moment', note: 'Some places feel like a person.', tag: 'OUR LITTLE ESCAPE', image: 2, color: 'sage' },
  { title: 'A little closer to forever', note: 'The world can wait a little.', tag: 'BETTER TOGETHER', image: 3, color: 'peach' },
  { title: 'You make ordinary magic', note: 'My favorite view is always you.', tag: 'LITTLE THINGS', image: 4, color: 'lavender' },
  { title: 'Always my happy place', note: 'Another memory I get to keep.', tag: 'ONE FOR THE HEART', image: 5, color: 'butter' },
];
const photo = (i, cls = '', eager = false) => `<img class="${cls}" src="/photos/memory-${i}.webp" alt="Our shared memory ${i}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} width="1024" height="1024">`;
document.querySelector('#app').innerHTML = `
  <div class="page-grain" aria-hidden="true"></div>
  <header class="header"><a href="#" class="brand"><span class="brand-heart">♡</span> us, always<span class="brand-dot">.</span></a><nav aria-label="Main navigation"><a class="nav-link" href="#memories">Our memories</a><a class="nav-link" href="#little-things">The little things</a><a class="nav-pill" href="#love-note">A note for you <span>↗</span></a></nav></header>
  <main>
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-copy"><div class="eyebrow"><span class="live-dot"></span> OUR OWN LITTLE CORNER OF THE INTERNET</div><h1 id="hero-title">A little universe.<br>A lot of <em>us.</em><span class="drawn-heart">♡</span></h1><p>A collection of our favorite moments, the silly little things,<br class="desktop-br"> and all the love in between.</p><a class="button primary" href="#memories">Open our memory box <span>↗</span></a><div class="hero-footnote"><span class="tiny-hearts">♡ ♡</span> Made of moments. Kept with love.</div></div>
    <div class="hero-art"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><span class="star star-a">✧</span><span class="star star-b">✦</span><span class="handwritten hero-scribble">my favorite place<br>is next to you <span>↴</span></span><div class="polaroid back-photo">${photo(3, '', true)}<span>you + me = home</span></div><button class="polaroid front-photo" data-photo="0" aria-label="Open our cozy memory"> <span class="tape"></span>${photo(1, '', true)}<span>life is sweeter with you ♡</span></button><div id="heart-scene" aria-hidden="true"><span class="heart-fallback">♥</span></div><span class="art-caption">a tiny world, just for two</span><span class="hero-sticker">100%<br><small>my person</small></span></div>
    <div class="hero-bottom"><span>SCROLL FOR THE GOOD STUFF</span><span class="scroll-arrow">↓</span><span class="edition">OUR STORY · STILL BEING WRITTEN</span></div>
  </section>
  <div class="love-strip" aria-hidden="true"><div>YOU & ME <span>✳</span> THE LITTLE MOMENTS <span>♡</span> MY FAVORITE PERSON <span>✳</span> OUR KIND OF MAGIC <span>♡</span> YOU & ME <span>✳</span> THE LITTLE MOMENTS <span>♡</span> MY FAVORITE PERSON <span>✳</span> OUR KIND OF MAGIC <span>♡</span></div></div>
  <section id="memories" class="memories section"><div class="section-heading reveal"><div><div class="eyebrow">01 / THE MEMORY BOX</div><h2>Some moments deserve<br>to be kept <em>forever.</em></h2></div><div class="heading-aside"><p>A few favorites from our story.<br>Click a photo. Stay a little.</p><span class="handwritten">little moments, big feelings ↙</span></div></div>
    <div class="gallery">${memories.map((m,i) => `<button class="memory-card ${m.color} reveal" data-photo="${i}" style="--card-rotation:${[-3,2,-2,3,-2][i]}deg;--delay:${i%3*90}ms" aria-label="View ${m.title}"><div class="card-image">${photo(m.image)}<span class="image-open">↗</span><span class="image-index">0${i+1}</span></div><div class="card-label">${m.tag}<span>♡</span></div><h3>${m.title}</h3><p>${m.note}</p></button>`).join('')}<div class="memory-end reveal"><span class="stitched-heart">♡</span><h3>So many more<br>to make.</h3><p>Our favorite chapter?<br>The one that comes next.</p><span class="handwritten">to be continued…</span></div></div>
    <div class="gallery-footer"><span>5 LITTLE WINDOWS INTO OUR WORLD</span><span>Every picture, a feeling. <span class="pink">♡</span></span></div>
  </section>
  <section class="little-things section" id="little-things"><div class="little-intro reveal"><div class="eyebrow">02 / IT'S ALWAYS THE LITTLE THINGS</div><h2>Love looks a little<br>like <em>this.</em></h2><p>No grand gestures needed.<br>Just a thousand small reasons to smile.</p><span class="handwritten">the everyday kind of forever ♡</span></div><div class="notes"><article class="note note-pink reveal"><span class="note-icon">☼</span><h3>The safe place</h3><p>Being entirely yourself.<br>And being loved for all of it.</p><span class="note-number">01</span></article><article class="note note-yellow reveal"><span class="note-icon">☺</span><h3>The silly stuff</h3><p>Inside jokes that make no sense.<br>Laughing until everything does.</p><span class="note-number">02</span></article><article class="note note-green reveal"><span class="note-icon">♡</span><h3>The choosing you</h3><p>In every little moment.<br>Again, and again, and again.</p><span class="note-number">03</span></article></div></section>
  <section id="love-note" class="love-note section"><span class="note-star">✧</span><div class="eyebrow reveal">03 / A LITTLE SOMETHING FOR YOU</div><h2 class="reveal">If I could keep one thing,<br>it would be <em>this feeling.</em></h2><p class="reveal">The world is a big, beautiful, chaotic place.<br>But somehow, with you, it feels like home.</p><button id="love-button" class="button primary reveal">A little love, just for you <span>♡</span></button><div id="secret-note" class="secret-note" hidden><span>To my favorite human,</span><p>Of all the moments, in all the worlds,<br>I’m so glad I get to share these with you.</p><span class="handwritten">Here’s to us. Always. ♡</span></div><span class="love-doodle" aria-hidden="true">♡</span></section>
  </main><footer><a href="#" class="brand"><span class="brand-heart">♡</span> us, always.</a><span>A little scrapbook. A whole lot of love.</span><a href="#">BACK TO THE TOP ↑</a></footer>
  <dialog id="lightbox" aria-label="Memory viewer"><div class="lightbox-toolbar"><span id="lightbox-count"></span><button id="slideshow" class="lightbox-tool">Play slideshow</button><a id="download" class="lightbox-tool" download>Download 4K ↗</a><button id="close-lightbox" class="close" aria-label="Close gallery">×</button></div><div class="lightbox-stage"><button id="prev" class="gallery-arrow" aria-label="Previous photo">←</button><img id="lightbox-image" alt=""><button id="next" class="gallery-arrow" aria-label="Next photo">→</button></div><div class="lightbox-caption"><h3 id="lightbox-title"></h3><p id="lightbox-note"></p><small>4K download is an enhanced upscale; original detail is preserved.</small></div></dialog><div id="confetti" aria-hidden="true"></div>`;

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } }), { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
const dialog = document.querySelector('#lightbox');
let current = 0, timer;
function showMemory(i) {
  current = (i + memories.length) % memories.length;
  const m = memories[current];
  const img = document.querySelector('#lightbox-image');
  img.src = `/photos/memory-${m.image}.jpg`; img.alt = m.title;
  document.querySelector('#lightbox-title').textContent = m.title;
  document.querySelector('#lightbox-note').textContent = m.note;
  document.querySelector('#lightbox-count').textContent = `OUR MEMORY BOX / 0${current + 1} OF 05`;
  document.querySelector('#download').href = `/photos/4k/memory-${m.image}.jpg`;
}
document.querySelectorAll('[data-photo]').forEach(el => el.addEventListener('click', () => { showMemory(Number(el.dataset.photo)); dialog.showModal(); document.body.style.overflow = 'hidden'; }));
document.querySelector('#prev').onclick = () => showMemory(current - 1);
document.querySelector('#next').onclick = () => showMemory(current + 1);
document.querySelector('#close-lightbox').onclick = () => dialog.close();
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { clearInterval(timer); timer = null; document.querySelector('#slideshow').textContent = 'Play slideshow'; document.body.style.overflow = ''; });
document.addEventListener('keydown', e => { if (!dialog.open) return; if (e.key === 'ArrowLeft') showMemory(current - 1); if (e.key === 'ArrowRight') showMemory(current + 1); });
document.querySelector('#slideshow').onclick = e => { if (timer) { clearInterval(timer); timer = null; e.target.textContent = 'Play slideshow'; } else { timer = setInterval(() => showMemory(current + 1), 3500); e.target.textContent = 'Pause slideshow'; } };
document.querySelector('#love-button').onclick = () => {
  const note = document.querySelector('#secret-note'); note.hidden = !note.hidden;
  document.querySelector('#love-button').innerHTML = note.hidden ? 'A little love, just for you <span>♡</span>' : 'Keep this close to your heart <span>♥</span>';
  document.querySelector('#love-button').setAttribute('aria-expanded', String(!note.hidden));
  if (!note.hidden && !reducedMotion) for (let i = 0; i < 28; i++) { const h = document.createElement('span'); h.textContent = ['♡','♥','✧'][i%3]; h.style.cssText = `left:${Math.random()*100}%;--drift:${Math.random()*180-90}px;animation-delay:${Math.random()*.5}s;font-size:${12+Math.random()*22}px`; document.querySelector('#confetti').append(h); setTimeout(() => h.remove(), 4200); }
};

// The floating sculpture is modeled locally with Three.js; no external model requests.
const container = document.querySelector('#heart-scene');
try {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setClearColor(0, 0); container.appendChild(renderer.domElement);
  const scene = new THREE.Scene(); const camera = new THREE.PerspectiveCamera(36, container.clientWidth/container.clientHeight, .1, 100); camera.position.z = 8;
  scene.add(new THREE.HemisphereLight(0xfff2e9, 0xb13c5e, 3));
  const light = new THREE.DirectionalLight(0xffffff, 5); light.position.set(-3, 5, 5); scene.add(light);
  const rim = new THREE.DirectionalLight(0xffadc7, 3); rim.position.set(4, -2, 1); scene.add(rim);
  const shape = new THREE.Shape(); shape.moveTo(0, .45); shape.bezierCurveTo(-1.4, 2, -2.5, .1, 0, -1.65); shape.bezierCurveTo(2.5, .1, 1.4, 2, 0, .45);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: .45, bevelEnabled: true, bevelSegments: 8, steps: 1, bevelSize: .25, bevelThickness: .25, curveSegments: 40 }); geo.center();
  const mesh = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: 0xe57391, metalness: .18, roughness: .19, clearcoat: 1, clearcoatRoughness: .1 })); mesh.rotation.set(-.15,-.35,-.13); scene.add(mesh);
  const orbitGroup = new THREE.Group(); scene.add(orbitGroup);
  for (let i=0; i<4; i++) { const mini = new THREE.Mesh(new THREE.SphereGeometry(.06 + i*.012,16,16), new THREE.MeshStandardMaterial({color: i%2 ? 0xf7c782 : 0xe49aaa, metalness:.3,roughness:.3})); const a=i*Math.PI/2; mini.position.set(Math.cos(a)*2, Math.sin(a)*1.8, .4); orbitGroup.add(mini); }
  let targetX = 0, targetY = 0, raf, visible = true;
  container.closest('.hero-art').addEventListener('pointermove', e => { const b = container.getBoundingClientRect(); targetY = (e.clientX-b.left-b.width/2)/b.width*.6; targetX = (e.clientY-b.top-b.height/2)/b.height*.3; });
  const render = t => { if (!reducedMotion) { mesh.rotation.y += (targetY-.35-mesh.rotation.y)*.035; mesh.rotation.x += (targetX-.15-mesh.rotation.x)*.035; mesh.position.y = Math.sin(t*.0012)*.13; orbitGroup.rotation.z = t*.00012; } renderer.render(scene,camera); if (visible && !reducedMotion) raf = requestAnimationFrame(render); };
  const visibility = new IntersectionObserver(([e]) => { visible=e.isIntersecting; cancelAnimationFrame(raf); if(visible) render(performance.now()); }); visibility.observe(container);
  new ResizeObserver(() => { const w=container.clientWidth,h=container.clientHeight; renderer.setSize(w,h); camera.aspect=w/h;camera.updateProjectionMatrix();if(reducedMotion) render(0); }).observe(container);
  container.classList.add('ready'); render(0);
} catch (e) { console.info('Using the decorative heart fallback:', e.message); }
