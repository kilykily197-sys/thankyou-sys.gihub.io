// ==========================================
// STARS
// ==========================================
const starsEl = document.getElementById('stars');
for (let i = 0; i < 280; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    const r = Math.random();
    if (r < .65) star.classList.add('small');
    else if (r < .9) star.classList.add('medium');
    else star.classList.add('big');
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDuration = (2 + Math.random() * 6) + 's';
    star.style.animationDelay = Math.random() * 5 + 's';
    starsEl.appendChild(star);
}

// ==========================================
// ELEMENTS
// ==========================================
const envelope = document.getElementById('envelope');
const envelopePage = document.getElementById('envelopePage');
const letterPage = document.getElementById('letterPage');
const finalPage = document.getElementById('finalPage');
const letterEl = document.getElementById('letter');
const cursorEl = document.getElementById('cursor');
const music = document.getElementById('music');
const photos = document.querySelectorAll('.side-photo');
const heartContainer = document.getElementById('heartContainer');
const waxSeal = document.getElementById('waxSeal');
const particlesContainer = document.getElementById('particlesContainer');

let opened = false;
let isTypingComplete = false;

// ==========================================
// MESSAGE (with decorative dividers & drop cap)
// ==========================================
const message =
    `Mi amor, <span class="highlight-heart">❤️</span>

<span class="divider">✧  ✧  ✧</span>

<span class="dropcap">E</span>ste es un pequeño <span class="highlight-gold">gracias</span> por aguantar a este chico.

Un chicle se queda corto para lo pegado que soy,
la miel no alcanza para explicar lo <span class="highlight-rose">meloso</span> que puedo ser,
y nunca parecen suficientes los besos. <span class="small-heart">❤</span>

Sé que a veces soy un poquitito <span class="highlight-rose">celoso</span>.
Sé que a veces soy un poquito <span class="highlight-rose">molesto</span>.
Y sé que como todos tengo ciertos detallitos
que debo mejorar.

<span class="divider">✧  ✧  ✧</span>

Pero este mensaje es principalmente un <span class="highlight-gold">gracias</span>.

Un gracias a la <span class="highlight-gold">chica más maravillosa</span>.
A la chica que llegó a mi corazón
<span class="highlight-rose">sin darse cuenta</span>.

Una persona que apareció inesperadamente
y que poco a poco se convirtió
en alguien <span class="highlight-gold">demasiado importante</span> para mí.

Y sin saberlo…
no quería que salieras de mi corazón.

Tanto así que creo que ya tengo una <span class="highlight-rose">pequeña prisión</span> para ti ahí.

Pero no una prisión para encerrarte.
Una prisión donde quiero guardar
cada <span class="highlight-gold">sonrisa</span>,
cada <span class="highlight-gold">abrazo</span>,
cada <span class="highlight-gold">momento</span>,
cada <span class="highlight-gold">recuerdo</span> contigo. <span class="small-heart">❤</span>

<span class="divider">✧  ✧  ✧</span>

Porque sí…
fue inesperado sentir todo esto contigo.
Pero creo que lo mejor de todo
es poder <span class="highlight-rose">sentirlo</span>.

Sentir algo que no sabía que podía sentir.

Cada vez que te veo.
Cada vez que pienso en ti.
Cada momento contigo.
Cada segundo…
crece un poquito más.

<span class="divider">✧  ✧  ✧</span>

<span class="highlight-gold">Gracias</span> por estar en mi vida.
<span class="highlight-gold">Gracias</span> por seguir en ella
a pesar de las cosas que han pasado.
<span class="highlight-gold">Gracias</span> por tener paciencia conmigo.
<span class="highlight-gold">Gracias</span> por soportar a este chico.
<span class="highlight-gold">Gracias</span> por cada momento.

Y sobre todo…
<span class="highlight-gold">Gracias</span> porque existe algo que antes eran dos personas…
pero ahora es un:

<span style="font-family:'Great Vibes',cursive;font-size:38px;color:#b48a5c;display:block;text-align:center;margin:6px 0;">
NOSOTROS <span style="color:#d45a5a;">❤️</span>
</span>

Con todo mi amor, <span class="small-heart">❤</span>

<span style="font-family:'Great Vibes',cursive;font-size:32px;color:#b48a5c;display:block;text-align:center;margin-top:4px;">
Johan
</span>`;

// ==========================================
// OPEN ENVELOPE – with wax seal break
// ==========================================
envelope.addEventListener('click', () => {
    if (opened) return;
    opened = true;

    // Break the wax seal with animation
    waxSeal.classList.add('break');

    music.volume = 0;
    music.play().catch(() => {});

    let vol = 0;
    const fade = setInterval(() => {
        vol += 0.025;
        music.volume = vol;
        if (vol >= .82) clearInterval(fade);
    }, 120);

    setTimeout(() => {
        changePage(envelopePage, letterPage);
        startTyping();
    }, 1500); // wait for seal animation
});

// ==========================================
// PAGE TRANSITION
// ==========================================
function changePage(oldPage, newPage) {
    oldPage.classList.remove('active');
    setTimeout(() => {
        newPage.classList.add('active');
    }, 700);
}

// ==========================================
// TYPEWRITER with cursor & particles
// ==========================================
function startTyping() {
    cursorEl.classList.add('active');

    const raw = message;
    const tokens = [];
    let i = 0;
    let current = '';

    while (i < raw.length) {
        if (raw[i] === '<') {
            if (current) { tokens.push({ type: 'text', content: current });
                current = ''; }
            let tag = '';
            while (i < raw.length && raw[i] !== '>') {
                tag += raw[i];
                i++;
            }
            if (i < raw.length) { tag += raw[i];
                i++; }
            tokens.push({ type: 'tag', content: tag });
        } else {
            current += raw[i];
            i++;
        }
    }
    if (current) tokens.push({ type: 'text', content: current });

    let idx = 0;

    function typeNext() {
        if (idx >= tokens.length) {
            // typing complete
            cursorEl.classList.remove('active');
            isTypingComplete = true;
            showPhotos();
            setTimeout(() => {
                changePage(letterPage, finalPage);
                launchHearts();
            }, 6500);
            return;
        }

        const token = tokens[idx];
        if (token.type === 'tag') {
            letterEl.innerHTML += token.content;
            idx++;
            let speed = 12;
            if (token.content.includes('.')) speed = 55;
            if (token.content.includes('<br')) speed = 30;
            if (token.content.includes('divider')) speed = 40;
            setTimeout(typeNext, speed);
        } else {
            const chars = token.content.split('');
            let charIdx = 0;

            function typeChar() {
                if (charIdx >= chars.length) {
                    idx++;
                    setTimeout(typeNext, 18);
                    return;
                }
                const ch = chars[charIdx];
                letterEl.innerHTML += ch;
                charIdx++;

                // Spawn a tiny particle (heart or sparkle) occasionally
                if (Math.random() < 0.08 && !isTypingComplete) {
                    spawnParticle();
                }

                let delay = 16;
                if (ch === '.' || ch === ',' || ch === '…') delay = 60;
                if (ch === '\n') delay = 40;
                if (ch === ' ') delay = 8;
                setTimeout(typeChar, delay);
            }
            typeChar();
        }
    }

    typeNext();
}

// ==========================================
// SPAWN PARTICLE (hearts & sparkles)
// ==========================================
function spawnParticle() {
    if (!particlesContainer) return;
    const el = document.createElement('div');
    el.className = 'particle';
    const icons = ['❤️', '✦', '♥', '💕', '✨', '♡', '✧'];
    el.textContent = icons[Math.floor(Math.random() * icons.length)];
    el.style.left = (10 + Math.random() * 80) + '%';
    el.style.top = (10 + Math.random() * 80) + '%';
    el.style.fontSize = (12 + Math.random() * 22) + 'px';
    el.style.animationDuration = (4 + Math.random() * 4) + 's';
    el.style.opacity = '0.9';
    el.style.color = ['#d45a5a', '#f5c6a0', '#e8a87c', '#b48a5c'][Math.floor(Math.random() * 4)];
    particlesContainer.appendChild(el);
    setTimeout(() => el.remove(), 8000);
}

// ==========================================
// SHOW PHOTOS
// ==========================================
function showPhotos() {
    photos.forEach((photo, index) => {
        setTimeout(() => {
            photo.style.opacity = '1';
            photo.style.transform = 'rotate(0deg) translateX(0) scale(1)';
        }, index * 1400 + 300);
    });
}

// ==========================================
// LAUNCH HEARTS (final page)
// ==========================================
function launchHearts() {
    const container = document.getElementById('heartContainer');
    if (!container) return;
    for (let i = 0; i < 45; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = ['❤️', '♥', '❤', '♥️', '💕', '💗', '💖'][Math.floor(Math.random() * 7)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (18 + Math.random() * 34) + 'px';
        heart.style.animationDuration = (6 + Math.random() * 6) + 's';
        heart.style.animationDelay = (Math.random() * 8) + 's';
        heart.style.opacity = 0.4 + Math.random() * 0.5;
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 14000);
    }
    setInterval(() => {
        for (let i = 0; i < 12; i++) {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.textContent = ['❤️', '♥', '❤', '♥️', '💕', '💗', '💖'][Math.floor(Math.random() * 7)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = (16 + Math.random() * 28) + 'px';
            heart.style.animationDuration = (6 + Math.random() * 6) + 's';
            heart.style.opacity = 0.3 + Math.random() * 0.5;
            container.appendChild(heart);
            setTimeout(() => heart.remove(), 14000);
        }
    }, 10000);
}

// ==========================================
// HEART BUTTON – burst
// ==========================================
document.getElementById('heartButton')?.addEventListener('click', function(e) {
    for (let i = 0; i < 18; i++) {
        const heart = document.createElement('div');
        heart.textContent = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = (e.clientX + (Math.random() - 0.5) * 160) + 'px';
        heart.style.top = (e.clientY + (Math.random() - 0.5) * 160) + 'px';
        heart.style.fontSize = (18 + Math.random() * 30) + 'px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '999';
        heart.style.transition = 'all 1.8s cubic-bezier(.23,1,.32,1)';
        heart.style.opacity = '1';
        heart.style.transform = 'scale(1) rotate(0deg)';
        document.body.appendChild(heart);
        requestAnimationFrame(() => {
            heart.style.transform =
                `translate(${(Math.random()-0.5)*300}px, ${-200 - Math.random()*400}px) scale(${0.2+Math.random()*0.6}) rotate(${(Math.random()-0.5)*120}deg)`;
            heart.style.opacity = '0';
        });
        setTimeout(() => heart.remove(), 2200);
    }
});