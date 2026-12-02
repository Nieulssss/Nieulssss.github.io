const buttonScroll = document.querySelector('.scroll');
const nav = document.querySelector('nav');
const header = document.querySelector('header');

const h2header = header.querySelector('h2');
let typingTimeout = null; // Variable pour stocker l'ID du timer et pouvoir l'annuler
let currentTxt = 'Développeur'; // Variable globale pour le texte

const typingDelay = 120;
const pauseAfter = 800;

// Respecte le réglage système "réduire les animations"
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const scrollBehavior = reduceMotion ? 'auto' : 'smooth';

function startTypingAnimation(text) {
    // Si on fournit un nouveau texte, on met à jour la variable globale
    if (text) currentTxt = text;

    // IMPORTANT : Si une animation est déjà en cours, on la tue pour éviter les bugs
    if (typingTimeout) clearTimeout(typingTimeout);

    if (!h2header) return;

    // Les lecteurs d'écran lisent le mot complet plutôt que chaque lettre
    h2header.setAttribute('aria-label', currentTxt);

    if (reduceMotion) {
        h2header.textContent = currentTxt;
        return;
    }

    function typeForward(i = 0) {
        h2header.textContent = currentTxt.slice(0, i);
        if (i < currentTxt.length) {
            typingTimeout = setTimeout(() => typeForward(i + 1), typingDelay);
        } else {
            // Mot complet affiché, pause avant d'effacer
            typingTimeout = setTimeout(() => typeBackward(currentTxt.length - 1), pauseAfter);
        }
    }

    function typeBackward(i) {
        h2header.textContent = currentTxt.slice(0, i);
        if (i > 0) {
            typingTimeout = setTimeout(() => typeBackward(i - 1), typingDelay);
        } else {
            // Mot effacé, on recommence à écrire
            typingTimeout = setTimeout(() => typeForward(1), typingDelay);
        }
    }

    // Lancement initial
    typeForward(1);
}

// Lancement au chargement de la page avec le texte initial
if (h2header) {
    // On prend le texte déjà présent dans le HTML ou une valeur par défaut
    startTypingAnimation(h2header.textContent || 'Développeur');
}

// Gérer le scroll sur le click de la flèche
buttonScroll.addEventListener('click', _ => {
    document.querySelector('#Moi').scrollIntoView({ behavior: scrollBehavior });
});

// Gère les clics dans la navigation
nav.querySelectorAll('button[data-target]').forEach(button => {
    button.addEventListener('click', () => {
        document.querySelector(button.dataset.target).scrollIntoView({ behavior: scrollBehavior });
    });
});

// Contrôler l'apparition de la navbar fixe
const observerOptions = {
    rootMargin: '-100px 0px 0px 0px' // Déclenche quand le header est presque sorti de la vue
};

const headerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        nav.classList.toggle('visible', !entry.isIntersecting);
    });
}, observerOptions);

headerObserver.observe(header);



// Lien du CV selon la langue
const cvLink = document.querySelector('#CV');
const cvFiles = { fr: 'CV/CV Niels-fr.pdf', en: 'CV/CV Niels-int.pdf' };

// localStorage peut être indisponible (navigation privée, cookies bloqués)
const storage = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { /* ignoré */ } }
};

// Valeurs calculées injectées dans les traductions ({age}, {year})
function getAge(birth) {
    const now = new Date();
    const age = now.getFullYear() - birth.getFullYear();
    const birthdayPassed = now.getMonth() > birth.getMonth()
        || (now.getMonth() === birth.getMonth() && now.getDate() >= birth.getDate());
    return birthdayPassed ? age : age - 1;
}

const placeholders = {
    age: getAge(new Date(2004, 7, 8)),
    year: new Date().getFullYear()
};

// Gérer le changement de langue
const langFRButton = document.querySelector('#langFR');
const langENButton = document.querySelector('#langEN');

// Remplit l'élément sans innerHTML : seuls les <br> des traductions sont convertis en balises
function setTranslatedText(node, text) {
    const filled = text.replace(/\{(\w+)\}/g, (match, name) => placeholders[name] ?? match);
    const parts = filled.split('<br>');
    node.replaceChildren(...parts.flatMap((part, i) => (i ? [document.createElement('br'), part] : [part])));
}

function applyTranslations(lang) {
    document.querySelectorAll('[data-i18n]').forEach(node => {
        const text = translations[lang] && translations[lang][node.dataset.i18n];
        if (text) setTranslatedText(node, text);
    });
}

// Rendu des projets et expériences à partir de data.js
const tr = (value, lang) => (typeof value === 'string' ? value : value[lang]);
const t = (key, lang) => translations[lang][key] || key;

function el(tag, props = {}, children = []) {
    const node = document.createElement(tag);
    Object.assign(node, props);
    node.append(...children);
    return node;
}

function projectField(icon, labelKey, value, lang, className) {
    return el('p', className ? { className } : {}, [
        el('i', { className: `fas ${icon}` }), ` ${t(labelKey, lang)} : ${value}`
    ]);
}

function renderProjects(lang) {
    const list = document.querySelector('#projects-list');
    list.replaceChildren(...projects.map(p => {
        const li = el('li');
        li.dataset.tech = p.tech.join('|').toLowerCase();
        if (p.img) {
            const img = el('div', { className: 'project-img' });
            img.style.backgroundImage = `url('${p.img}')`;
            li.append(img);
        }
        li.append(
            el('h2', { textContent: tr(p.title, lang) }),
            el('h3', { textContent: tr(p.desc, lang) }),
            projectField('fa-calendar-alt', 'dates', tr(p.date, lang), lang),
            projectField('fa-layer-group', 'type_label', t(`type_${p.type}`, lang), lang),
            projectField('fa-wrench', 'technologies_label', p.tech.join(', '), lang, 'tech'),
            projectField('fa-briefcase', 'context_label', t(`ctx_${p.context}`, lang), lang),
            projectField('fa-check-circle', 'state_label', t(`state_${p.state}`, lang), lang)
        );
        if (p.unavailable) {
            li.append(el('p', { className: 'project-note', textContent: t('project_unavailable', lang) }));
        }
        if (p.link) {
            const a = el('a', { href: p.link, textContent: t('see_project', lang) });
            // Nom accessible unique : "Voir le projet – Pilot" plutôt que 12 liens identiques
            a.setAttribute('aria-label', `${t('see_project', lang)} – ${tr(p.title, lang)}`);
            if (p.download) a.setAttribute('download', '');
            else { a.target = '_blank'; a.rel = 'noopener'; }
            li.append(a);
        }
        return li;
    }));
}

function renderExperiences(lang) {
    const list = document.querySelector('#experiences-list');
    list.replaceChildren(...experiences.map(x => el('li', {}, [
        el('h2', { textContent: x.company }),
        el('p', { className: 'job', textContent: tr(x.job, lang) }),
        el('p', { className: 'location', textContent: x.location }),
        el('p', { className: 'date', textContent: tr(x.date, lang) }),
        ...x.tasks.map(task => el('p', { textContent: tr(task, lang) }))
    ])));
}

function changeLang(lang) {
    document.documentElement.lang = lang;
    storage.set('preferredLang', lang);
    applyTranslations(lang);
    if (cvLink) cvLink.href = cvFiles[lang];
    renderProjects(lang);
    renderExperiences(lang);
    applyFilter();

    // Basculer la classe active
    if (langFRButton) {
        langFRButton.classList.toggle('active', lang === 'fr');
        langFRButton.setAttribute('aria-pressed', lang === 'fr');
    }
    if (langENButton) {
        langENButton.classList.toggle('active', lang === 'en');
        langENButton.setAttribute('aria-pressed', lang === 'en');
    }

    // Mettre à jour l'animation de texte
    if (translations[lang] && translations[lang]['subtitle']) {
        startTypingAnimation(translations[lang]['subtitle']);
    }
}

// Menu burger (mobile)
const hamburger = document.querySelector('.hamburger');
function setMenuOpen(open) {
    nav.classList.toggle('open', open);
    if (hamburger) hamburger.setAttribute('aria-expanded', open);
}

if (hamburger) {
    hamburger.addEventListener('click', () => setMenuOpen(!nav.classList.contains('open')));
}

// Fermer le menu burger (mobile) quand on clique sur un lien
nav.querySelectorAll('ul button, ul a').forEach(btn => {
    btn.addEventListener('click', () => {
        if (nav.classList.contains('open')) setMenuOpen(false);
    });
});

// Filtrer le portfolio par technologie
const filterSelect = document.querySelector('#filter-tech');

// Options du filtre générées à partir des technos des projets, avec le nombre de projets par techno
function buildFilterOptions() {
    const counts = new Map();
    projects.flatMap(p => p.tech).forEach(tech => counts.set(tech, (counts.get(tech) || 0) + 1));
    const sorted = [...counts].sort(([a], [b]) => a.localeCompare(b, 'fr', { sensitivity: 'base' }));
    filterSelect.append(...sorted.map(([tech, n]) =>
        el('option', { value: tech.toLowerCase(), textContent: `${tech} (${n})` })
    ));
}

buildFilterOptions();

function applyFilter() {
    const selectedTech = filterSelect.value.toLowerCase();
    document.querySelectorAll('#projects-list li').forEach(item => {
        const techs = item.dataset.tech.split('|');
        item.hidden = selectedTech !== 'all' && !techs.includes(selectedTech);
    });
}

filterSelect.addEventListener('change', applyFilter);

// Initialiser la langue au chargement
const savedLang = translations[storage.get('preferredLang')] ? storage.get('preferredLang') : 'fr';
changeLang(savedLang);

if (langFRButton) langFRButton.addEventListener('click', () => changeLang('fr'));
if (langENButton) langENButton.addEventListener('click', () => changeLang('en'));

// Animation des barres de compétences au scroll
const skillsSection = document.querySelector('.skills');
const progressBars = document.querySelectorAll('.progress');

const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            progressBars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                bar.style.width = width;
            });
            // On arrête d'observer une fois l'animation lancée
            skillsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

if (skillsSection) {
    skillsObserver.observe(skillsSection);
}