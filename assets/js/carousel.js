// Rotates the recommendation letters on the home page.

const DELAY = 5000; // time between slides, in milliseconds
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function carousel() {
    const root = document.querySelector('.ghos3-carousel');
    if (!root) { return; }

    const slides = root.querySelectorAll('.ghos3-carousel-slide');
    if (slides.length < 2) { return; }

    const dotsBox = root.querySelector('.ghos3-carousel-dots');

    dotsBox.innerHTML = Array.from(slides, (_, i) =>
        `<button type="button" class="ghos3-carousel-dot" aria-label="Show letter ${i + 1}"></button>`
    ).join('');

    const dots = dotsBox.children;
    const track = root.querySelector('.ghos3-carousel-slides');

    let current = 0;

    function updateDots() {
        Array.from(dots).forEach((dot, i) => {
            dot.classList.toggle('is-active', i === current);
            dot.setAttribute('aria-current', i === current);
        });
    }

    function show(index) {
        current = index;

        track.style.scrollSnapType = 'none';
        track.scrollLeft = index * track.clientWidth;
        track.style.scrollSnapType = '';

        updateDots();
    }

    track.addEventListener('scroll', () => {
        const index = Math.round(track.scrollLeft / track.clientWidth);
        if (index !== current) {
            current = index;
            updateDots();
        }
    });

    show(0);

    Array.from(dots).forEach((dot, i) => {
        dot.addEventListener('click', () => show(i));
    });

    let timer = null;

    function start() {
        if (timer || reduceMotion) { return; }
        timer = setInterval(() => show((current + 1) % slides.length), DELAY);
    }

    function stop() {
        clearInterval(timer);
        timer = null;
    }

    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', start);
    root.addEventListener('focusin', stop);
    root.addEventListener('focusout', start);
    root.addEventListener('touchstart', stop, { passive: true });
    root.addEventListener('touchend', start);
    root.addEventListener('touchcancel', start);

    start();
}