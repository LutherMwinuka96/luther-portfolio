/* ==========================================================================
   Projects, Blog & Certificates widgets.
   ========================================================================== */
(function () {
    'use strict';
    const $ = (s, c = document) => c.querySelector(s);
    const $$ = (s, c = document) => [...c.querySelectorAll(s)];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Project details (modal content) ---------- */
    const PROJECT_DETAILS = {
        'rdomms': {
            problem: 'Rural development organizations need structured systems to track beneficiaries, projects, progress, and reports.',
            features: ['Beneficiary records management', 'Project progress tracking', 'Reporting workflows', 'Centralized monitoring dashboard'],
            contribution: 'Designed and developed the monitoring and management system used by the organization.',
            status: 'In development'
        },
        'kiut-review-detector': {
            problem: 'Academic review platforms need automated tools to flag suspicious or fake feedback.',
            features: ['Review text classification', 'Genuine vs fake detection', 'Python ML service integration', 'PHP web interface'],
            contribution: 'Built the full-stack system combining a PHP frontend with a Python/Flask machine-learning service.',
            status: 'In development'
        },
        'eventrix-campus': {
            problem: 'Campus communities need a single place to publish, register for, and track events.',
            features: ['Event publishing and discovery', 'Registration management', 'Participation tracking', 'Unified dashboard'],
            contribution: 'Developed the campus event platform end to end.',
            status: 'In development'
        },
        'user-management-dashboard': {
            problem: 'Administrators need an efficient interface to manage user records at scale.',
            features: ['User search and pagination', 'CSV export', 'Input validation', 'Full user CRUD'],
            contribution: 'Built the React frontend and Node.js/Express REST API backed by MySQL.',
            status: 'Completed'
        },
        'modern-ecommerce': {
            problem: 'Online shoppers expect fast product discovery through search, filters, and sorting.',
            features: ['Product search', 'Category filters', 'Sorting options', 'Cart counter and wishlist'],
            contribution: 'Developed the responsive storefront interface.',
            status: 'Completed'
        },
        'react-task-manager': {
            problem: 'Individuals and teams need a simple way to organize tasks with status and priority.',
            features: ['Create, edit, complete, restore, delete tasks', 'Status and priority controls', 'Search', 'LocalStorage persistence'],
            contribution: 'Built the React application with Vite.',
            status: 'Completed'
        },
        'user-management-api': {
            problem: 'Applications need a reliable JSON API for managing user records.',
            features: ['Create, list, retrieve, update, delete operations', 'MySQL persistence', 'Input validation', 'Consistent JSON responses'],
            contribution: 'Developed the Node.js/Express REST API with MySQL.',
            status: 'Completed'
        },
        'user-management-api-2': {
            problem: 'A second iteration of the user API with improved configuration and database handling.',
            features: ['MySQL connection pool', 'Parameterized queries', 'Environment-based configuration', 'JSON endpoints'],
            contribution: 'Iterated on the API with dotenv configuration and pooled database connections.',
            status: 'Completed'
        },
        'flashcard-quiz': {
            problem: 'Students need interactive tools to review and memorize study material.',
            features: ['Question-and-answer flashcards', 'Navigation controls', 'Simple customization'],
            contribution: 'Built as a CodeAlpha internship project.',
            status: 'Completed'
        },
        'random-quote-generator': {
            problem: 'A lightweight interactive project for generating and displaying quotes.',
            features: ['Quote generation', 'Simple interactive interface'],
            contribution: 'Built as a CodeAlpha internship project.',
            status: 'Completed'
        },
        'portfolio-template': {
            problem: 'A reusable responsive portfolio template for showcasing professional work.',
            features: ['Introduction, skills, services sections', 'Project cards', 'Contact form'],
            contribution: 'Built with HTML, Bootstrap, CSS, and JavaScript.',
            status: 'Completed'
        },
        'language-translation-tool': {
            problem: 'Users need a simple interface to translate text between languages.',
            features: ['Text input and language selection', 'Translation API integration'],
            contribution: 'Built as a CodeAlpha internship project.',
            status: 'Completed'
        },
        'faq-chatbot': {
            problem: 'Customer support teams need automated answers to frequently asked questions.',
            features: ['Text cleaning and tokenization', 'Synonym mapping and stemming', 'TF-IDF vectors with cosine similarity ranking'],
            contribution: 'Built the NLP pipeline with Python, NLTK, and scikit-learn.',
            status: 'Completed'
        },
        'personal-portfolio': {
            problem: 'A professional online presence to showcase projects, skills, experience, and certificates.',
            features: ['Project showcases', 'Skills and experience sections', 'Certificates gallery', 'Blog', 'Theme and language controls', 'PHP-backed contact form'],
            contribution: 'Designed and developed this portfolio site.',
            status: 'Live'
        }
    };

    /* ---------- Project filtering & search ---------- */
    const filterBtns = $$('.filter-btn');
    const projectCards = $$('.project-card');
    const searchInput = $('#projectSearch');
    const resultsCount = $('#projectResults');
    let activeFilter = 'all';

    function filterProjects() {
        const query = (searchInput?.value || '').toLowerCase().trim();
        let visible = 0;
        projectCards.forEach(card => {
            const cat = card.dataset.category || 'all';
            const text = `${card.dataset.title || ''} ${card.dataset.description || ''} ${card.dataset.tech || ''}`.toLowerCase();
            const matchCat = activeFilter === 'all' || cat === activeFilter;
            const matchQuery = !query || text.includes(query);
            const show = matchCat && matchQuery;
            card.style.display = show ? '' : 'none';
            if (show) visible++;
        });
        if (resultsCount) resultsCount.textContent = `${visible} project${visible !== 1 ? 's' : ''} shown`;
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');
            activeFilter = btn.dataset.filter;
            filterProjects();
        });
    });
    searchInput?.addEventListener('input', filterProjects);
    document.addEventListener('keydown', e => {
        if (e.key === '/' && document.activeElement !== searchInput && !/input|textarea/i.test(document.activeElement.tagName)) {
            e.preventDefault();
            searchInput?.focus();
        }
    });
    filterProjects();

    /* ---------- Project modal ---------- */
    const projectModal = $('#projectModal');
    const projectModalBody = $('#projectModalBody');

    function openProjectModal(card) {
        const slug = card.dataset.project;
        const details = PROJECT_DETAILS[slug] || {};
        const title = card.dataset.title || '';
        const desc = card.dataset.description || '';
        const tech = (card.dataset.tech || '').split(',').filter(Boolean);
        const github = card.dataset.github || '';
        const demo = card.dataset.demo || '';
        const img = card.dataset.image || '';
        const status = details.status || card.dataset.status || '';

        projectModalBody.innerHTML = `
            ${img ? `<div class="project-modal-media"><img src="${img}" alt="${title}"></div>` : ''}
            <div class="project-detail-grid">
                <div class="project-detail-block">
                    <h4>Overview</h4>
                    <p>${desc}</p>
                </div>
                ${details.problem ? `<div class="project-detail-block"><h4>The Problem</h4><p>${details.problem}</p></div>` : ''}
                ${details.features ? `<div class="project-detail-block"><h4>Key Features</h4><ul>${details.features.map(f => `<li>${f}</li>`).join('')}</ul></div>` : ''}
                ${details.contribution ? `<div class="project-detail-block"><h4>My Contribution</h4><p>${details.contribution}</p></div>` : ''}
                <div class="project-detail-block">
                    <h4>Technologies</h4>
                    <div class="project-tech">${tech.map(t => `<span class="chip">${t}</span>`).join('')}</div>
                </div>
                ${status ? `<div class="project-detail-block"><h4>Status</h4><p>${status}</p></div>` : ''}
                <div class="project-actions">
                    ${github ? `<a href="${github}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm"><i class="fab fa-github"></i> Source Code</a>` : ''}
                    ${demo ? `<a href="${demo}" target="_blank" rel="noopener" class="btn btn-primary btn-sm"><i class="fas fa-external-link-alt"></i> Live Demo</a>` : ''}
                </div>
            </div>`;
        projectModal.showModal();
    }

    $$('.project-card').forEach(card => {
        card.querySelector('.btn-details')?.addEventListener('click', () => openProjectModal(card));
        card.querySelector('.project-media')?.addEventListener('click', e => {
            if (!e.target.closest('a,button')) openProjectModal(card);
        });
    });
    $('#projectModalClose')?.addEventListener('click', () => projectModal.close());
    projectModal?.addEventListener('click', e => { if (e.target === projectModal) projectModal.close(); });

    /* ---------- Blog articles ---------- */
    const ARTICLES = {
        'monitoring-systems': {
            title: 'Building Better Monitoring Systems for Development Projects',
            date: 'August 28, 2026', readTime: '8 min read', tag: 'Web Development',
            content: `
                <p>Development organizations manage dozens of projects, beneficiaries, and reports. Without a structured system, critical information gets lost in spreadsheets and paper files. This is the problem I set out to solve with RDOMMS.</p>
                <h4>Why Monitoring Matters</h4>
                <p>Structured data, progress tracking, and clear reporting help organizations make better project decisions. When field officers can log updates in real time, managers get accurate pictures of what's working and what needs attention.</p>
                <h4>Designing RDOMMS</h4>
                <ul>
                    <li><strong>Beneficiary records:</strong> Centralized profiles for every person the organization serves.</li>
                    <li><strong>Project tracking:</strong> Status, milestones, and progress updates per project.</li>
                    <li><strong>Reporting workflows:</strong> Generate summaries for donors and stakeholders.</li>
                </ul>
                <h4>Lessons Learned</h4>
                <p>Building for real users taught me that simplicity beats feature lists. The best monitoring system is the one people actually use every day.</p>`
        },
        'ai-fake-reviews': {
            title: 'Using AI to Detect Fake Reviews',
            date: 'August 20, 2026', readTime: '7 min read', tag: 'AI & Machine Learning',
            content: `
                <p>Fake reviews distort trust in online platforms. Natural language processing offers a practical way to flag suspicious feedback automatically — a concept I explored in the KIUT Review Detector project.</p>
                <h4>The NLP Approach</h4>
                <p>Text classification models can learn patterns that distinguish genuine reviews from manipulated ones. The pipeline involves cleaning text, tokenizing, mapping synonyms, and applying stemming before feeding features into a classifier.</p>
                <h4>Architecture</h4>
                <ul>
                    <li><strong>Frontend:</strong> PHP web interface for submitting and viewing reviews.</li>
                    <li><strong>ML service:</strong> Python/Flask service using scikit-learn for classification.</li>
                    <li><strong>Integration:</strong> API calls between the web app and the ML service.</li>
                </ul>
                <h4>Challenges</h4>
                <p>Fake review detection is never perfect — language evolves and adversaries adapt. The goal is to assist human moderators, not replace them.</p>`
        },
        'campus-events': {
            title: 'Making Campus Events Easier to Discover',
            date: 'August 12, 2026', readTime: '5 min read', tag: 'Web Development',
            content: `
                <p>Campus communities generate constant event activity — clubs, seminars, sports, and workshops. Eventrix Campus brings publishing, registration, and tracking into one unified dashboard.</p>
                <h4>The Problem</h4>
                <p>Events were scattered across notice boards, WhatsApp groups, and word of mouth. Students missed activities that matched their interests, and organizers had no way to measure participation.</p>
                <h4>The Solution</h4>
                <ul>
                    <li><strong>Event publishing:</strong> Organizers create listings with details and schedules.</li>
                    <li><strong>Registration:</strong> Students register with a few clicks.</li>
                    <li><strong>Tracking:</strong> Organizers monitor attendance and engagement.</li>
                </ul>
                <h4>Impact</h4>
                <p>A focused platform improves communication, registration, and participation across the campus community — proving that good software can strengthen real-world communities.</p>`
        }
    };

    const blogModal = $('#blogModal');
    const blogModalBody = $('#blogModalBody');

    $$('.blog-card').forEach(card => {
        card.querySelector('.blog-read')?.addEventListener('click', e => {
            e.preventDefault();
            const slug = card.dataset.article;
            const article = ARTICLES[slug];
            if (!article) return;
            blogModalBody.innerHTML = `
                <div class="article-progress" id="articleProgress"></div>
                <h3>${article.title}</h3>
                <div class="blog-meta" style="margin: 12px 0 24px;">
                    <span><i class="far fa-calendar"></i> ${article.date}</span>
                    <span><i class="far fa-clock"></i> ${article.readTime}</span>
                    <span class="tag">${article.tag}</span>
                </div>
                <div class="article-body">${article.content}</div>
                <div class="article-share">
                    <a href="https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}" target="_blank" rel="noopener" aria-label="Share on Twitter"><i class="fab fa-twitter"></i></a>
                    <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(location.href)}" target="_blank" rel="noopener" aria-label="Share on LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                    <a href="https://wa.me/?text=${encodeURIComponent(article.title + ' ' + location.href)}" target="_blank" rel="noopener" aria-label="Share on WhatsApp"><i class="fab fa-whatsapp"></i></a>
                </div>`;
            blogModal.showModal();
            // Reading progress
            const progress = $('#articleProgress');
            const body = blogModal.querySelector('.modal-inner');
            body.addEventListener('scroll', () => {
                const pct = (body.scrollTop / (body.scrollHeight - body.clientHeight)) * 100;
                progress.style.setProperty('--article-progress', `${pct}%`);
            }, { passive: true });
        });
    });
    $('#blogModalClose')?.addEventListener('click', () => blogModal.close());
    blogModal?.addEventListener('click', e => { if (e.target === blogModal) blogModal.close(); });

    /* ---------- Certificates ---------- */
    const certCards = $$('.cert-card');

    certCards.forEach(card => {
        card.addEventListener('click', () => {
            const src = card.dataset.src || '';
            if (src) window.open(src, '_blank', 'noopener');
        });
    });

    /* ---------- Certificate filters ---------- */
    const certFilterBtns = $$('.cert-filter');
    certFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            certFilterBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');
            const filter = btn.dataset.filter;
            certCards.forEach(card => {
                const type = card.dataset.type || '';
                card.style.display = (filter === 'all' || type === filter) ? '' : 'none';
            });
        });
    });
})();
