
// =====================================================
// [01] MOBILE NAVIGATION MENU
// =====================================================

const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

const navItems = navLinks.querySelectorAll('a');

navItems.forEach(link => {
    link.addEventListener('pointermove', event => {
        if (!window.matchMedia('(hover: hover)').matches) return;

        const rect = link.getBoundingClientRect();
        const distance = Math.abs(event.clientX - (rect.left + rect.width / 2));
        const scale = Math.max(1, 1.16 - distance / 400);
        link.style.transform = `translateY(-2px) scale(${scale})`;
    });

    link.addEventListener('pointerleave', () => {
        link.style.transform = '';
    });
});

// Close menu after clicking a navigation link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
    });
});


// =====================================================
// [02] AUTOMATIC CURRENT YEAR
// =====================================================

document.getElementById('year').textContent =
    new Date().getFullYear();


// =====================================================
// [03] PROFILE PHOTO UPLOAD
// =====================================================

const photoUpload = document.getElementById('photoUpload');
const profileImage = document.getElementById('profileImage');
const initials = document.getElementById('initials');

photoUpload.addEventListener('change', event => {

    const file = event.target.files[0];

    if (!file) return;

    // Check whether the selected file is an image
    if (!file.type.startsWith('image/')) {
        alert('Please choose an image file.');
        return;
    }

    // Read and display the selected image
    const reader = new FileReader();

    reader.onload = () => {
        profileImage.src = reader.result;
        profileImage.style.display = 'block';
        if (initials) initials.style.display = 'none';
    };

    reader.readAsDataURL(file);
});


// =====================================================
// [04] POINTER-LINKED ATMOSPHERE
// =====================================================

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('pointermove', event => {
        document.documentElement.style.setProperty('--mouse-x', `${event.clientX}px`);
        document.documentElement.style.setProperty('--mouse-y', `${event.clientY}px`);
    }, { passive: true });
}


// =====================================================
// [05] ANIMATED GALAXY STARFIELD
// =====================================================

const spaceCanvas = document.getElementById('spaceCanvas');
const spaceContext = spaceCanvas.getContext('2d');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let stars = [];
let shootingStars = [];
let planets = [];
let ships = [];
let dataNodes = [];

function resizeSpace() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    spaceCanvas.width = window.innerWidth * ratio;
    spaceCanvas.height = window.innerHeight * ratio;
    spaceCanvas.style.width = `${window.innerWidth}px`;
    spaceCanvas.style.height = `${window.innerHeight}px`;
    spaceContext.setTransform(ratio, 0, 0, ratio, 0, 0);

    const count = Math.min(220, Math.floor(window.innerWidth * window.innerHeight / 6500));
    stars = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 1.25 + 0.15,
        alpha: Math.random() * 0.7 + 0.25,
        speed: Math.random() * 0.012 + 0.004,
        phase: Math.random() * Math.PI * 2
    }));

    dataNodes = Array.from({ length: Math.min(34, Math.floor(window.innerWidth / 38)) }, (_, index) => {
        const side = index % 2 === 0 ? 1 : -1;
        const x = side > 0
            ? Math.random() * window.innerWidth * 0.24
            : window.innerWidth * (0.76 + Math.random() * 0.24);

        return {
            x,
            y: Math.random() * window.innerHeight,
            radius: Math.random() * 1.8 + 0.7,
            phase: Math.random() * Math.PI * 2
        };
    });

    if (window.innerWidth > 760) {
        planets = [
            { x: window.innerWidth * .82, y: window.innerHeight * .22, radius: 34, colorA: '#79baff', colorB: '#253aa4', ring: true, phase: .4 },
            { x: window.innerWidth * .10, y: window.innerHeight * .72, radius: 21, colorA: '#ffb36b', colorB: '#9a3d63', ring: false, phase: 2.1 },
            { x: window.innerWidth * .70, y: window.innerHeight * .82, radius: 12, colorA: '#d8c5ff', colorB: '#6845b5', ring: false, phase: 3.5 }
        ];
        ships = [
            { x: -120, y: window.innerHeight * .28, speed: .32, scale: .85, phase: 0 },
            { x: window.innerWidth * .55, y: window.innerHeight * .12, speed: -.20, scale: .55, phase: 2 }
        ];
    } else {
        planets = [
            { x: window.innerWidth * .82, y: window.innerHeight * .18, radius: 20, colorA: '#79baff', colorB: '#253aa4', ring: true, phase: .4 },
            { x: window.innerWidth * .12, y: window.innerHeight * .78, radius: 14, colorA: '#ffb36b', colorB: '#9a3d63', ring: false, phase: 2.1 }
        ];
        ships = [
            { x: -80, y: window.innerHeight * .31, speed: .22, scale: .62, phase: 0 }
        ];
    }
}

function createShootingStar() {
    shootingStars.push({
        x: Math.random() * window.innerWidth * 0.75,
        y: Math.random() * window.innerHeight * 0.45,
        vx: 7 + Math.random() * 4,
        vy: 3 + Math.random() * 2,
        life: 1
    });
}

function drawSpace(time) {
    spaceContext.clearRect(0, 0, window.innerWidth, window.innerHeight);

    // Keep the digital constellation around the edges so the hero stays readable.
    dataNodes.forEach((node, index) => {
        dataNodes.slice(index + 1).forEach(other => {
            const distance = Math.hypot(node.x - other.x, node.y - other.y);
            if (distance > 155) return;

            spaceContext.beginPath();
            spaceContext.strokeStyle = `rgba(83, 190, 255, ${(1 - distance / 155) * 0.15})`;
            spaceContext.lineWidth = 0.7;
            spaceContext.moveTo(node.x, node.y);
            spaceContext.lineTo(other.x, other.y);
            spaceContext.stroke();
        });

        const pulse = reducedMotion ? 0.5 : 0.35 + (Math.sin(time * 0.001 + node.phase) + 1) * 0.2;
        spaceContext.beginPath();
        spaceContext.fillStyle = `rgba(137, 226, 255, ${pulse})`;
        spaceContext.shadowBlur = 9;
        spaceContext.shadowColor = '#55cfff';
        spaceContext.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        spaceContext.fill();
        spaceContext.shadowBlur = 0;
    });

    // Fine, stepped traces suggest circuit paths without competing with page content.
    spaceContext.save();
    spaceContext.strokeStyle = 'rgba(116, 95, 220, 0.12)';
    spaceContext.lineWidth = 1;
    [0.12, 0.88].forEach(side => {
        const startX = window.innerWidth * side;
        const direction = side < 0.5 ? 1 : -1;
        for (let row = 0; row < 5; row += 1) {
            const y = window.innerHeight * (0.18 + row * 0.16);
            const length = 28 + (row % 3) * 18;
            spaceContext.beginPath();
            spaceContext.moveTo(startX, y);
            spaceContext.lineTo(startX + direction * 13, y);
            spaceContext.lineTo(startX + direction * 13, y + 12);
            spaceContext.lineTo(startX + direction * length, y + 12);
            spaceContext.stroke();
        }
    });
    spaceContext.restore();

    // Soft glowing spiral galaxy
    spaceContext.save();
    spaceContext.translate(window.innerWidth * .50, window.innerHeight * .46);
    spaceContext.rotate(-.32);
    spaceContext.scale(1.8, .38);
    const galaxy = spaceContext.createRadialGradient(0, 0, 8, 0, 0, Math.min(window.innerWidth, 440));
    galaxy.addColorStop(0, 'rgba(193,225,255,.13)');
    galaxy.addColorStop(.18, 'rgba(145,126,255,.08)');
    galaxy.addColorStop(.52, 'rgba(112,62,180,.035)');
    galaxy.addColorStop(1, 'rgba(20,20,60,0)');
    spaceContext.fillStyle = galaxy;
    spaceContext.beginPath();
    spaceContext.arc(0, 0, Math.min(window.innerWidth, 440), 0, Math.PI * 2);
    spaceContext.fill();
    spaceContext.restore();

    stars.forEach(star => {
        const pulse = reducedMotion ? star.alpha :
            star.alpha + Math.sin(time * star.speed + star.phase) * 0.22;
        spaceContext.beginPath();
        spaceContext.fillStyle = `rgba(220, 236, 255, ${Math.max(0.12, pulse)})`;
        spaceContext.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        spaceContext.fill();
    });

    planets.forEach(planet => {
        const floatY = reducedMotion ? 0 : Math.sin(time * .00045 + planet.phase) * 10;
        const floatX = reducedMotion ? 0 : Math.cos(time * .00028 + planet.phase) * 5;
        const x = planet.x + floatX;
        const y = planet.y + floatY;

        if (planet.ring) {
            spaceContext.save();
            spaceContext.translate(x, y);
            spaceContext.rotate(-.28);
            spaceContext.strokeStyle = 'rgba(167,206,255,.52)';
            spaceContext.lineWidth = 4;
            spaceContext.beginPath();
            spaceContext.ellipse(0, 0, planet.radius * 1.7, planet.radius * .48, 0, 0, Math.PI * 2);
            spaceContext.stroke();
            spaceContext.restore();
        }

        const glow = spaceContext.createRadialGradient(
            x - planet.radius * .35, y - planet.radius * .35, planet.radius * .08,
            x, y, planet.radius * 1.15
        );
        glow.addColorStop(0, planet.colorA);
        glow.addColorStop(.58, planet.colorB);
        glow.addColorStop(1, 'rgba(10,12,35,.92)');
        spaceContext.shadowBlur = planet.radius;
        spaceContext.shadowColor = planet.colorA;
        spaceContext.fillStyle = glow;
        spaceContext.beginPath();
        spaceContext.arc(x, y, planet.radius, 0, Math.PI * 2);
        spaceContext.fill();
        spaceContext.shadowBlur = 0;
    });

    ships.forEach(ship => {
        const direction = ship.speed >= 0 ? 1 : -1;
        ship.x += ship.speed * (reducedMotion ? 0 : 1);
        if (direction > 0 && ship.x > window.innerWidth + 160) ship.x = -160;
        if (direction < 0 && ship.x < -160) ship.x = window.innerWidth + 160;
        const bob = reducedMotion ? 0 : Math.sin(time * .0012 + ship.phase) * 5;

        spaceContext.save();
        spaceContext.translate(ship.x, ship.y + bob);
        spaceContext.scale(direction * ship.scale, ship.scale);
        spaceContext.globalAlpha = .86;
        spaceContext.fillStyle = '#aeeeff';
        spaceContext.shadowBlur = 16;
        spaceContext.shadowColor = '#55cfff';
        spaceContext.beginPath();
        spaceContext.moveTo(25, 0);
        spaceContext.lineTo(-14, -9);
        spaceContext.lineTo(-8, 0);
        spaceContext.lineTo(-14, 9);
        spaceContext.closePath();
        spaceContext.fill();
        spaceContext.fillStyle = '#f4f7ff';
        spaceContext.beginPath();
        spaceContext.arc(7, 0, 4, 0, Math.PI * 2);
        spaceContext.fill();
        spaceContext.fillStyle = 'rgba(95,199,255,.75)';
        spaceContext.beginPath();
        spaceContext.moveTo(-12, -4);
        spaceContext.lineTo(-38 - Math.sin(time * .01) * 8, 0);
        spaceContext.lineTo(-12, 4);
        spaceContext.closePath();
        spaceContext.fill();
        spaceContext.restore();
        spaceContext.globalAlpha = 1;
    });

    shootingStars = shootingStars.filter(star => star.life > 0);
    shootingStars.forEach(star => {
        const gradient = spaceContext.createLinearGradient(
            star.x, star.y, star.x - star.vx * 9, star.y - star.vy * 9
        );
        gradient.addColorStop(0, `rgba(255,255,255,${star.life})`);
        gradient.addColorStop(1, 'rgba(100,220,255,0)');
        spaceContext.beginPath();
        spaceContext.strokeStyle = gradient;
        spaceContext.lineWidth = 1.2;
        spaceContext.moveTo(star.x, star.y);
        spaceContext.lineTo(star.x - star.vx * 9, star.y - star.vy * 9);
        spaceContext.stroke();
        star.x += star.vx;
        star.y += star.vy;
        star.life -= 0.018;
    });

    if (!reducedMotion) requestAnimationFrame(drawSpace);
}

resizeSpace();
window.addEventListener('resize', resizeSpace);
if (!reducedMotion) {
    window.setInterval(() => {
        if (shootingStars.length < 2) createShootingStar();
    }, 2800);
    requestAnimationFrame(drawSpace);
} else {
    drawSpace(0);
}


// =====================================================
// [05] SCROLL REVEAL ANIMATIONS
// =====================================================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('visible');

            // Stop observing after the animation appears
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});


// Apply animation to all elements with class "reveal"
document.querySelectorAll('.reveal').forEach(element => {
    observer.observe(element);
});


// =====================================================
// [06] ACTIVE NAVIGATION
// =====================================================

const sections = document.querySelectorAll('main section[id]');

const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        navItems.forEach(link => {
            link.classList.toggle(
                'active',
                link.getAttribute('href') === `#${entry.target.id}`
            );
        });
    });
}, {
    rootMargin: '-35% 0px -55%',
    threshold: 0
});

sections.forEach(section => sectionObserver.observe(section));


// =====================================================
// [07] SUBTLE CARD TILT
// =====================================================

if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('pointermove', event => {
            const rect = card.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            card.style.transform =
                `translateY(-5px) perspective(700px) rotateX(${y * -5}deg) rotateY(${x * 5}deg)`;
        });

        card.addEventListener('pointerleave', () => {
            card.style.transform = '';
        });
    });
}


// =====================================================
// [08] END OF JAVASCRIPT
// =====================================================
