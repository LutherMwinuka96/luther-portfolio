/* ==========================================================================
   Portfolio core — theme, navigation, scroll effects, projects, modals.
   ========================================================================== */
(function () {
    'use strict';

    const $ = (s, c = document) => c.querySelector(s);
    const $$ = (s, c = document) => [...c.querySelectorAll(s)];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const i18n = window.PORTFOLIO_I18N || { sw: {} };

    /* ---------- Theme (dark-first) ---------- */
    const root = document.documentElement;
    const themeToggle = $('#themeToggle');
    const storedTheme = localStorage.getItem('portfolio-theme');
    root.dataset.theme = storedTheme || 'dark';

    function syncThemeButton() {
        const dark = root.dataset.theme !== 'light';
        themeToggle.innerHTML = dark ? '&#9728;' : '&#9790;';
        themeToggle.title = dark ? 'Enable light mode' : 'Enable dark mode';
        themeToggle.setAttribute('aria-label', dark ? 'Enable light mode' : 'Enable dark mode');
    }
    themeToggle.addEventListener('click', () => {
        root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('portfolio-theme', root.dataset.theme);
        syncThemeButton();
    });
    syncThemeButton();

    /* ---------- Language (EN/SW) ---------- */
    const langToggle = $('#languageToggle');
    let currentLang = localStorage.getItem('portfolio-language') === 'sw' ? 'sw' : 'en';
    const originalText = new WeakMap();
    const originalAttrs = new WeakMap();

    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('portfolio-language', lang);
        root.lang = lang;
        const dict = i18n.sw || {};
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            const p = node.parentElement;
            if (!p || ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(p.tagName)) continue;
            if (!originalText.has(node)) originalText.set(node, node.nodeValue);
            const orig = originalText.get(node);
            const phrase = orig.trim();
            if (!phrase) { node.nodeValue = orig; continue; }
            const start = orig.indexOf(phrase);
            const lead = orig.slice(0, start);
            const trail = orig.slice(start + phrase.length);
            node.nodeValue = lead + (lang === 'sw' ? (dict[phrase] || phrase) : phrase) + trail;
        }
        $$('[aria-label], [title], [placeholder], img[alt]').forEach(el => {
            if (!originalAttrs.has(el)) {
                originalAttrs.set(el, Object.fromEntries(
                    ['aria-label', 'title', 'placeholder', 'alt']
                        .filter(a => el.hasAttribute(a)).map(a => [a, el.getAttribute(a)])));
            }
            Object.entries(originalAttrs.get(el)).forEach(([a, orig]) => {
                el.setAttribute(a, lang === 'sw' ? (dict[orig] || orig) : orig);
            });
        });
        langToggle.textContent = lang === 'en' ? 'SW' : 'EN';
        langToggle.title = lang === 'en' ? 'Badili lugha iwe Kiswahili' : 'Switch language to English';
        langToggle.setAttribute('aria-label', lang === 'en' ? 'Badili lugha iwe Kiswahili' : 'Switch language to English');
        document.title = lang === 'sw'
            ? 'Luther Mwinuka | Msanidi wa Mifumo Kamili na Mtaalamu wa TEHAMA'
            : 'Luther Mwinuka | Full Stack Developer & IT Specialist';
        const meta = $('meta[name="description"]');
        if (meta) meta.content = lang === 'sw'
            ? 'Portfolio ya Luther Mwinuka, msanidi wa mifumo kamili na mtaalamu wa TEHAMA kutoka Iringa, Tanzania.'
            : 'Portfolio of Luther Mwinuka, a Full Stack Developer and IT Specialist building reliable web applications and digital solutions.';
    }
    langToggle.addEventListener('click', () => applyLanguage(currentLang === 'en' ? 'sw' : 'en'));
    applyLanguage(currentLang);

    /* ---------- Mobile navigation ---------- */
    const menuBtn = $('#mobileMenu');
    const mobileNav = $('#mobileNav');
    const navOverlay = $('#navOverlay');
    function setMenu(open) {
        menuBtn.classList.toggle('open', open);
        mobileNav.classList.toggle('open', open);
        navOverlay.classList.toggle('open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
    }
    menuBtn.addEventListener('click', () => setMenu(!mobileNav.classList.contains('open')));
    navOverlay.addEventListener('click', () => setMenu(false));
    const navClose = $('#mobileNavClose');
    if (navClose) navClose.addEventListener('click', () => setMenu(false));
    $$('.mobile-nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            if (mobileNav.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
            $$('.modal[open]').forEach(m => m.close());
            const cw = $('#chatWindow');
            if (cw && cw.classList.contains('open')) closeChat();
        }
    });

    /* ---------- Header state & scroll progress ---------- */
    const header = $('#siteHeader');
    const progressBar = $('#scrollProgress');
    function onScroll() {
        const y = window.scrollY;
        header?.classList.toggle('scrolled', y > 24);
        const max = document.documentElement.scrollHeight - innerHeight;
        progressBar?.style.setProperty('--scroll-progress', `${max > 0 ? (y / max) * 100 : 0}%`);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- Active nav highlighting ---------- */
    const navLinks = $$('.main-nav a, .mobile-nav a');
    const sections = $$('main section[id]');
    if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (!en.isIntersecting) return;
                navLinks.forEach(l => {
                    const on = l.getAttribute('href') === `#${en.target.id}`;
                    l.classList.toggle('active', on);
                    if (on) l.setAttribute('aria-current', 'location');
                    else l.removeAttribute('aria-current');
                });
            });
        }, { rootMargin: '-35% 0px -55% 0px' });
        sections.forEach(s => obs.observe(s));
    }

    /* ---------- Reveal on scroll ---------- */
    const revealEls = $$('.reveal');
    if ('IntersectionObserver' in window && !reducedMotion) {
        revealEls.forEach(el => el.classList.add('anim'));
        const ro = new IntersectionObserver((entries, o) => {
            entries.forEach(en => {
                if (en.isIntersecting) { en.target.classList.add('is-visible'); o.unobserve(en.target); }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealEls.forEach(el => ro.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('is-visible'));
    }
    // Failsafe: never leave content permanently hidden
    setTimeout(() => {
        const pending = revealEls.filter(el => !el.classList.contains('is-visible'));
        if (!pending.length) return;
        const revealVisible = () => pending.forEach(el => {
            if (el.classList.contains('is-visible')) return;
            const r = el.getBoundingClientRect();
            if (r.top < window.innerHeight - 40 && r.bottom > 0) el.classList.add('is-visible');
        });
        revealVisible();
        window.addEventListener('scroll', revealVisible, { passive: true });
        window.addEventListener('resize', revealVisible, { passive: true });
    }, 1500);

    /* ---------- Section entrance animation ---------- */
    const animSections = $$('main section[id]:not(.hero)');
    if ('IntersectionObserver' in window && !reducedMotion) {
        animSections.forEach(s => s.classList.add('anim-in'));
        const so = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (en.isIntersecting) { en.target.classList.add('in-view'); so.unobserve(en.target); }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
        animSections.forEach(s => so.observe(s));
    } else {
        animSections.forEach(s => s.classList.add('in-view'));
    }
    // Failsafe for section entrance
    setTimeout(() => {
        const pending = animSections.filter(s => !s.classList.contains('in-view'));
        if (!pending.length) return;
        const showVisible = () => pending.forEach(s => {
            if (s.classList.contains('in-view')) return;
            const r = s.getBoundingClientRect();
            if (r.top < window.innerHeight && r.bottom > 0) s.classList.add('in-view');
        });
        showVisible();
        window.addEventListener('scroll', showVisible, { passive: true });
        window.addEventListener('resize', showVisible, { passive: true });
    }, 1500);

    /* ---------- Hero stats count-up ---------- */
    const statNums = $$('.hero-stat strong');
    if (statNums.length && 'IntersectionObserver' in window && !reducedMotion) {
        const statObs = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (!en.isIntersecting) return;
                statObs.unobserve(en.target);
                const el = en.target;
                const raw = el.textContent.trim();
                const match = raw.match(/(\d+)/);
                if (!match) return;
                const target = parseInt(match[1], 10);
                const suffix = raw.replace(match[0], '');
                const dur = 1400;
                const start = performance.now();
                (function step(now) {
                    const p = Math.min((now - start) / dur, 1);
                    const eased = 1 - Math.pow(1 - p, 3);
                    el.textContent = Math.round(target * eased) + suffix;
                    if (p < 1) requestAnimationFrame(step);
                })(start);
            });
        }, { threshold: 0.6 });
        statNums.forEach(el => statObs.observe(el));
    }

    /* ---------- Hero typing effect ---------- */
    const typingEl = $('#typing');
    const roles = {
        en: ['Full Stack Developer', 'IT Specialist', 'Software & Systems Developer', 'Web Developer', 'REST API Developer', 'Problem Solver'],
        sw: ['Msanidi wa Mifumo Kamili', 'Mtaalamu wa TEHAMA', 'Mhandisi wa Programu na Mifumo', 'Mtaalamu wa Wavuti', 'Mhandisi wa REST API', 'Mtatua Matatizo']
    };
    let roleIdx = 0, charIdx = 0, deleting = false, typingStarted = false;
    function typeLoop() {
        try {
            if (!typingEl) return;
            const list = roles[currentLang] || roles.en;
            const word = list[roleIdx % list.length];
            typingEl.textContent = word.slice(0, charIdx);
            if (!deleting && charIdx === word.length) { deleting = true; setTimeout(typeLoop, 1600); return; }
            if (deleting && charIdx === 0) {
                deleting = false; roleIdx = (roleIdx + 1) % list.length;
                setTimeout(typeLoop, 450); return;
            }
            charIdx += deleting ? -1 : 1;
            setTimeout(typeLoop, deleting ? 45 : 90);
        } catch (err) {
            setTimeout(typeLoop, 600); // recover and keep trying
        }
    }
    function startTyping() {
        if (typingStarted || !typingEl) return;
        typingStarted = true;
        typeLoop();
    }
    startTyping();
    window.addEventListener('load', () => { if (!typingStarted) startTyping(); });
    // Restart typing when language changes
    const origApply = applyLanguage;
    langToggle.addEventListener('click', () => setTimeout(() => {
        roleIdx = 0; charIdx = 0; deleting = false;
        typingStarted = true;
        typeLoop();
    }, 30));

    /* ---------- Smooth anchor scrolling ---------- */
    $$('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const id = a.getAttribute('href');
            if (id === '#') return;
            const t = $(id);
            if (!t) return;
            e.preventDefault();
            t.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
            if (mobileNav.classList.contains('open')) setMenu(false);
        });
    });

    /* ---------- Copyright year ---------- */
    const yr = $('#copyrightYear');
    if (yr) yr.textContent = new Date().getFullYear();

    window.PortfolioApp = { currentLang: () => currentLang, reducedMotion };
})();
