document.addEventListener('DOMContentLoaded', () => {
    const chartInstances = {};
    let typedInstance = null;

    const defaultContent = {
        hero: {
            name: 'Harshit Pushkarna',
            tagline: 'Full-stack developer.',
            study: 'CSE (AIML) Student',
            typedStrings: [
                'Full-stack developer',
                'Creative UI + motion',
                'Fast, clean web experiences'
            ],
            highlights: ['Web Apps', 'Creative Coding', 'UI/UX']
        },
        about: {
            paragraphs: [
                'I’m Harshit Pushkarna, a CSE (AIML) student passionate about both technology and creativity. I specialize in web development (HTML, CSS, JavaScript) and have strong skills in C, C++, Java, Python, and SQL.',
                'Alongside coding, I’m skilled in poster, photo, video, flex, and banner editing, as well as art and craft ideas that add a unique creative edge to my work. I also have hands-on experience in building School Management Systems and interactive digital solutions.',
                '✨ My goal is to combine technical expertise, design, and creativity to deliver impactful and innovative projects.'
            ],
            highlights: [
                { title: 'Problem Solver', description: 'Turning ideas into polished, working products.' },
                { title: 'Design + Code', description: 'UI-focused builds with attention to detail.' },
                { title: 'Team Ready', description: 'Open to internships and collaborations.' }
            ]
        },
        techStack: ['HTML', 'CSS', 'JavaScript', 'Java', 'React', 'Node.js', 'SQL', 'Python', 'Git', 'Docker'],
        focusTags: ['Frontend', 'Full Stack', 'AI Tools'],
        services: [
            {
                title: 'Web Development',
                description: 'Responsive websites, landing pages, and web apps with clean code and smooth UX.',
                tags: ['HTML', 'CSS', 'JavaScript']
            },
            {
                title: 'UI + Creative Design',
                description: 'Modern, bold UI visuals with glassmorphism, gradients, and brand storytelling.',
                tags: ['Figma', 'Branding', 'Motion']
            },
            {
                title: 'Automation & Tools',
                description: 'Smart utilities, dashboards, and AI-assisted workflows that save time.',
                tags: ['Python', 'APIs', 'SQL']
            }
        ],
        projects: [
            {
                title: 'AI Text Summarizer',
                description: 'An AI-powered tool to summarize long text into clear, concise points.',
                tags: ['AI', 'JavaScript', 'UX'],
                liveUrl: 'https://text-summari.netlify.app/',
                codeUrl: 'https://github.com/harshitpushkarna871',
                thumbClass: 'project-thumb-1'
            },
            {
                title: 'School Management System',
                description: 'Role-based dashboards, attendance tracking, and data management.',
                tags: ['Java', 'SQL', 'Admin'],
                liveUrl: '#contact',
                codeUrl: 'https://github.com/harshitpushkarna871',
                thumbClass: 'project-thumb-2'
            },
            {
                title: 'Creative Portfolio System',
                description: 'Interactive portfolio experience with chat assistant and animated stats.',
                tags: ['UI', 'Animation', 'Brand'],
                liveUrl: '#contact',
                codeUrl: 'https://github.com/harshitpushkarna871',
                thumbClass: 'project-thumb-3'
            }
        ],
        achievements: [
            {
                title: 'PU Code Hackathon 3.0',
                description: 'Participated in a university-level hackathon focused on innovation and collaboration.',
                meta: 'Jan 2026'
            },
            {
                title: 'Prompt Engineering',
                description: 'Completed a short-term skill program under Parul Institute of Engineering & Technology.',
                meta: 'Jan 2024'
            },
            {
                title: 'Python by IBM',
                description: 'Earned certification in Python fundamentals and practical programming.',
                meta: 'IBM'
            }
        ],
        certificates: [
            {
                title: 'HTML & CSS by Pearson',
                image: 'assets/images/cert-html-css.jpg',
                alt: 'HTML & CSS Certificate by Pearson'
            },
            {
                title: 'JavaScript by Pearson',
                image: 'assets/images/cert-js.jpg',
                alt: 'JavaScript Certificate by Pearson'
            },
            {
                title: 'PU Code Hackathon 3.0',
                image: 'assets/images/cert-hackathon.jpeg',
                alt: 'PU Code Hackathon 3.0 Certificate of Participation'
            },
            {
                title: 'Python by IBM',
                image: 'assets/images/cert-python.png',
                alt: 'Python Certificate by IBM'
            },
            {
                title: 'Prompt Engineering by Parul University',
                image: 'assets/images/cert-prompt.jpeg',
                alt: 'Prompt Engineering Certificate by Parul University'
            }
        ]
    };

    const navToggle = document.querySelector('.nav-toggle');
    const siteNav = document.querySelector('.site-nav');
    const navLinks = document.querySelectorAll('.site-nav a');

    if (navToggle && siteNav) {
        navToggle.addEventListener('click', () => {
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', String(!isExpanded));
            siteNav.classList.toggle('nav-active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.setAttribute('aria-expanded', 'false');
                siteNav.classList.remove('nav-active');
            });
        });
    }

    const themeToggle = document.getElementById('theme-toggle');
    const htmlEl = document.documentElement;
    const savedTheme = localStorage.getItem('theme') || 'dark';
    htmlEl.setAttribute('data-theme', savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = htmlEl.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            htmlEl.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            setTimeout(() => updateAllChartColors(), 0);
        });
    }

    const dots = [];
    const cursor = { x: 0, y: 0 };
    for (let i = 0; i < 12; i++) {
        const dot = document.createElement('div');
        dot.className = 'trail-dot';
        document.body.appendChild(dot);
        dots.push(dot);
    }

    window.addEventListener('mousemove', (e) => {
        cursor.x = e.clientX;
        cursor.y = e.clientY;
    });

    function draw() {
        let x = cursor.x;
        let y = cursor.y;
        dots.forEach((dot, index) => {
            const nextDot = dots[index + 1] || dots[0];
            dot.style.left = x + 'px';
            dot.style.top = y + 'px';
            const opacity = (dots.length - index) / dots.length;
            dot.style.opacity = opacity;
            dot.style.transform = `translate(-50%, -50%) scale(${opacity})`;
            x += (nextDot.offsetLeft - dot.offsetLeft) * 0.5;
            y += (nextDot.offsetTop - dot.offsetTop) * 0.5;
        });
    }

    function animate() {
        draw();
        requestAnimationFrame(animate);
    }
    animate();

    const form = document.getElementById('contact-form');
    const formResult = document.getElementById('form-result');

    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const mobile = document.getElementById('mobileno').value;
            const message = document.getElementById('message').value;

            const whatsappMessage = `New Portfolio Inquiry\n\nName: ${name}\nEmail: ${email}\nMobile: ${mobile}\nMessage: ${message}`;
            const myNumber = '918949920097';
            const url = `https://wa.me/${myNumber}?text=${encodeURIComponent(whatsappMessage)}`;

            window.open(url, '_blank');

            if (formResult) {
                formResult.textContent = 'Opening WhatsApp...';
                formResult.style.color = '#34d399';
                formResult.style.display = 'block';
            }

            form.reset();
            setTimeout(() => {
                if (formResult) {
                    formResult.style.display = 'none';
                }
            }, 3000);
        });
    }

    const scrollBtn = document.getElementById('scrollToTopBtn');
    if (scrollBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                scrollBtn.classList.add('show-btn');
            } else {
                scrollBtn.classList.remove('show-btn');
            }
        });

        scrollBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    const chatToggleBtn = document.getElementById('chat-toggle-btn');
    const chatWindow = document.getElementById('chat-window');
    const chatCloseBtn = document.getElementById('chat-close-btn');
    const chatInput = document.getElementById('chat-input');
    const chatSendBtn = document.getElementById('chat-send-btn');
    const chatBody = document.getElementById('chat-body');

    function setChatOpen(isOpen) {
        if (!chatWindow || !chatToggleBtn) return;
        chatWindow.classList.toggle('open', isOpen);
        chatToggleBtn.setAttribute('aria-expanded', String(isOpen));
    }

    if (chatToggleBtn) {
        chatToggleBtn.addEventListener('click', () => {
            const isOpen = chatWindow && chatWindow.classList.contains('open');
            setChatOpen(!isOpen);
        });
    }

    if (chatCloseBtn) {
        chatCloseBtn.addEventListener('click', () => setChatOpen(false));
    }

    function sendMessage() {
        if (!chatInput) return;
        const txt = chatInput.value.trim();
        if (txt === '') return;

        appendMessage(txt, 'user-message');
        chatInput.value = '';

        setTimeout(() => {
            const botReply = getBotResponse(txt.toLowerCase());
            appendMessage(botReply, 'bot-message');
        }, 600);
    }

    if (chatSendBtn) {
        chatSendBtn.addEventListener('click', sendMessage);
    }

    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }

    function appendMessage(text, className) {
        if (!chatBody) return;
        const div = document.createElement('div');
        div.className = `message ${className}`;
        div.innerHTML = text;
        chatBody.appendChild(div);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function getBotResponse(input) {
        if (input.includes('hello') || input.includes('hi') || input.includes('hey')) {
            return 'Hello there! How can I help you today?';
        }
        if (input.includes('who are you') || input.includes('name')) {
            return "I am Harshit's virtual portfolio assistant.";
        }
        if (input.includes('skill') || input.includes('tech') || input.includes('language')) {
            return 'Harshit knows HTML, CSS, JavaScript, React, Node.js, Python, Java, and SQL.';
        }
        if (input.includes('project') || input.includes('work')) {
            return "Harshit has built amazing projects like the 'AI Text Summarizer'. Scroll down to the Projects section to see more!";
        }
        if (input.includes('contact') || input.includes('email') || input.includes('phone')) {
            return 'You can contact Harshit via the form below or WhatsApp him directly using the Contact section.';
        }
        if (input.includes('education') || input.includes('study')) {
            return 'Harshit is currently pursuing CSE (AIML).';
        }
        if (input.includes('resume') || input.includes('cv')) {
            return 'You can ask Harshit for his resume via the contact form!';
        }
        return "I'm not sure about that. Try asking about 'skills', 'projects', or 'contact'.";
    }

    function initTyped(strings) {
        if (!window.Typed) return;
        if (typedInstance) {
            typedInstance.destroy();
        }
        typedInstance = new Typed('#typed-subtitle', {
            strings,
            typeSpeed: 50,
            backSpeed: 25,
            backDelay: 1500,
            loop: true,
            smartBackspace: true
        });
    }

    function renderHero(content) {
        const heroName = document.getElementById('hero-name');
        const heroTagline = document.getElementById('hero-tagline');
        const heroStudy = document.getElementById('hero-study');
        const heroHighlights = document.getElementById('hero-highlights');

        if (heroName && content.hero?.name) heroName.textContent = content.hero.name;
        if (heroTagline && content.hero?.tagline) heroTagline.textContent = content.hero.tagline;
        if (heroStudy && content.hero?.study) heroStudy.textContent = content.hero.study;

        if (heroHighlights && Array.isArray(content.hero?.highlights)) {
            heroHighlights.innerHTML = '';
            content.hero.highlights.forEach(item => {
                const span = document.createElement('span');
                span.className = 'highlight-chip';
                span.textContent = item;
                heroHighlights.appendChild(span);
            });
        }

        initTyped(content.hero?.typedStrings || defaultContent.hero.typedStrings);
    }

    function renderAbout(content) {
        const paragraphsWrap = document.getElementById('about-paragraphs');
        const highlightsWrap = document.getElementById('about-highlights');

        if (paragraphsWrap && Array.isArray(content.about?.paragraphs)) {
            paragraphsWrap.innerHTML = '';
            content.about.paragraphs.forEach(text => {
                const p = document.createElement('p');
                p.textContent = text;
                paragraphsWrap.appendChild(p);
            });
        }

        if (highlightsWrap && Array.isArray(content.about?.highlights)) {
            highlightsWrap.innerHTML = '';
            content.about.highlights.forEach(item => {
                const card = document.createElement('div');
                card.className = 'highlight-card';
                const title = document.createElement('span');
                title.className = 'highlight-title';
                title.textContent = item.title;
                const desc = document.createElement('span');
                desc.className = 'highlight-desc';
                desc.textContent = item.description;
                card.appendChild(title);
                card.appendChild(desc);
                highlightsWrap.appendChild(card);
            });
        }
    }

    function renderLists(content) {
        const techStack = document.getElementById('tech-stack');
        const focusTags = document.getElementById('focus-tags');

        if (techStack && Array.isArray(content.techStack)) {
            techStack.innerHTML = '';
            content.techStack.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                techStack.appendChild(li);
            });
        }

        if (focusTags && Array.isArray(content.focusTags)) {
            focusTags.innerHTML = '';
            content.focusTags.forEach(item => {
                const span = document.createElement('span');
                span.textContent = item;
                focusTags.appendChild(span);
            });
        }
    }

    function renderServices(content) {
        const grid = document.getElementById('services-grid');
        if (!grid || !Array.isArray(content.services)) return;
        grid.innerHTML = '';
        content.services.forEach(service => {
            const card = document.createElement('article');
            card.className = 'service-card glass-card';
            card.setAttribute('data-tilt', '');

            const title = document.createElement('h3');
            title.textContent = service.title;
            const desc = document.createElement('p');
            desc.textContent = service.description;

            const tagRow = document.createElement('div');
            tagRow.className = 'tag-row';
            (service.tags || []).forEach(tag => {
                const span = document.createElement('span');
                span.textContent = tag;
                tagRow.appendChild(span);
            });

            card.appendChild(title);
            card.appendChild(desc);
            card.appendChild(tagRow);
            grid.appendChild(card);
        });
    }

    function renderProjects(content) {
        const grid = document.getElementById('projects-grid');
        if (!grid || !Array.isArray(content.projects)) return;
        grid.innerHTML = '';
        content.projects.forEach(project => {
            const card = document.createElement('article');
            card.className = 'project-card glass-card';
            card.setAttribute('data-tilt', '');

            const thumb = document.createElement('div');
            thumb.className = `project-thumb ${project.thumbClass || ''}`.trim();
            thumb.setAttribute('role', 'img');
            thumb.setAttribute('aria-label', `${project.title} preview`);
            if (project.image) {
                thumb.style.backgroundImage = `url(${project.image})`;
                thumb.style.backgroundSize = 'cover';
                thumb.style.backgroundPosition = 'center';
            }

            const body = document.createElement('div');
            body.className = 'project-body';

            const title = document.createElement('h3');
            title.textContent = project.title;
            const desc = document.createElement('p');
            desc.textContent = project.description;

            const tags = document.createElement('div');
            tags.className = 'project-tags';
            (project.tags || []).forEach(tag => {
                const span = document.createElement('span');
                span.textContent = tag;
                tags.appendChild(span);
            });

            const actions = document.createElement('div');
            actions.className = 'project-actions';

            if (project.liveUrl) {
                const live = document.createElement('a');
                live.href = project.liveUrl;
                live.className = 'btn primary';
                live.textContent = 'Live';
                if (project.liveUrl.startsWith('http')) {
                    live.target = '_blank';
                    live.rel = 'noopener noreferrer';
                }
                actions.appendChild(live);
            }

            if (project.codeUrl) {
                const code = document.createElement('a');
                code.href = project.codeUrl;
                code.className = 'btn ghost';
                code.textContent = 'GitHub';
                if (project.codeUrl.startsWith('http')) {
                    code.target = '_blank';
                    code.rel = 'noopener noreferrer';
                }
                actions.appendChild(code);
            }

            body.appendChild(title);
            body.appendChild(desc);
            body.appendChild(tags);
            body.appendChild(actions);

            card.appendChild(thumb);
            card.appendChild(body);
            grid.appendChild(card);
        });
    }

    function renderAchievements(content) {
        const grid = document.getElementById('achievements-grid');
        if (!grid || !Array.isArray(content.achievements)) return;
        grid.innerHTML = '';
        content.achievements.forEach(item => {
            const card = document.createElement('article');
            card.className = 'achievement-card glass-card';
            const title = document.createElement('h3');
            title.textContent = item.title;
            const desc = document.createElement('p');
            desc.textContent = item.description;
            card.appendChild(title);
            card.appendChild(desc);
            if (item.meta) {
                const meta = document.createElement('span');
                meta.className = 'meta-pill';
                meta.textContent = item.meta;
                card.appendChild(meta);
            }
            grid.appendChild(card);
        });
    }

    function renderCertificates(content) {
        const grid = document.getElementById('certificates-grid');
        if (!grid || !Array.isArray(content.certificates)) return;
        grid.innerHTML = '';
        content.certificates.forEach(item => {
            const card = document.createElement('div');
            card.className = 'certificate-card glass-card';
            card.setAttribute('data-tilt', '');

            const img = document.createElement('img');
            img.className = 'cert-img';
            img.src = item.image;
            img.alt = item.alt || item.title;

            const title = document.createElement('h3');
            title.textContent = item.title;

            card.appendChild(img);
            card.appendChild(title);
            grid.appendChild(card);
        });
    }

    function initTilt() {
        if (!window.VanillaTilt) return;
        VanillaTilt.init(document.querySelectorAll('[data-tilt]'), {
            max: 15,
            speed: 400,
            glare: true,
            'max-glare': 0.5
        });
    }

    async function loadContent() {
        let content = defaultContent;
        try {
            const response = await fetch('assets/data/content.json', { cache: 'no-cache' });
            if (response.ok) {
                content = await response.json();
            }
        } catch (error) {
            console.warn('Using default content fallback.', error);
        }

        renderHero(content);
        renderAbout(content);
        renderLists(content);
        renderServices(content);
        renderProjects(content);
        renderAchievements(content);
        renderCertificates(content);
        initTilt();
    }

    loadContent();

    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    const skills = [
        { name: 'HTML', score: 90 },
        { name: 'CSS', score: 85 },
        { name: 'JavaScript', score: 80 },
        { name: 'React', score: 75 },
        { name: 'Node.js', score: 70 },
        { name: 'Python', score: 80 },
        { name: 'SQL', score: 75 },
        { name: 'Design', score: 80 }
    ];

    const skillsGrid = document.getElementById('skills-grid-container');

    function createAllCharts() {
        if (!skillsGrid || skillsGrid.dataset.rendered === 'true') return;
        skillsGrid.dataset.rendered = 'true';

        skills.forEach(skill => {
            const skillId = `skill-${skill.name.toLowerCase().replace('.', '')}`;
            const skillElement = document.createElement('div');
            skillElement.className = 'skill-item';
            skillElement.innerHTML = `
                <div class="chart-container">
                    <canvas id="${skillId}"></canvas>
                    <div class="skill-percent" id="percent-${skillId}">0%</div>
                </div>
                <p>${skill.name}</p>
            `;
            skillsGrid.appendChild(skillElement);
        });

        skills.forEach(skill => {
            const skillId = `skill-${skill.name.toLowerCase().replace('.', '')}`;
            createDoughnutChart(skillId, skill.score);
            const percentElement = document.getElementById(`percent-${skillId}`);
            animateValue(percentElement, 0, skill.score, 1500);
        });

        updateAllChartColors();
    }

    function createDoughnutChart(skillId, score) {
        const ctx = document.getElementById(skillId);
        if (!ctx || !window.Chart) return;

        const chart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                datasets: [{
                    data: [score, 100 - score],
                    borderWidth: 0,
                    borderRadius: 20,
                    spacing: 2,
                    hoverOffset: 8
                }]
            },
            options: {
                cutout: '72%',
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 2000,
                    easing: 'easeOutQuart'
                },
                hover: {
                    mode: 'nearest',
                    intersect: true
                },
                plugins: {
                    legend: { display: false },
                    tooltip: { enabled: false }
                }
            }
        });

        chartInstances[skillId] = chart;
    }

    function updateAllChartColors() {
        const styles = getComputedStyle(document.documentElement);
        const brandColor = styles.getPropertyValue('--brand').trim();
        const brandAltColor = styles.getPropertyValue('--brand-alt').trim();
        const accentBgColor = styles.getPropertyValue('--accent-bg').trim();

        Object.keys(chartInstances).forEach(chartId => {
            const chart = chartInstances[chartId];
            const gradient = chart.ctx.createLinearGradient(0, 0, 0, 120);
            gradient.addColorStop(0, brandColor);
            gradient.addColorStop(1, brandAltColor);

            chart.data.datasets[0].backgroundColor = [gradient, accentBgColor];
            chart.update('none');
        });
    }

    function animateValue(element, start, end, duration) {
        if (!element) return;
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            element.innerHTML = `${Math.floor(progress * (end - start) + start)}%`;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    createAllCharts();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        observer.observe(skillsSection);
    }
});
