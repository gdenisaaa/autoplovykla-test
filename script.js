document.addEventListener("DOMContentLoaded", () => {
    const DURATION = 700;
    const HEADER_OFFSET = 0; // change if you need (ex: fixed header height)

    function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function getOffsetTop(target) {
        const rect = target.getBoundingClientRect();
        return rect.top + window.pageYOffset - HEADER_OFFSET;
    }

    function smoothScrollTo(targetY, duration) {
        const startY = window.pageYOffset;
        const diff = targetY - startY;
        const startTime = performance.now();

        function step(now) {
            const elapsed = now - startTime;
            const t = Math.min(elapsed / duration, 1);
            const eased = easeInOutCubic(t);

            window.scrollTo(0, startY + diff * eased);

            if (t < 1) requestAnimationFrame(step);
        }

        requestAnimationFrame(step);
    }

    document.addEventListener("click", (e) => {
        const link = e.target.closest(
            'a.js-scroll-to-form, a[href="#promo-form"]',
        );
        if (!link) return;

        const target = document.getElementById("promo-form");
        if (!target) return;

        e.preventDefault();

        const y = getOffsetTop(target);
        smoothScrollTo(y, DURATION);
    });
});
