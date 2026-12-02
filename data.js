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
