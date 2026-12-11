(function (global) {
  'use strict';

  var PORTFOLIO_TRANSLATIONS = {
    en: {
      meta: {
        title: 'Dauren Kaztay — KBTU Student Portfolio',
        description:
          'Personal portfolio of Dauren Kaztay, third-year Information Systems student at KBTU. Education, technical skills, projects, achievements, interests, and career goals.'
      },
      ui: {
        skipToContent: 'Skip to main content',
        backToTop: 'Back to top',
        brandMarkAlt: 'Dauren Kaztay monogram icon',
        dismissNotice: 'Dismiss'
      },
      validation: {
        unsupportedLanguage:
          'The requested language code is not supported. Showing the portfolio in an available language.',
        storageUnavailable:
          'Browser storage is unavailable, so the selected language applies only to the current session.',
        languageChanged: 'Language switched to English.'
      },
      nav: {
        brandRole: 'KBTU · Information Systems',
        primaryLabel: 'Primary navigation',
        mobileLabel: 'Mobile navigation',
        home: 'Home',
        about: 'About',
        education: 'Education',
        skills: 'Skills',
        projects: 'Projects',
        achievements: 'Achievements',
        hobbies: 'Hobbies',
        gallery: 'Gallery',
        goals: 'Goals',
        contact: 'Contact',
        privacy: 'Privacy',
        langLabel: 'Language',
        menuOpen: 'Open navigation menu',
        menuClose: 'Close navigation menu'
      },
      hero: {
        eyebrow: 'Kazakh-British Technical University (KBTU)',
        name: 'Dauren Kaztay',
        subtitle:
          'Third-year Information Systems student at KBTU interested in backend development, full-stack development, and game development.',
        ctaProjects: 'View Projects',
        ctaGithub: 'GitHub (@impflaus)',
        overviewLabel: 'Profile overview',
        portraitLabel: 'Portrait',
        portraitAlt: 'Portrait photograph of Dauren Kaztay',
        portraitFallback: 'Personal portrait unavailable',
        statusBadge: '3rd Year · IS',
        metaUniversityLabel: 'University',
        metaUniversityValue: 'KBTU',
        metaMajorLabel: 'Major & Year',
        metaMajorValue: 'Information Systems · Third-year student'
      },
      about: {
        title: 'About Me',
        body:
          'I am a third-year Information Systems student at KBTU. I am interested in software development, particularly backend technologies and game development. Outside university, I enjoy football and video games.',
        focusLabel: 'Academic & Engineering Focus',
        focusText: 'Software Engineering coursework, backend architecture, full-stack applications, and game development.'
      },
      education: {
        title: 'Education',
        universityLabel: 'University',
        universityValue: 'Kazakh-British Technical University (KBTU)',
        majorLabel: 'Major & Year',
        majorValue: 'Information Systems · Third-year student',
        schoolLabel: 'Previous School',
        schoolValue: 'Khodzhikov Lyceum No. 39',
        coursesLabel: 'Completed Coursework',
        coursesValue: 'Software Engineering'
      },
      skills: {
        title: 'Technical Skills',
        subtitle:
          'Programming languages, development focus areas, and completed academic coursework.',
        catLanguages: 'Programming Languages',
        langPython: 'Python',
        langJava: 'Java',
        langCpp: 'C++',
        catFocus: 'Career & Engineering Focus',
        focusBackend: 'Backend Development',
        focusFullstack: 'Full-Stack Development',
        focusGamedev: 'Game Development',
        catCoursework: 'Academic Coursework',
        courseSe: 'Software Engineering'
      },
      projects: {
        title: 'Selected Projects',
        subtitle:
          'Personal and student projects focused on communication platforms and automated notifications.',
        card1Title: 'Scrawl',
        card1Desc:
          'A social networking and messaging platform inspired by Threads, designed for communication and interaction between KBTU students.',
        card1Tag: 'Web Application · Social Platform',
        card2Title: 'Telegram Notification Bot',
        card2Desc:
          'A Telegram bot designed to automatically deliver important notifications from email and other platforms, helping users stay informed without constantly checking multiple services.',
        card2Tag: 'Automation · Telegram Bot',
        githubCardTitle: 'Explore Code on GitHub',
        githubCardDesc:
          'Public repositories and coursework are available on my GitHub profile.',
        githubCardAction: 'Visit github.com/impflaus'
      },
      achievements: {
        title: 'Achievements',
        item1Title: 'Web application development',
        item1Desc: 'Experience developing Scrawl, a social networking and messaging platform.',
        item2Title: 'Notification automation',
        item2Desc: 'Development of a Telegram bot for delivering important notifications.'
      },
      hobbies: {
        title: 'Hobbies & Interests',
        summary: 'Outside university studies, I enjoy football, video games, and game development.',
        itemFootball: 'Football',
        itemGames: 'Video Games',
        itemGamedev: 'Game Development'
      },
      gallery: {
        title: 'Beyond the Code',
        subtitle: 'Personal moments outside university coursework and software development.',
        regionLabel: 'Personal photo gallery',
        photo1Alt: 'Dauren with family members at a celebration',
        photo2Alt: 'Dauren with a companion outdoors at night',
        photo3Alt: 'Dauren outdoors against a sunset sky',
        photoFallback: 'Personal photograph unavailable'
      },
      goals: {
        title: 'Future Career Goals',
        summary:
          'I aim to grow as a software engineer across backend development, full-stack development, and game development.',
        goalBackend: 'Backend Development',
        goalFullstack: 'Full-Stack Development',
        goalGamedev: 'Game Development',
        trajectoryAlt: 'Minimalist upward progression chart representing future career growth'
      },
      contact: {
        title: 'Contact',
        subtitle:
          'No contact forms or visitor tracking scripts are used on this site. You can reach me via my public GitHub profile:',
        githubLabel: 'GitHub Profile',
        githubHandle: '@impflaus',
        githubButton: 'Open GitHub'
      },
      privacy: {
        title: 'Privacy Statement',
        body:
          'This portfolio is a static website with no backend, database, authentication, analytics, or application-level visitor data collection. Only your selected language preference (en, ru, or kk) is saved locally in your browser via localStorage when available, with graceful fallback when storage is disabled. External links to GitHub lead to a third-party website governed by GitHub privacy policies. No student IDs, grades, home addresses, or phone numbers are published.'
      },
      footer: {
        copyright: '© 2026 Dauren Kaztay. KBTU Student Portfolio.',
        hostingNote: 'Static HTML5 / CSS3 / JS · No tracking'
      }
    },

    ru: {
      meta: {
        title: 'Даурен Казтай — Портфолио студента КБТУ',
        description:
          'Персональное портфолио Даурена Казтая, студента третьего курса специальности «Информационные системы» в КБТУ. Образование, навыки, проекты, достижения, интересы и карьерные цели.'
      },
      ui: {
        skipToContent: 'Перейти к основному содержанию',
        backToTop: 'Наверх',
        brandMarkAlt: 'Монограмма Даурена Казтая',
        dismissNotice: 'Закрыть'
      },
      validation: {
        unsupportedLanguage:
          'Запрошенный код языка не поддерживается. Портфолио отображается на одном из доступных языков.',        storageUnavailable:
          'Хранилище браузера недоступно, поэтому выбранный язык сохраняется только для текущей сессии.',
        languageChanged: 'Язык переключён на русский.'
      },
      nav: {
        brandRole: 'КБТУ · Информационные системы',
        primaryLabel: 'Основная навигация',
        mobileLabel: 'Мобильная навигация',
        home: 'Главная',
        about: 'Обо мне',
        education: 'Образование',
        skills: 'Навыки',
        projects: 'Проекты',
        achievements: 'Достижения',
        hobbies: 'Хобби',
        gallery: 'Галерея',
        goals: 'Цели',
        contact: 'Контакты',
        privacy: 'Приватность',
        langLabel: 'Язык',
        menuOpen: 'Открыть меню навигации',
        menuClose: 'Закрыть меню навигации'
      },
      hero: {
        eyebrow: 'Казахстанско-Британский технический университет (КБТУ)',
        name: 'Даурен Казтай',
        subtitle:
          'Студент третьего курса специальности «Информационные системы» в КБТУ. Интересуюсь backend-разработкой, full-stack-разработкой и разработкой игр.',
        ctaProjects: 'Смотреть проекты',
        ctaGithub: 'GitHub (@impflaus)',
        overviewLabel: 'Краткий профиль',
        portraitLabel: 'Портрет',
        portraitAlt: 'Портретная фотография Даурена Казтая',
        portraitFallback: 'Персональный портрет недоступен',
        statusBadge: '3 курс · ИС',
        metaUniversityLabel: 'Университет',
        metaUniversityValue: 'КБТУ',
        metaMajorLabel: 'Специальность и курс',
        metaMajorValue: 'Информационные системы · 3 курс'
      },
      about: {
        title: 'Обо мне',
        body:
          'Я студент третьего курса специальности «Информационные системы» в КБТУ. Меня интересует разработка программного обеспечения, особенно backend-технологии и разработка игр. Вне учёбы я увлекаюсь футболом и видеоиграми.',
        focusLabel: 'Академический и инженерный фокус',
        focusText: 'Курс программной инженерии, backend-архитектура, full-stack-приложения и разработка игр.'
      },
      education: {
        title: 'Образование',
        universityLabel: 'Университет',
        universityValue: 'Казахстанско-Британский технический университет (КБТУ)',
        majorLabel: 'Специальность и курс',
        majorValue: 'Информационные системы · Студент третьего курса',
        schoolLabel: 'Предыдущая школа',
        schoolValue: 'Лицей № 39 имени Ходжикова',
        coursesLabel: 'Пройденные курсы',
        coursesValue: 'Программная инженерия'
      },
      skills: {
        title: 'Технические навыки',
        subtitle:
          'Языки программирования, направления разработки и пройденная учебная дисциплина.',
        catLanguages: 'Языки программирования',
        langPython: 'Python',
        langJava: 'Java',
        langCpp: 'C++',
        catFocus: 'Профессиональные интересы',
        focusBackend: 'Backend-разработка',
        focusFullstack: 'Full-Stack-разработка',
        focusGamedev: 'Разработка игр',
        catCoursework: 'Учебная подготовка',
        courseSe: 'Программная инженерия'
      },
      projects: {
        title: 'Избранные проекты',
        subtitle:
          'Личные и студенческие разработки в области коммуникационных платформ и автоматизации уведомлений.',
        card1Title: 'Scrawl',
        card1Desc:
          'Платформа для общения и обмена сообщениями в формате социальной сети, вдохновлённая Threads и созданная для взаимодействия студентов КБТУ.',
        card1Tag: 'Веб-приложение · Социальная платформа',
        card2Title: 'Telegram Notification Bot',
        card2Desc:
          'Telegram-бот для автоматической доставки важных уведомлений с электронной почты и других платформ, помогающий оставаться в курсе событий без постоянной проверки разных сервисов.',
        card2Tag: 'Автоматизация · Telegram-бот',
        githubCardTitle: 'Код и репозитории на GitHub',
        githubCardDesc:
          'Открытые репозитории и учебные работы доступны в моём профиле GitHub.',
        githubCardAction: 'Открыть github.com/impflaus'
      },
      achievements: {
        title: 'Достижения',
        item1Title: 'Разработка веб-приложений',
        item1Desc: 'Опыт разработки социальной сети и платформы для обмена сообщениями Scrawl.',
        item2Title: 'Автоматизация уведомлений',
        item2Desc: 'Разработка Telegram-бота для доставки важных уведомлений.'
      },
      hobbies: {
        title: 'Хобби и интересы',
        summary: 'В свободное от учёбы время увлекаюсь футболом, видеоиграми и разработкой игр.',
        itemFootball: 'Футбол',
        itemGames: 'Видеоигры',
        itemGamedev: 'Разработка игр'
      },
      gallery: {
        title: 'Вне кода',
        subtitle: 'Личные моменты вне университетской учёбы и разработки программного обеспечения.',
        regionLabel: 'Персональная фотогалерея',
        photo1Alt: 'Даурен с членами семьи на торжестве',
        photo2Alt: 'Даурен со спутником на улице вечером',
        photo3Alt: 'Даурен на фоне закатного неба',
        photoFallback: 'Личная фотография недоступна'
      },
      goals: {
        title: 'Карьерные цели',
        summary:
          'Стремлюсь развиваться в сфере программной инженерии по направлениям backend-разработки, full-stack-разработки и разработки игр.',
        goalBackend: 'Backend-разработка',
        goalFullstack: 'Full-Stack-разработка',
        goalGamedev: 'Разработка игр',
        trajectoryAlt: 'Минималистичный график роста, символизирующий карьерное развитие'
      },
      contact: {
        title: 'Контакты',
        subtitle:
          'На сайте отсутствуют формы сбора данных и скрипты аналитики. Связаться со мной можно через публичный профиль GitHub:',
        githubLabel: 'Профиль GitHub',
        githubHandle: '@impflaus',
        githubButton: 'Перейти на GitHub'
      },
      privacy: {
        title: 'Заявление о конфиденциальности',
        body:
          'Данное портфолио является статическим сайтом без серверной части, базы данных, аутентификации, аналитики и сбора персональных данных посетителей на уровне приложения. В браузере через localStorage (при его доступности) сохраняется только выбранный язык интерфейса (en, ru или kk), а при отключённом хранилище сайт корректно продолжает работу. Внешние ссылки на GitHub ведут на стороннюю платформу с собственной политикой конфиденциальности. Студенческие ID, оценки, домашние адреса и номера телефонов не публикуются.'
      },
      footer: {
        copyright: '© 2026 Даурен Казтай. Портфолио студента КБТУ.',
        hostingNote: 'Статический HTML5 / CSS3 / JS · Без отслеживания'
      }
    },

    kk: {
      meta: {
        title: 'Дәурен Қазтай — ҚБТУ студентінің портфолиосы',
        description:
          'ҚБТУ-дың «Ақпараттық жүйелер» мамандығының 3-курс студенті Дәурен Қазтайдың жеке портфолиосы. Білімі, дағдылары, жобалары, жетістіктері, қызығушылықтары және мансап мақсаттары.'
      },
      ui: {
        skipToContent: 'Негізгі мазмұнға өту',
        backToTop: 'Жоғарыға',
        brandMarkAlt: 'Дәурен Қазтай монограммасы',
        dismissNotice: 'Жабу'
      },
      validation: {
        unsupportedLanguage:
          'Сұралған тіл кодына қолдау көрсетілмейді. Портфолио қолжетімді тілдердің бірінде көрсетіледі.',
        storageUnavailable:
          'Браузер жады қолжетімсіз болғандықтан, таңдалған тіл тек осы сессияда сақталады.',
        languageChanged: 'Тіл қазақ тіліне ауыстырылды.'
      },
      nav: {
        brandRole: 'ҚБТУ · Ақпараттық жүйелер',
        primaryLabel: 'Негізгі навигация',
        mobileLabel: 'Мобильді навигация',
        home: 'Басты',
        about: 'Мен туралы',
        education: 'Білім',
        skills: 'Дағдылар',
        projects: 'Жобалар',
        achievements: 'Жетістіктер',
        hobbies: 'Хобби',
        gallery: 'Галерея',
        goals: 'Мақсаттар',
        contact: 'Байланыс',
        privacy: 'Құпиялылық',
        langLabel: 'Тіл',
        menuOpen: 'Навигация мәзірін ашу',
        menuClose: 'Навигация мәзірін жабу'
      },
      hero: {
        eyebrow: 'Қазақ-Британ техникалық университеті (ҚБТУ)',
        name: 'Дәурен Қазтай',
        subtitle:
          'ҚБТУ-дың «Ақпараттық жүйелер» мамандығының үшінші курс студенті. Backend әзірлеу, full-stack әзірлеу және ойын әзірлеу бағыттарына қызығамын.',
        ctaProjects: 'Жобаларды көру',
        ctaGithub: 'GitHub (@impflaus)',
        overviewLabel: 'Профильге шолу',
        portraitLabel: 'Портрет',
        portraitAlt: 'Дәурен Қазтайдың портреттік фотосуреті',
        portraitFallback: 'Жеке портрет қолжетімсіз',
        statusBadge: '3 курс · АЖ',
        metaUniversityLabel: 'Университет',
        metaUniversityValue: 'ҚБТУ',
        metaMajorLabel: 'Мамандық және курс',
        metaMajorValue: 'Ақпараттық жүйелер · 3-курс студенті'
      },
      about: {
        title: 'Мен туралы',
        body:
          'Мен ҚБТУ-дың «Ақпараттық жүйелер» мамандығының үшінші курс студентімін. Бағдарламалық жасақтама әзірлеуге, әсіресе backend технологиялары мен ойын әзірлеуге қызығамын. Оқудан тыс уақытта футбол мен видеоойындарды ұнатамын.',
        focusLabel: 'Оқу және инженерлік бағыт',
        focusText: 'Бағдарламалық инженерия пәні, backend архитектурасы, full-stack қосымшалар және ойын әзірлеу.'
      },
      education: {
        title: 'Білім',
        universityLabel: 'Университет',
        universityValue: 'Қазақ-Британ техникалық университеті (ҚБТУ)',
        majorLabel: 'Мамандық және курс',
        majorValue: 'Ақпараттық жүйелер · Үшінші курс студенті',
        schoolLabel: 'Алдыңғы мектеп',
        schoolValue: 'Ходжиков атындағы № 39 лицей',
        coursesLabel: 'Аяқталған пәндер',
        coursesValue: 'Бағдарламалық инженерия'
      },
      skills: {
        title: 'Техникалық дағдылар',
        subtitle:
          'Бағдарламалау тілдері, әзірлеу бағыттары және аяқталған академиялық пән.',
        catLanguages: 'Бағдарламалау тілдері',
        langPython: 'Python',
        langJava: 'Java',
        langCpp: 'C++',
        catFocus: 'Кәсіби бағыттар',
        focusBackend: 'Backend әзірлеу',
        focusFullstack: 'Full-Stack әзірлеу',
        focusGamedev: 'Ойын әзірлеу',
        catCoursework: 'Академиялық даярлық',
        courseSe: 'Бағдарламалық инженерия'
      },
      projects: {
        title: 'Таңдаулы жобалар',
        subtitle:
          'Байланыс платформалары мен хабарландыруларды автоматтандыруға бағытталған жеке және студенттік жобалар.',
        card1Title: 'Scrawl',
        card1Desc:
          'Threads желісінен шабыт алған, ҚБТУ студенттерінің өзара қарым-қатынасы мен хабар алмасуына арналған әлеуметтік желі және мессенджер платформасы.',
        card1Tag: 'Веб-қосымша · Әлеуметтік платформа',
        card2Title: 'Telegram Notification Bot',
        card2Desc:
          'Электрондық пошта мен басқа да платформалардан маңызды хабарландыруларды автоматты түрде жеткізіп, бірнеше сервисті үнемі тексермей-ақ хабардар болуға көмектесетін Telegram-бот.',
        card2Tag: 'Автоматтандыру · Telegram-бот',
        githubCardTitle: 'GitHub-тағы кодты қарау',
        githubCardDesc:
          'Ашық репозиторийлер мен оқу жобалары менің GitHub профилімде орналасқан.',
        githubCardAction: 'github.com/impflaus бетіне өту'
      },
      achievements: {
        title: 'Жетістіктер',
        item1Title: 'Веб-қосымшалар әзірлеу',
        item1Desc: 'Әлеуметтік желі және хабар алмасу платформасы Scrawl-ды әзірлеу тәжірибесі.',
        item2Title: 'Хабарландыруларды автоматтандыру',
        item2Desc: 'Маңызды хабарландыруларды жеткізуге арналған Telegram-ботты әзірлеу.'
      },
      hobbies: {
        title: 'Қызығушылықтар мен хобби',
        summary: 'Университеттен тыс уақытта футбол ойнап, видеоойындар мен ойын әзірлеуге қызығамын.',
        itemFootball: 'Футбол',
        itemGames: 'Видеоойындар',
        itemGamedev: 'Ойын әзірлеу'
      },
      gallery: {
        title: 'Кодтан тыс',
        subtitle: 'Университеттегі оқу мен бағдарламалаудан тыс жеке сәттер.',
        regionLabel: 'Жеке фотогалерея',
        photo1Alt: 'Дәурен отбасы мүшелерімен мерекеде',
        photo2Alt: 'Дәурен серігімен кешкі серуенде',
        photo3Alt: 'Дәурен күн батып бара жатқан аспан аясында',
        photoFallback: 'Жеке фотосурет қолжетімсіз'
      },
      goals: {
        title: 'Болашақ мансап мақсаттары',
        summary:
          'Backend әзірлеу, full-stack әзірлеу және ойын әзірлеу бағыттары бойынша бағдарламалық инженер ретінде дамуды мақсат етемін.',
        goalBackend: 'Backend әзірлеу',
        goalFullstack: 'Full-Stack әзірлеу',
        goalGamedev: 'Ойын әзірлеу',
        trajectoryAlt: 'Болашақ мансаптық өсуді бейнелейтін минималистік өрлеу сызбасы'
      },
      contact: {
        title: 'Байланыс',
        subtitle:
          'Бұл сайтта жеке деректерді жинайтын формалар мен бақылау скрипттері жоқ. Менімен ашық GitHub профилі арқылы байланысуға болады:',
        githubLabel: 'GitHub профилі',
        githubHandle: '@impflaus',
        githubButton: 'GitHub-ты ашу'
      },
      privacy: {
        title: 'Құпиялылық туралы мәлімдеме',
        body:
          'Бұл портфолио серверсіз, дерекқорсыз, аутентификациясыз, аналитикасыз және қосымша деңгейінде келушілердің деректерін жинаусыз жұмыс істейтін статикалық веб-сайт. Браузерде localStorage қолжетімді болған жағдайда тек таңдалған тіл (en, ru немесе kk) сақталады, ал жад өшірулі болса сайт кідіріссіз жұмысын жалғастырады. GitHub сілтемелері өз құпиялылық саясаты бар сыртқы платформаға апарады. Студенттік ID, бағалар, мекенжайлар және телефон нөмірлері жарияланбайды.'
      },
      footer: {
        copyright: '© 2026 Дәурен Қазтай. ҚБТУ студентінің портфолиосы.',
        hostingNote: 'Статикалық HTML5 / CSS3 / JS · Бақылаусыз'
      }
    }
  };

  global.PORTFOLIO_TRANSLATIONS = PORTFOLIO_TRANSLATIONS;
})(window);
