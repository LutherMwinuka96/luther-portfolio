/* ==========================================================================
   Hero background — abstract tech particle network (canvas).
   Lightweight, GPU-friendly, respects reduced motion & visibility.
   ========================================================================== */
(function () {
    'use strict';

    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0, h = 0, dpr = 1;
    let particles = [];
    let rafId = null;
    const mouse = { x: -9999, y: -9999 };

    const COLORS = [
        { r: 96, g: 165, b: 250, a: 0.55 },   // blue-400
        { r: 129, g: 140, b: 248, a: 0.5 },   // indigo-400
        { r: 167, g: 139, b: 250, a: 0.45 },  // violet-400
        { r: 34, g: 211, b: 238, a: 0.4 }     // cyan-400
    ];

    function resize() {
        const rect = canvas.parentElement.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = rect.width;
        h = rect.height;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        canvas.style.width = w + 'px';
        canvas.style.height = h + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        seed();
        if (reducedMotion) draw();
    }

    function seed() {
        const count = Math.min(90, Math.floor((w * h) / 16000));
        particles = [];
        for (let i = 0; i < count; i++) {
            // Bias particles toward the right side for a clean left text area
            const x = Math.random() < 0.62
                ? w * 0.45 + Math.random() * w * 0.55
                : Math.random() * w;
            particles.push({
                x,
                y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.22,
                vy: (Math.random() - 0.5) * 0.22,
                r: 1 + Math.random() * 1.8,
                c: COLORS[(Math.random() * COLORS.length) | 0],
                pulse: Math.random() * Math.PI * 2
            });
        }
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);
        const linkDist = 130;
        const mouseDist = 170;

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.pulse += 0.015;

            // Connections between particles
            for (let j = i + 1; j < particles.length; j++) {
                const q = particles[j];
                const dx = p.x - q.x, dy = p.y - q.y;
                const d2 = dx * dx + dy * dy;
                if (d2 < linkDist * linkDist) {
                    const alpha = (1 - Math.sqrt(d2) / linkDist) * 0.16;
                    ctx.strokeStyle = `rgba(120, 150, 255, ${alpha})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(q.x, q.y);
                    ctx.stroke();
                }
            }

            // Subtle mouse interaction
            const mdx = p.x - mouse.x, mdy = p.y - mouse.y;
            const md2 = mdx * mdx + mdy * mdy;
            if (md2 < mouseDist * mouseDist) {
                const alpha = (1 - Math.sqrt(md2) / mouseDist) * 0.22;
                ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.stroke();
            }

            // Particle dot with gentle glow pulse
            const glow = 0.55 + Math.sin(p.pulse) * 0.25;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * 2.6, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.c.r}, ${p.c.g}, ${p.c.b}, ${p.c.a * glow * 0.18})`;
            ctx.fill();
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.c.r}, ${p.c.g}, ${p.c.b}, ${p.c.a * glow})`;
            ctx.fill();
        }
    }

    function tick() {
        for (const p of particles) {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < -20) p.x = w + 20;
            if (p.x > w + 20) p.x = -20;
            if (p.y < -20) p.y = h + 20;
            if (p.y > h + 20) p.y = -20;
        }
        draw();
        rafId = requestAnimationFrame(tick);
    }

    function start() {
        if (rafId || reducedMotion) return;
        rafId = requestAnimationFrame(tick);
    }
    function stop() {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    }

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) stop(); else start();
    });
    canvas.parentElement.addEventListener('mousemove', e => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });
    canvas.parentElement.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });

    resize();
    start();
})();
