// Tout le JavaScript du site tient dans ce fichier : un seul fichier ne peut pas
// se retrouver désynchronisé dans le cache du navigateur après une mise à jour.
// 1. TRADUCTIONS  2. CONTENU (projets, expériences, compétences)  3. LOGIQUE

// ==========================================================================
// 1. TRADUCTIONS (textes fixes de la page, FR / EN)
// ==========================================================================
const translations = {
    fr: {
        'subtitle': 'Développeur',
        'about': 'A propos de moi',
        'portfolio': 'Portfolio',
        'education': 'Parcours',
        'experiences': 'Expériences',
        'infos': 'Infos',
        'lang': 'Français',
        'birth': '8 août 2004 ({age} ans)',
        'mail': 'niels.stiefvater@gmail.com',
        'univ': 'niels.stiefvater@etu.univ-smb.fr',
        'phone': '+33 (0) 7 83 93 16 57',
        'home': 'Saint-Claude (39), France',
        'city': 'Annecy (74), France',
        'skills': 'Compétences',
        'dates': 'Dates',
        'type_label': 'Type',
        'technologies_label': 'Technologies',
        'context_label': 'Contexte',
        'state_label': 'Etat',
        'see_project': 'Voir le projet',
        'cv_label': 'CV',
        'passions': 'Passions',
        'languages': 'Langues',
        'french': 'Français : Langue maternelle',
        'english': 'Anglais : Intermédiaire supérieur (B2)',
        'german': 'Allemand : Élémentaire (A1)',
        'filter': 'Filtrer',
        'all': 'Tous',
        'date1': '2024 - aujourd\'hui',
        'desc1': '3ème année de BUT Informatique en alternance<br>Parcours Réalisation d\'applications : conception, développement, validation',
        'school1': 'Université Savoie Mont Blanc - IUT d\'Annecy (74)',
        'date2': '2022 - 2024',
        'desc2': '1ère année de Licence Sciences fondamentales spécialité Informatique',
        'school2': 'Université Marie et Louis Pasteur - Besançon (25)',
        'date3': '2019 - 2022',
        'desc3': 'Baccalauréat Technologique<br>Sciences et Technologies de l\'Industrie et du Développement Durable',
        'school3': 'Lycée Pré Saint-Sauveur - Saint-Claude (39)',
        'copyright': '© {year} Niels STIEFVATER',
        'type_web': 'Site web',
        'type_win_app': 'Application Windows',
        'type_console_app': 'Application console',
        'type_game': 'Jeu vidéo',
        'type_plugin': 'Plugin Minecraft',
        'ctx_univ': 'Projet universitaire',
        'ctx_perso': 'Projet personnel',
        'state_done': 'Terminé',
        'state_ongoing': 'En cours',
        'state_archived': 'Archivé',
        'project_unavailable': 'Projet non visible pour le moment',
        'nav_contact': 'Me contacter',
        'contact_title': 'Me contacter',
        'form_name': 'Nom / Entreprise',
        'form_email': 'Adresse Email',
        'form_message': 'Votre message',
        'form_send': 'Envoyer le message',
        'passions_title': 'Passions',
        'passion_basket': 'Basket',
        'passion_videogames': 'Jeux vidéo',
        'passion_travel': 'Voyages',
        'type_ios_app': 'Application iOS',
        'type_api': 'API REST',
        'type_iot': 'IoT / IA'
    },
    en: {
        'subtitle': 'Developer',
        'about': 'About me',
        'portfolio': 'Portfolio',
        'education': 'Education',
        'experiences': 'Experiences',
        'infos': 'Info',
        'lang': 'French',
        'birth': 'August 8, 2004 ({age} years old)',
        'mail': 'niels.stiefvater@gmail.com',
        'univ': 'niels.stiefvater@etu.univ-smb.fr',
        'phone': '+33 (0) 7 83 93 16 57',
        'home': 'Saint-Claude (39), France',
        'city': 'Annecy (74), France',
        'skills': 'Skills',
        'dates': 'Dates',
        'type_label': 'Type',
        'technologies_label': 'Technologies',
        'context_label': 'Context',
        'state_label': 'Status',
        'see_project': 'See project',
        'cv_label': 'Resume',
        'passions': 'Passions',
        'languages': 'Languages',
        'french': 'French: Native speaker',
        'english': 'English: Upper-intermediate (B2)',
        'german': 'German: Elementary (A1)',
        'filter': 'Filter',
        'all': 'All',
        'date1': '2024 - 2027',
        'desc1': 'BUT Informatique (Technical Bachelor’s Degree in computer science)<br>3-year undergraduate diploma – Third year in progress (work-study)',
        'school1': 'Savoie Mont Blanc University / IUT Annecy – Annecy, France',
        'date2': '2022 - 2024',
        'desc2': 'Bachelor of Science, major in Computer Science<br>First year completed',
        'school2': 'Marie & Louis Pasteur University - Besançon, France',
        'date3': '2019 - 2022',
        'desc3': 'French Technological Baccalaureate<br>High School diploma specialized in sciences and technologies in industry and sustainable development',
        'school3': 'Pré Saint-Sauveur High School - Saint-Claude, France',
        'copyright': '© {year} Niels STIEFVATER',
        'type_web': 'Website',
        'type_win_app': 'Windows Application',
        'type_console_app': 'Console Application',
        'type_game': 'Video Game',
        'type_plugin': 'Minecraft Plugin',
        'ctx_univ': 'University Project',
        'ctx_perso': 'Personal Project',
        'state_done': 'Completed',
        'state_ongoing': 'In Progress',
        'state_archived': 'Archived',
        'project_unavailable': 'Project not viewable at the moment',
        'nav_contact': 'Contact Me',
        'contact_title': 'Contact Me',
        'form_name': 'Name / Company',
        'form_email': 'Email Address',
        'form_message': 'Your Message',
        'form_send': 'Send Message',
        'passions_title': 'Passions',
        'passion_basket': 'Basketball',
        'passion_videogames': 'Video Games',
        'passion_travel': 'Traveling',
        'type_ios_app': 'iOS Application',
        'type_api': 'REST API',
        'type_iot': 'IoT / AI'
    }
};

// ==========================================================================
// 2. CONTENU : ajouter un projet, une expérience ou une compétence ici
// ==========================================================================
// Contenu du portfolio : ajouter un projet ou une expérience = ajouter un objet ici.
// Les textes traduits sont au format { fr, en } ; une chaîne simple est identique dans les deux langues.
// type / context / state renvoient aux clés de translations.js (type_*, ctx_*, state_*).

const projects = [
    {
        title: 'AmongUsIA',
        desc: {
            fr: 'Jeu « qui est l\'espion ? » entre IA Ollama sur Raspberry Pi, communiquant en MQTT, avec une salle 3D pour les spectateurs',
            en: '"Who is the spy?" game between Ollama AIs on Raspberry Pi, communicating over MQTT, with a 3D room for spectators'
        },
        date: { fr: 'Octobre - Novembre 2026', en: 'October - November 2026' },
        type: 'iot',
        tech: ['Python', 'Ollama', 'MQTT', 'Docker', 'Node.js', 'pytest', 'Raspberry Pi'],
        context: 'univ',
        state: 'done',
        link: 'https://github.com/MaethanLeDev/AmongUsIA'
    },
    {
        title: { fr: 'Clone Twitter', en: 'Twitter Clone' },
        desc: { fr: 'Reproduction de l\'application Twitter', en: 'Twitter application replica' },
        date: { fr: 'Mai 2026', en: 'May 2026' },
        type: 'web',
        tech: ['Docker', 'Node.js', 'React'],
        context: 'univ',
        state: 'done',
        link: 'https://github.com/NielsGrrr/R408A2-Groupe2'
    },
    {
        title: 'Club Med API',
        desc: { fr: 'API backend pour Club Med', en: 'Backend API for Club Med' },
        date: { fr: 'Mars 2026', en: 'March 2026' },
        type: 'api',
        tech: ['C#', '.NET'],
        context: 'univ',
        state: 'done',
        link: 'https://github.com/NielsGrrr/ClubMedV2/'
    },
    {
        title: 'Club Med Client',
        desc: { fr: 'Application client Vue.js', en: 'Vue.js client application' },
        date: { fr: 'Mars 2026', en: 'March 2026' },
        type: 'web',
        tech: ['Vue.js', 'JavaScript', 'TypeScript'],
        context: 'univ',
        state: 'done',
        link: 'https://github.com/NielsGrrr/ClubMedClientV2/'
    },
    {
        title: { fr: 'API de Jeux', en: 'Game API' },
        desc: { fr: 'Mini projet d\'API Spring Boot', en: 'Spring Boot mini API project' },
        date: { fr: 'Mars 2026', en: 'March 2026' },
        type: 'api',
        tech: ['Java', 'Spring Boot'],
        context: 'perso',
        state: 'ongoing',
        link: 'https://github.com/nieulssss/biblio-games'
    },
    {
        title: 'Nike Store',
        desc: { fr: 'Application Nike Store', en: 'Nike Store app' },
        date: { fr: 'Février 2026', en: 'February 2026' },
        type: 'ios_app',
        tech: ['Swift', 'SwiftUI'],
        context: 'perso',
        state: 'ongoing',
        link: 'https://github.com/Nieulssss/NikeStore/'
    },
    {
        title: 'CUBE',
        desc: { fr: 'Reproduction du site Cube', en: 'Cube website replica' },
        date: { fr: 'Octobre 2025 - Janvier 2026', en: 'October 2025 - January 2026' },
        type: 'web',
        tech: ['Laravel', 'Blade'],
        context: 'univ',
        state: 'done',
        link: 'https://github.com/NielsGrrr/Cube/'
    },
    {
        title: 'Pilot',
        desc: { fr: 'Application de gestion de produits', en: 'Product management application' },
        date: { fr: 'Juin 2025', en: 'June 2025' },
        type: 'win_app',
        tech: ['C#', 'WPF', 'PostgreSQL'],
        context: 'univ',
        state: 'archived',
        link: 'https://github.com/NielsGrrr/Pilot'
    },
    {
        title: 'OGP\'Lay',
        desc: { fr: 'Algorithme de calcul de rentabilité', en: 'Profitability calculation algorithm' },
        date: { fr: 'Avril 2025', en: 'April 2025' },
        type: 'console_app',
        tech: ['Python', 'PuLP'],
        context: 'univ',
        state: 'archived',
        link: 'doc/Algo%20v2.py',
        download: true
    },
    {
        title: { fr: 'Jeu Moto', en: 'Moto Game' },
        desc: { fr: 'Jeu d\'obstacles', en: 'Obstacle course game' },
        date: { fr: 'Décembre 2024', en: 'December 2024' },
        type: 'game',
        tech: ['C#', 'WPF'],
        context: 'univ',
        state: 'archived',
        img: 'img/moto.png',
        link: 'https://github.com/mathis-lanfroy/Jeu_Moto'
    },
    {
        title: 'Monza',
        desc: { fr: 'Jeu console Java', en: 'Java console game' },
        date: { fr: 'Décembre 2023', en: 'December 2023' },
        type: 'console_app',
        tech: ['Java'],
        context: 'univ',
        state: 'archived',
        link: 'https://www.programiz.com/online-compiler/8hb8iSnzIqZ7Q'
    },
    {
        title: { fr: 'Launcher Minecraft', en: 'Minecraft Launcher' },
        desc: { fr: 'Launcher personnalisé', en: 'Custom launcher' },
        date: '2016',
        type: 'win_app',
        tech: ['Java'],
        context: 'perso',
        state: 'archived',
        img: 'img/launcher.png',
        link: 'https://github.com/NielsGrrr/LauncherExalik'
    },
    {
        title: { fr: 'Plugins Minecraft', en: 'Minecraft Plugins' },
        desc: { fr: 'Plugins pour serveur Minecraft', en: 'Minecraft server plugins' },
        date: '2016',
        type: 'plugin',
        tech: ['Java', 'Bukkit API'],
        context: 'perso',
        state: 'archived',
        unavailable: true
    }
];

const experiences = [
    {
        company: 'Université Savoie Mont Blanc',
        job: { fr: 'Développeur - Alternance', en: 'Developer - Work-study' },
        location: 'Le Bourget-du-Lac (73)',
        date: { fr: 'Septembre 2026 - Aujourd\'hui', en: 'September 2026 - Present' },
        tasks: [
            { fr: 'Développement web PHP et Vue.js', en: 'Web development with PHP and Vue.js' },
            {
                fr: 'Service de génération de PDF à partir de modèles Word (PHP, Gotenberg, Docker)',
                en: 'PDF generation service from Word templates (PHP, Gotenberg, Docker)'
            },
            {
                fr: 'Automatisation de formulaires WordPress avec Gravity Forms',
                en: 'WordPress form automation with Gravity Forms'
            }
        ]
    },
    {
        company: 'CATS Power Design',
        job: { fr: 'Développeur Python - Stage', en: 'Python Developer - Internship' },
        location: 'Seynod (74)',
        date: { fr: 'Avril 2026 - Juin 2026 (3 mois)', en: 'April 2026 - June 2026 (3 months)' },
        tasks: [
            { fr: 'Développement de connecteurs API', en: 'API connectors development' },
            { fr: 'Mise en place de serveurs MCP', en: 'Implementation of MCP servers' },
            { fr: 'Intégration d\'agents IA', en: 'AI agent integration' }
        ]
    },
    {
        company: 'Studio Couchouron',
        job: { fr: 'Stagiaire Webdesign', en: 'Webdesign Intern' },
        location: 'Saint-Claude (39)',
        date: { fr: 'Février 2019 (1 semaine)', en: 'February 2019 (1 week)' },
        tasks: [
            { fr: 'Création d\'un site vitrine en HTML, CSS et JS', en: 'Creation of a showcase website in HTML, CSS and JS' },
            { fr: 'Création d\'un logo', en: 'Logo creation' }
        ]
    }
];

// Compétences regroupées par catégorie. icon = classe Font Awesome ou Devicon.
const skills = [
    {
        category: { fr: 'Langages', en: 'Languages' },
        items: [
            { name: 'Java', icon: 'fab fa-java' },
            { name: 'C#', icon: 'devicon-csharp-plain' },
            { name: 'Python', icon: 'fab fa-python' },
            { name: 'PHP', icon: 'fab fa-php' },
            { name: 'JavaScript', icon: 'fab fa-js' },
            { name: 'TypeScript', icon: 'devicon-typescript-plain' },
            { name: 'Swift', icon: 'fab fa-swift' }
        ]
    },
    {
        category: { fr: 'Back-end', en: 'Back-end' },
        items: [
            { name: 'Spring Boot', icon: 'devicon-spring-plain' },
            { name: 'Laravel', icon: 'devicon-laravel-plain' },
            { name: 'Django', icon: 'devicon-django-plain' },
            { name: 'FastAPI', icon: 'devicon-fastapi-plain' },
            { name: '.NET', icon: 'devicon-dot-net-plain' },
            { name: 'Node.js', icon: 'fab fa-node-js' },
            { name: 'JWT', icon: 'devicon-jwt-plain' }
        ]
    },
    {
        category: { fr: 'Front-end & mobile', en: 'Front-end & mobile' },
        items: [
            { name: 'React', icon: 'fab fa-react' },
            { name: 'Vue.js', icon: 'fab fa-vuejs' },
            { name: 'Vite', icon: 'devicon-vitejs-plain' },
            { name: 'SwiftUI', icon: 'devicon-swift-plain' },
            { name: 'WordPress', icon: 'fab fa-wordpress' },
            { name: 'Gravity Forms', icon: 'fas fa-clipboard-list' }
        ]
    },
    {
        category: { fr: 'Bases de données', en: 'Databases' },
        items: [
            { name: 'PostgreSQL', icon: 'devicon-postgresql-plain' },
            { name: 'MySQL', icon: 'devicon-mysql-plain' },
            { name: 'MongoDB', icon: 'devicon-mongodb-plain' }
        ]
    },
    {
        category: { fr: 'DevOps & outils', en: 'DevOps & tools' },
        items: [
            { name: 'Docker', icon: 'fab fa-docker' },
            { name: 'Kubernetes', icon: 'devicon-kubernetes-plain' },
            { name: 'GitHub', icon: 'fab fa-github' },
            { name: 'GitLab', icon: 'fab fa-gitlab' },
            { name: 'CI/CD', icon: 'fas fa-sync-alt' },
            { name: 'Azure', icon: 'devicon-azure-plain' },
            { name: 'pytest', icon: 'devicon-pytest-plain' },
            { name: 'Gotenberg', icon: 'fas fa-file-pdf' }
        ]
    },
    {
        category: { fr: 'Temps réel & IoT', en: 'Real-time & IoT' },
        items: [
            { name: 'WebSocket', icon: 'fas fa-bolt' },
            { name: 'MQTT', icon: 'fas fa-tower-broadcast' },
            { name: 'Raspberry Pi', icon: 'devicon-raspberrypi-line' }
        ]
    },
    {
        category: { fr: 'IA & data', en: 'AI & data' },
        items: [
            { name: 'MCP', icon: 'fas fa-plug' },
            { name: { fr: 'Agents IA', en: 'AI agents' }, icon: 'fas fa-robot' },
            { name: 'Ollama', icon: 'fas fa-microchip' },
            { name: 'Q-learning', icon: 'fas fa-brain' },
            { name: { fr: 'Régression & perceptron', en: 'Regression & perceptron' }, icon: 'fas fa-chart-line' },
            { name: 'NumPy', icon: 'devicon-numpy-plain' },
            { name: 'pandas', icon: 'devicon-pandas-plain' },
            { name: 'Matplotlib', icon: 'devicon-matplotlib-plain' }
        ]
    }
];

// ==========================================================================
// 3. LOGIQUE
// ==========================================================================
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

function renderSkills(lang) {
    const list = document.querySelector('#skills-list');
    list.replaceChildren(...skills.map(group => el('div', { className: 'skill-group' }, [
        el('h3', { textContent: tr(group.category, lang) }),
        el('ul', { className: 'skill-badges' }, group.items.map(item => el('li', {}, [
            el('i', { className: item.icon, ariaHidden: 'true' }),
            tr(item.name, lang)
        ])))
    ])));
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
    renderSkills(lang);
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
