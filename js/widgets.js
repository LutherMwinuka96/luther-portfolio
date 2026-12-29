/* ==========================================================================
   Contact form & GitHub widget.
   ========================================================================== */
(function () {
    'use strict';
    const $ = (s, c = document) => c.querySelector(s);
    const $$ = (s, c = document) => [...c.querySelectorAll(s)];

    /* ---------- Contact form ---------- */
    const form = $('#contactForm');
    if (form) {
        const statusEl = $('#formStatus');
        const submitBtn = $('#submitBtn');
        const successEl = $('#formSuccess');
        const sendAnotherBtn = $('#sendAnotherBtn');

        function showSuccess() {
            form.hidden = true;
            successEl.hidden = false;
        }
        function resetForm() {
            form.hidden = false;
            successEl.hidden = true;
            statusEl.className = 'form-status';
            submitBtn.focus();
        }
        sendAnotherBtn?.addEventListener('click', resetForm);
        const fields = {
            name: $('#name'), email: $('#email'), subject: $('#subject'), message: $('#message')
        };

        function showStatus(type, msg) {
            statusEl.className = `form-status show ${type}`;
            statusEl.textContent = msg;
        }
        function setInvalid(el, bad) {
            el.classList.toggle('invalid', bad);
            const err = el.closest('.form-group')?.querySelector('.field-error');
            if (err) err.textContent = bad ? (el.dataset.error || '') : '';
        }

        Object.values(fields).forEach(f => f?.addEventListener('input', () => setInvalid(f, false)));

        form.addEventListener('submit', async e => {
            e.preventDefault();
            let valid = true;
            const name = fields.name.value.trim();
            const email = fields.email.value.trim();
            const subject = fields.subject.value.trim();
            const message = fields.message.value.trim();
            const honeypot = $('#website')?.value || '';

            if (name.length < 2) { fields.name.dataset.error = 'Please enter your name (at least 2 characters).'; setInvalid(fields.name, true); valid = false; }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { fields.email.dataset.error = 'Please enter a valid email address.'; setInvalid(fields.email, true); valid = false; }
            if (!subject) { fields.subject.dataset.error = 'Subject is required.'; setInvalid(fields.subject, true); valid = false; }
            if (message.length < 10) { fields.message.dataset.error = 'Message must be at least 10 characters.'; setInvalid(fields.message, true); valid = false; }
            if (!valid) { showStatus('error', 'Please fix the highlighted fields and try again.'); return; }
            if (honeypot) return; // spam honeypot — silently discard

            submitBtn.disabled = true;
            submitBtn.classList.add('btn-loading');
            submitBtn.textContent = 'Sending...';
            statusEl.className = 'form-status';

            const sendViaFormSubmit = async () => {
                const body = new URLSearchParams({
                    name,
                    email,
                    subject: 'Portfolio message: ' + subject,
                    message,
                    _captcha: 'false',
                    _template: 'table'
                });
                const res = await fetch('https://formsubmit.co/ajax/mwinukajunior96@gmail.com', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Accept': 'application/json' },
                    body
                });
                return res.ok;
            };

            try {
                let delivered = false;
                try {
                    const res = await fetch('api/contact.php', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ name, email, subject, message, website: honeypot })
                    });
                    const data = await res.json().catch(() => ({}));
                    if (res.ok && data.success !== false) {
                        form.reset();
                        showSuccess();
                        return;
                    }
                    if (res.status === 429) {
                        showStatus('error', 'Please wait a few minutes before sending another message.');
                        return;
                    }
                } catch (err) {
                    // PHP endpoint unavailable (e.g. static hosting) — try FormSubmit directly.
                }
                delivered = await sendViaFormSubmit();
                if (delivered) {
                    form.reset();
                    showSuccess();
                } else {
                    showStatus('error', 'Unable to send your message right now. Please try again later or email mwinukajunior96@gmail.com directly.');
                }
            } catch (err) {
                showStatus('error', 'Unable to send your message right now. Please try again later or email mwinukajunior96@gmail.com directly.');
            } finally {
                submitBtn.disabled = false;
                submitBtn.classList.remove('btn-loading');
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
            }
        });
    }

    /* ---------- Copy email ---------- */
    const copyBtn = $('#copyEmail');
    if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
            const email = 'mwinukajunior96@gmail.com';
            try {
                await navigator.clipboard.writeText(email);
            } catch (err) {
                const ta = document.createElement('textarea');
                ta.value = email;
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                ta.remove();
            }
            const label = copyBtn.querySelector('.copy-label');
            copyBtn.classList.add('copied');
            if (label) label.textContent = 'Copied!';
            setTimeout(() => {
                copyBtn.classList.remove('copied');
                if (label) label.textContent = 'Copy';
            }, 2000);
        });
    }

    /* ---------- GitHub widget ---------- */
    const githubGrid = $('#githubGrid');
    const githubStatus = $('#githubStatus');
    const githubStats = $('#githubStats');
    if (githubGrid) {
        const LANG_COLORS = {
            JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5', PHP: '#4F5D95',
            HTML: '#e34c26', CSS: '#563d7c', Java: '#b07219', C: '#555555', 'C++': '#f34b7d',
            CSharp: '#178600', Go: '#00ADD8', Rust: '#dea584', Ruby: '#701516', Swift: '#F05138',
            Kotlin: '#A97BFF', Dart: '#00B4AB', Shell: '#89e051', Vue: '#41b883', React: '#61dafb'
        };
        fetch('https://api.github.com/users/LutherMwinuka96/repos?per_page=6&sort=updated&type=public')
            .then(r => { if (!r.ok) throw new Error('GitHub API error'); return r.json(); })
            .then(repos => {
                if (!repos.length) throw new Error('No repos');
                githubStatus?.remove();
                repos.forEach(repo => {
                    const card = document.createElement('article');
                    card.className = 'repo-card';
                    const lang = repo.language || 'Other';
                    const color = LANG_COLORS[lang] || '#8b949e';
                    card.innerHTML = `
                        <h4><a href="${repo.html_url}" target="_blank" rel="noopener">${repo.name}</a></h4>
                        <p>${repo.description || 'No description provided.'}</p>
                        <div class="repo-meta">
                            <span><span class="lang-dot" style="background:${color}"></span>${lang}</span>
                            <span><i class="far fa-star"></i> ${repo.stargazers_count}</span>
                            <span><i class="fas fa-code-branch"></i> ${repo.forks_count}</span>
                        </div>`;
                    githubGrid.appendChild(card);
                });
            })
            .catch(() => {
                if (githubStatus) {
                    githubStatus.innerHTML = '<i class="fab fa-github"></i>GitHub repositories are unavailable right now. Visit my GitHub profile directly.';
                }
            });

        if (githubStats) {
            Promise.all([
                fetch('https://api.github.com/users/LutherMwinuka96').then(r => r.ok ? r.json() : null).catch(() => null),
                fetch('https://api.github.com/users/LutherMwinuka96/repos?per_page=100&type=public').then(r => r.ok ? r.json() : []).catch(() => [])
            ]).then(([user, allRepos]) => {
                if (!user) return;
                const stars = Array.isArray(allRepos) ? allRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0) : 0;
                githubStats.innerHTML = `
                    <span class="github-stat"><i class="fas fa-code-branch"></i>${user.public_repos} public repos</span>
                    <span class="github-stat"><i class="fas fa-star"></i>${stars} stars</span>
                    <span class="github-stat"><i class="fas fa-users"></i>${user.followers} followers</span>`;
            });
        }
    }
})();
