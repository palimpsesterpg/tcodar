const q = (selector, root = document) => root.querySelector(selector);
const qq = (selector, root = document) => [...root.querySelectorAll(selector)];
const sep = () => document.createElement('sep');

const onReady = fn =>
    document.readyState === 'loading' ?
    document.addEventListener('DOMContentLoaded', fn) :
    fn();

const getCharacters = () => (typeof CHARACTERS !== 'undefined' && CHARACTERS) || {};
const getFamilies = () => (typeof FAMILIES !== 'undefined' && FAMILIES) || {};

const user = (typeof _userdata !== 'undefined' && _userdata) || {};

const adminsIds = [1, 2, 3];
const camIds = [2];
const leaIds = [3];

const hasId = ids => (id = user.user_id) => ids.includes(Number(id));

const isAdmin = hasId(adminsIds);
const isCam = hasId(camIds);
const isLea = hasId(leaIds);

const classes = {
    ...Object.fromEntries(adminsIds.map(id => [`u${id}`, 'founder'])),
    ...Object.fromEntries(camIds.map(id => [`u${id}`, 'cam'])),
    ...Object.fromEntries(leaIds.map(id => [`u${id}`, 'lea'])),
};

const CLOCK_LOCALE = 'fr-FR';
const COPY_RESET_DELAY = 5000;
const EDITOR_DELAY = 500;
const SUB_TITLE = 'the curses of diamonds and rings';
const OVERVIEW_TITLE = "Ouvrir l'aperçu";
const SCHEMES = ['light', 'dark'];

const NAME_PATTERN = /^\s*(\S+)\s+(\S[\s\S]*)$/;
const FIELD_TEXT = /^([\s()[\]{}«»"“”]*)([\s\S]*?)([\s()[\]{}«»"“”]*)$/;
const PROFILE_PATH = /^\/u(\d+)$/;
const FORUM_PATH = /^\/f(\d+)/;
const WARNINGS_RAW = /\[warnings\]([\s\S]*?)\[\/warnings\]\s*/i;
const WARNINGS_HTML = /\[warnings\]([\s\S]*?)\[\/warnings\]\s*(<br\s*\/?>)?/i;

const PSEUDO_SELECTOR = '.member-pseudo, .profile-pseudo, #newest-user .usr_grp_clr, .notiffi_head_pseudo';
const GROUP_TARGETS = '.member, .forumrow, .post, .profile, .tooltip-content, .relation';

const TAB_FIELDS = {
    faces: 'face,pseudo',
    jobs: 'job,pseudo',
    addresses: 'address,pseudo',
    players: 'player[0],pseudo',
};

const TAB_PROFILE = {
    'profile-details': 'field_id-6, field_id-13, field_id-8, field_id-9',
    'profile-second-avatar': 'field_id7',
    'character-details': 'field_id2, field_id-5, field_id-12, field_id-2',
    '.tab-content[data-tab="profile-player"] > div:nth-of-type(2)': 'field_id-11, field_id-20, field_id18',
    'player-details': 'field_id14, field_id12, field_id1',
    'profile-quote': 'field_id22',
    'profile-family': 'field_id24',
    '.tab-content[data-tab="profile-extra"]': 'field_id19',
    '.tab-content[data-tab="profile-roleplay"] > div:nth-of-type(2)': 'field_id8, field_id9, field_id10, field_id23',
    '.profile-moodboard': 'field_id11',
    '.post-header': 'label_celebrite, label_pseudo',
    '.post-profile': 'label_icon, label_gif',
    '.tab-content[data-tab="post-profile-settings"]': 'label_presence, label_credits, label_comptes, label_habitudes, label_themes-abordes, label_rps',
    '.tab-content[data-tab="post-profile-aesthetic"]': 'label_aes',
};

const FAMILY_FIELDS = ['num', 'name', 'country', 'domaine', 'crime', 'fortune'];
const FAMILY_FIELDS_HIDDEN = ['rank', 'city1', 'city2', 'ethnies', 'color', 'played'];

const OVERVIEW_FIELDS = [
    ['face', 'Célébrité'],
    ['player', 'Joueur.euse'],
    ['dateOfBirth', '01.01.1990', 'age-perso'],
    ['status', 'Statut amoureux'],
];

const ICONS = [{
        selector: '.copyright a',
        icon: 'fi fi-ts-crown'
    },
    {
        selector: 'a[href="#top"]',
        icon: 'fi fi-ts-angle-up'
    },
    {
        selector: 'a[href="#bottom"]',
        icon: 'fi fi-ts-angle-down'
    },
    {
        selector: 'img[src*="modernbb/arrow_right.png"]',
        icon: 'fi fi-ts-angle-right',
        replace: true
    },
    {
        selector: 'img[src*="modernbb/arrow_left.png"]',
        icon: 'fi fi-ts-angle-left',
        replace: true
    },
    {
        selector: 'a.last-post-icon',
        icon: 'fi fi-ts-sparkles'
    },
    {
        selector: 'img[src*="modernbb/icon_topic_latest.png"]',
        icon: 'fi fi-ts-sparkles',
        replace: true
    },
    {
        selector: 'img[src*="modernbb/icon_topic_newest.png"]',
        icon: 'fi fi-ts-sparkles',
        replace: true
    },
    {
        selector: 'img[src*="modernbb/topic_unread.png"]',
        icon: 'fi fi-ts-money-wings',
        replace: true
    },
    {
        selector: 'img[src*="modernbb/topic_read.png"]',
        icon: 'fi fi-ts-money-bill-wave',
        replace: true
    },
    {
        selector: '.topic-participate img',
        icon: 'fi fi-ts-galaxy-star',
        replace: true
    },
    {
        selector: '#i_icon_profile, .i_icon_profile',
        icon: 'fi fi-ts-user',
        replace: true
    },
    {
        selector: '.memberlistmp img, .i_icon_pm, #i_icon_pm',
        icon: 'fi fi-ts-envelope',
        replace: true
    },
    {
        selector: '#i_icon_quote',
        icon: 'fi fi-ts-quote-right',
        replace: true
    },
    {
        selector: '#i_icon_edit',
        icon: 'fi fi-ts-pen-nib',
        replace: true
    },
    {
        selector: 'img[src*="folder_new.gif"]',
        icon: 'fi fi-ts-exclamation',
        replace: true
    },
    {
        selector: 'img[src*="icon_contact_www.png"]',
        icon: 'fi fi-ts-info-guide',
        replace: true
    },
    {
        selector: 'img[src*="icon_contact_fb.png"]',
        icon: 'fi fi-ts-file-user',
        replace: true
    },
    {
        selector: 'img[src*="icon_contact_pinterest.png"]',
        icon: 'fi fi-ts-images',
        replace: true
    },
    {
        selector: '.topic-admin a[href*="/modcp?mode=delete"] img',
        icon: 'fi fi-ts-trash',
        replace: true
    },
    {
        selector: '.topic-admin a[href*="/modcp?mode=move"] img',
        icon: 'fi fi-ts-expand-arrows-alt',
        replace: true
    },
    {
        selector: '.topic-admin a[href*="/modcp?mode=lock"] img',
        icon: 'fi fi-ts-lock',
        replace: true
    },
    {
        selector: '.topic-admin a[href*="/modcp?mode=unlock"] img',
        icon: 'fi fi-ts-lock-open-alt',
        replace: true
    },
    {
        selector: '.topic-admin a[href*="/modcp?mode=split"] img',
        icon: 'fi fi-ts-split',
        replace: true
    },
    {
        selector: '.topic-admin a[href*="/merge"] img',
        icon: 'fi fi-ts-code-merge',
        replace: true
    },
];

const COPY_ICONS = {
    copy: '<i class="fi fi-ts-clipboard"></i>',
    copied: '<i class="fi fi-ts-clipboard-check"></i>',
};

const EDITOR_ICONS = {
    'sceditor-button-bold': '<i class="fi fi-ts-bold"></i>',
    'sceditor-button-italic': '<i class="fi fi-ts-italic"></i>',
    'sceditor-button-underline': '<i class="fi fi-ts-underline"></i>',
    'sceditor-button-strike': '<i class="fi fi-ts-strikethrough"></i>',
    'sceditor-button-left': '<i class="fi fi-ts-align-left"></i>',
    'sceditor-button-center': '<i class="fi fi-ts-align-center"></i>',
    'sceditor-button-right': '<i class="fi fi-ts-align-right"></i>',
    'sceditor-button-justify': '<i class="fi fi-ts-align-justify"></i>',
    'sceditor-button-quote': '<i class="fi fi-ts-quote-right"></i>',
    'sceditor-button-code': '<i class="fi fi-ts-code-simple"></i>',
    'sceditor-button-faspoiler': '<i class="fi fi-ts-eye-crossed"></i>',
    'sceditor-button-fahide': '<i class="fi fi-ts-low-vision"></i>',
    'sceditor-button-image': '<i class="fi fi-ts-images"></i>',
    'sceditor-button-link': '<i class="fi fi-ts-link"></i>',
    'sceditor-button-translate': '<i class="fi fi-ts-france-country-code"></i>',
    'sceditor-button-headers': '<i class="fi fi-ts-heading"></i>',
    'sceditor-button-size': '<i class="fi fi-ts-text-size"></i>',
    'sceditor-button-color': '<i class="fi fi-ts-palette"></i>',
    'sceditor-button-font': '<i class="fi fi-ts-text"></i>',
    'sceditor-button-mention': '<i class="fi fi-ts-at"></i>',
    'sceditor-button-emoticon': '<i class="fi fi-ts-face-smile-upside-down" style="transform:rotate(180deg)"></i>',
    'sceditor-button-date': '<i class="fi fi-ts-calendar"></i>',
    'sceditor-button-time': '<i class="fi fi-ts-clock"></i>',
    'sceditor-button-bulletlist': '<i class="fi fi-ts-list"></i>',
    'sceditor-button-orderedlist': '<i class="fi fi-ts-list-check"></i>',
    'sceditor-button-pastetext': '<i class="fi fi-ts-clipboard"></i>',
    'sceditor-button-more': '<i class="fi fi-ts-menu-dots"></i>',
    'sceditor-button-horizontalrule': '<i class="fi fi-ts-minus"></i>',
    'sceditor-button-subscript': '<i class="fi fi-ts-subscript"></i>',
    'sceditor-button-superscript': '<i class="fi fi-ts-superscript"></i>',
    'sceditor-button-faupdown': '<i class="fi fi-ts-arrow-alt-up"></i>',
    'sceditor-button-fascroll': '<i class="fi fi-ts-arrow-alt-left"></i>',
    'sceditor-button-farand': '<i class="fi fi-ts-shuffle"></i>',
};

const REMOVED_EDITOR_BUTTONS = [
        'twemojifa',
        'source',
        'removeformat',
        'servimg',
        'embed',
        'youtube',
        'table',
    ]
    .map(name => `.sceditor-button-${name}`)
    .join(', ');

const ZODIAC_SIGNS = [
    'aquarius', 'aries', 'cancer', 'capricorn', 'gemini', 'leo',
    'libra', 'pisces', 'sagittarius', 'scorpio', 'taurus', 'virgo',
];

const TOPIC_LABELS = [
    ['default2', 'rp libre'],
    ['default3', 'rp solo'],
    ['default4', 'fiche terminée'],
    ['default5', 'délai dépassé'],
    ['default6', 'important'],
    ['default7', 'à archiver'],
    ['default8', 'rp terminé'],
    ['default9', 'analepse'],
    ['default10', 'prolepse'],
    ['default11', 'sms'],
    ['default14', 'appels'],
    ['default15', 'mails'],
    ['default32', 'lettres'],
    ['default16', 'pris'],
    ['default17', 'tenté'],
    ['default18', 'reservé'],
    ['default35', 'délai supplémentaire'],
];

const GROUP_COLORS = {
    '333333': 'group-2',
    '960018': 'group-3',
    'CD5700': 'group-4',
    'BF920D': 'group-5',
    '3F846F': 'group-6',
    '6050DC': 'group-7',
    '8E3FAB': 'group-8',
};

const DICE_RULES = {
    'caisse de communauté': {
        1: 'votre prêt immobilier vous rapporte = + 150 points',
        2: 'vous avez été élu président du CA = - 200 points',
        3: 'amende pour excès de vitesse = - 50 points',
        4: "frais d'hospitalisation = - 100 points",
        5: 'honoraires de consultation = + 25 points',
        6: 'votre assurance vie vous rapporte = + 100 points',
        7: 'remboursement des impôts sur le revenu = + 20 points',
        8: 'la vente de vos actions vous rapporte = + 50 points',
        9: 'votre caisse de vacances vous rapporte = + 100 points',
        10: 'frais de scolarité = - 50 points',
        11: 'erreur de la banque en votre faveur = + 200 points',
        12: "c'est votre anniversaire = + 10 points x nombre de comptes du forum",
        13: 'honoraires du médecin = - 50 points',
        14: 'vous héritez = + 100 points',
        15: 'vous avez gagné le deuxième prix du concours de beauté = + 10 points',
    },
    'chance': {
        1: 'compte supplémentaire à -50%',
        2: 'compte supplémentaire gratuit',
        3: "publicité d'un pré-lien sur la PA à -50%",
        4: "publicité d'un pré-lien sur la PA gratuite",
        5: "création d'un gif personnalisé à -50%",
        6: "création d'un gif personnalisé gratuite",
        7: 'réservation de la célébrité de votre pré-lien à -50%',
        8: 'réservation de la célébrité de votre pré-lien gratuite',
        9: 'réservation de la célébrité de votre prochain compte à -50%',
        10: 'réservation de la célébrité de votre prochain compte gratuite',
        11: "création d'un rang personnalisé à -50%",
        12: "création d'un rang personnalisé gratuite",
        13: "création d'un lieu à -50%",
        14: "création d'un lieu gratuite",
        15: 'rejouez immédiatement (relancez le dé)',
        16: "échangez une de vos récompenses contre celle d'un autre joueur",
        17: 'votre prochain achat est à -25%',
    },
};

const DICE_DEFAULT = 'Aucun résultat';

const SEASON_BY_MONTH = [
    'winter', 'winter', 'spring', 'spring', 'spring', 'summer',
    'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter',
];

const SEASON_LABELS = {
    winter: 'hiver',
    spring: 'printemps',
    summer: 'été',
    autumn: 'automne',
};

const CLIMATES = {
    london: {
        winter: [3, 8],
        spring: [6, 15],
        summer: [13, 23],
        autumn: [7, 16]
    },
    sydney: {
        winter: [8, 17],
        spring: [13, 23],
        summer: [19, 26],
        autumn: [14, 23]
    },
    rio: {
        winter: [18, 26],
        spring: [20, 27],
        summer: [23, 30],
        autumn: [21, 29]
    },
    singapore: {
        winter: [24, 30],
        spring: [25, 32],
        summer: [25, 31],
        autumn: [25, 31]
    },
    marrakech: {
        winter: [6, 19],
        spring: [12, 26],
        summer: [20, 36],
        autumn: [14, 28]
    },
    newyork: {
        winter: [-3, 4],
        spring: [6, 16],
        summer: [20, 29],
        autumn: [9, 18]
    },
};

const FORUM_TAB_CLASSES = {
    'forum-admin': ['c1', 'c11'],
    'forum-off': ['c2', 'c9'],
    'forum-loc': ['c3', 'c4', 'c5', 'c6', 'c7', 'c10', 'c13'],
    'forum-media': ['c8'],
    'forum-archives': ['c12'],
};

const FORUM_LINK_ICONS = {
    '/f82-sms': 'fi fi-ss-message-sms',
    '/f83-appels': 'fi fi-ss-phone-call',
    '/f84-mails': 'fi fi-ss-envelope',
    '/f85-whatsapp': 'fi fi-brands-whatsapp',
    '/f86-raya': 'fi fi-ss-heart-partner-handshake',
    '/f87-instagram': 'fi fi-brands-instagram',
    '/f88-linkedin': 'fi fi-brands-linkedin',
};

const clockFormatters = new Map();
const monthFormatters = new Map();
const docCache = new Map();

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const CACHE_PREFIX = 'cache:';
const slugCache = new Map();

const fieldSpan = f => `<span data-field="${f}"></span>`;

const SEPARATED_AFTER = [
    '.fc-pres-pseudo prenom',
    '.fc-second-title-main',
    '.timeline-date',
    '.page-filters',
    '#privmsgs-menu div:not(:last-of-type)',
];

const CHARACTER_KEYS = [
    ['.member', '.member-pseudo'],
    ['.post', '.post-profile-name'],
    ['.profile', '.profile-pseudo'],
];

const createEl = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
};

const createDiv = (className, text) => createEl('div', className, text);
const strongEl = text => createEl('strong', '', text);

const once = (el, key) => {
    if (el.dataset[key]) return false;
    el.dataset[key] = 'done';
    return true;
};

const own = (system, selector) =>
    qq(selector, system).filter(
        el => el.parentElement?.closest('.tabsystem, .tabinline') === system
    );

const toCharacterKey = name =>
    name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((w, i) => (i === 0 ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1).toLowerCase()))
    .join('');

const getLinkName = link => {
    const parts = qq('.prenom, .nom', link);
    return (parts.length ? parts.map(part => part.textContent) : [link.textContent]).join(' ');
};

const getEditor = textarea =>
    (textarea &&
        (window.sceditor?.instance?.(textarea) ??
            window.jQuery?.(textarea).sceditor?.('instance'))) ||
    null;

const editHtml = (selector, ...replacers) =>
    qq(selector).forEach(el => {
        el.innerHTML = replacers.reduce(
            (html, [pattern, value]) => html.replace(pattern, value),
            el.innerHTML
        );
    });

const editText = (selector, pattern, value) =>
    qq(selector).forEach(el => {
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            node.nodeValue = node.nodeValue.replace(pattern, value);
        }
    });

const isMention = el => Boolean(el.closest('.mentiontag'));
const hasMentionNear = el =>
    isMention(el) || Boolean(el.parentElement?.querySelector(':scope > .mentiontag'));

const isProfileLink = link =>
    link.origin === location.origin && PROFILE_PATH.test(link.pathname);

const getForumId = href =>
    Number(new URL(href, location.origin).pathname.match(FORUM_PATH)?.[1]) || null;

const systemScheme = () =>
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

const savedScheme = () => {
    try {
        const saved = localStorage.getItem('color-scheme');
        return SCHEMES.includes(saved) ? saved : null;
    } catch {
        return null;
    }
};

function slugify(text) {
    if (!slugCache.has(text)) {
        slugCache.set(
            text,
            text
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/\s+/g, '-')
            .replace(/[^a-z0-9-]/g, '')
            .replace(/^-+|-+$/g, '')
        );
    }
    return slugCache.get(text);
}

function resolveValue(field, data, index) {
    const m = field.match(/^(\w+)\[(\d+(?:\s*,\s*\d+)*)\]$/);
    if (m) {
        const arr = data[m[1]];
        if (!Array.isArray(arr)) return arr;

        const indexes = m[2].split(',').map(Number);
        if (indexes.length === 1) return arr[indexes[0]];

        const values = indexes.map(i => arr[i]).filter(value => value != null);
        return values.length ? values : undefined;
    }

    const value = data[field];

    if (Array.isArray(value) && index !== undefined && index !== '') {
        return value[Number(index)];
    }
    return value;
}

function getFormatter(cache, options, timeZone) {
    if (!cache.has(timeZone)) {
        let formatter;
        try {
            formatter = new Intl.DateTimeFormat(CLOCK_LOCALE, {
                ...options,
                timeZone
            });
        } catch {
            formatter = new Intl.DateTimeFormat(CLOCK_LOCALE, options);
        }
        cache.set(timeZone, formatter);
    }
    return cache.get(timeZone);
}

const getClockFormatter = timeZone =>
    getFormatter(clockFormatters, {
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
    }, timeZone);

const getMonthFormatter = timeZone =>
    getFormatter(monthFormatters, {
        month: 'numeric'
    }, timeZone);

function getSeason(now, timeZone, hemisphere) {
    const month = Number(getMonthFormatter(timeZone).format(now)) - 1;
    return SEASON_BY_MONTH[hemisphere === 'south' ? (month + 6) % 12 : month];
}

function getAge(birthDate) {
    const [day, month, year] = birthDate.split('.').map(Number);
    if (!day || !month || !year) return null;

    const today = new Date();
    const monthNow = today.getMonth() + 1;
    const birthdayPassed = monthNow > month || (monthNow === month && today.getDate() >= day);

    return today.getFullYear() - year - (birthdayPassed ? 0 : 1);
}

async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        return false;
    }
}

function fetchDoc(href) {
    const url = new URL(href, location.href).href;

    if (!docCache.has(url)) {
        docCache.set(
            url,
            fetch(url)
            .then(response => {
                if (!response.ok) throw new Error(response.status);
                return response.text();
            })
            .then(html => new DOMParser().parseFromString(html, 'text/html'))
            .catch(() => {
                docCache.delete(url);
                return null;
            })
        );
    }
    return docCache.get(url);
}

function readCache(key, ttl) {
    try {
        const entry = JSON.parse(localStorage.getItem(CACHE_PREFIX + key));
        if (!entry) return null;

        const maxAge = typeof ttl === 'function' ? ttl(entry.value) : ttl;
        return Date.now() - entry.time < maxAge ? entry : null;
    } catch {
        return null;
    }
}

function writeCache(key, value) {
    try {
        localStorage.setItem(CACHE_PREFIX + key, JSON.stringify({
            time: Date.now(),
            value
        }));
    } catch {}
}

async function cached(key, ttl, load) {
    const hit = readCache(key, ttl);
    if (hit) return hit.value;

    const value = await load();
    if (value !== null && value !== undefined) writeCache(key, value);
    return value;
}

function highlight() {
    for (const [id, cls] of Object.entries(classes)) {
        qq(`#${id}, .${id}, a[href="/${id}"]`).forEach(el => el.classList.add(cls));
    }
}

function removeAdBlock() {
    qq('div[style*="min-width: 728px"]').forEach(el => el.remove());
}

let LIGHT;

const parentBackground = el => {
    for (let p = el.parentElement; p; p = p.parentElement) {
        const color = getComputedStyle(p).backgroundColor;
        if (color !== 'rgba(0, 0, 0, 0)' && color !== 'transparent') return color;
    }
};

function fixFieldBackgrounds() {
    LIGHT ??= (() => {
        const probe = createDiv();
        probe.style.cssText = 'background-color:var(--light);display:none';
        document.body.append(probe);
        const color = getComputedStyle(probe).backgroundColor;
        probe.remove();
        return color;
    })();

    qq('input, select, textarea').forEach(el => {
        const bg = parentBackground(el) === LIGHT ? 'var(--dark-light)' : 'var(--light)';
        el.style.setProperty('background-color', bg);
    });
}

const OBSERVER_DELAY = 250;

function observeBody() {
    let timer = null;

    const run = () => {
        timer = null;
        highlight();
        removeAdBlock();
        markProfileLinks();
        enhanceEditors();
        fixFieldBackgrounds();
        replaceMentionAt();
        enhanceNotiffiHead();
        showPrivateMessageCount();
    };

    new MutationObserver(mutations => {
        if (timer || !mutations.some(mutation => mutation.addedNodes.length)) return;
        timer = setTimeout(run, OBSERVER_DELAY);
    }).observe(document.body, {
        childList: true,
        subtree: true
    });
}

function applyColorScheme() {
    document.documentElement.dataset.colorScheme = savedScheme() ?? systemScheme();
}

function initColorScheme() {
    const html = document.documentElement;
    const toggle = q('.color-scheme-toggle');

    const updateLabel = () => {
        if (!toggle) return;
        const next = html.dataset.colorScheme === 'dark' ? 'clair' : 'sombre';
        toggle.title = `Activer le mode ${next}`;
    };

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        if (savedScheme()) return;
        applyColorScheme();
        updateLabel();
    });

    toggle?.addEventListener('click', () => {
        const scheme = html.dataset.colorScheme === 'dark' ? 'light' : 'dark';
        html.dataset.colorScheme = scheme;
        try {
            localStorage.setItem('color-scheme', scheme);
        } catch {}
        updateLabel();
    });

    updateLabel();
}

function applyIcons(map, root = document) {
    map.forEach(({
        selector,
        icon,
        replace
    }) => {
        const html = `<i class="${icon}"></i>`;

        qq(selector, root).forEach(el => {
            if (replace) el.outerHTML = html;
            else el.innerHTML = html;
        });
    });
}

function replaceZodiacIcons() {
    ZODIAC_SIGNS.forEach(sign => {
        qq(`img[src*="icon_zodiac_${sign}_2.gif"]`).forEach(img => {
            img.replaceWith(createEl('i', `icon-tcodar-${sign}`));
        });
    });
}

function replaceTopicLabels() {
    TOPIC_LABELS.forEach(([gif, label]) => {
        qq(`.topic-icon[style*="${gif}.gif"]`).forEach(el => {
            el.removeAttribute('style');
            el.textContent = label;
        });

        qq(`img[src*="${gif}.gif"]`).forEach(img => img.replaceWith(label));
    });
}

function replaceEmojis() {
    qq('img.emojione').forEach(img => img.replaceWith(img.alt));
}

function removeSpacers() {
    qq('div[style*="height"]').forEach(el => {
        if (el.style.height === '3px' && !el.children.length && !el.textContent.trim()) {
            el.remove();
        }
    });
}

function replaceBreadcrumbSeparators() {
    qq('.topic-header-path').forEach(path => {
        [...path.childNodes]
        .filter(node => node.nodeType === Node.TEXT_NODE && node.nodeValue.includes('::'))
            .forEach(node => {
                const parts = node.nodeValue.split('\u00A0::\u00A0');
                if (parts.length < 2) return;

                node.replaceWith(...parts.flatMap((text, i) => (i ? [sep(), text] : [text])));
            });
    });
}

function unwrapTabs() {
    const list = q('#tabs ul');
    if (!list) return;

    list.parentElement.classList.add('registration-tabs');

    [...list.children].forEach(li => {
        if (li.tagName === 'LI') li.replaceWith(...li.childNodes);
    });
    list.replaceWith(...list.childNodes);
}

function formatFieldLabels() {
    qq('dt').forEach(dt => {
        if (dt.closest('.codebox') || !once(dt, 'formatted')) return;

        const label = q(':scope > label', dt) ?? dt;
        label.innerHTML = label.innerHTML
            .replace(/(?:&nbsp;|\s)+/g, ' ')
            .replace(/\s*:\s*$/, '')
            .replace(/\s*\*/, ' <required>*</required>')
            .trim();
    });
}

function simplifyImageFields() {
    qq('input[id$="_alternative"]').forEach(alternative => {
        const dd = alternative.closest('dd');
        if (!dd || !once(dd, 'simplified')) return;

        alternative.type = 'hidden';

        qq(':scope > br', dd).forEach(br => br.remove());

        [...dd.childNodes]
        .filter(node => node.nodeType === Node.TEXT_NODE && /Adresse de l.image|Texte alternatif/i.test(node.nodeValue))
            .forEach(node => node.remove());
    });
}

function initProfileLabels() {
    qq('.post .post-profile-field').forEach(field => {
        const label = q('.label', field);
        if (!label) return;

        const text = label.textContent.replace(/:\s*$/, '').trim();
        label.textContent = text;
        field.id = `label_${slugify(text)}`;
    });
}

function applyOtherLabels() {
    qq('[id^="field_id"], [id^="label"]').forEach(field => {
        const other = q('otherlbl', field);
        const label = q('.profile-field-label, .label', field);
        if (!other || !label) return;

        label.textContent = other.textContent.trim();
        other.remove();
    });
}

function trimProfileLabels() {
    qq('.profile-field-label').forEach(label => {
        label.textContent = label.textContent.replace(/[\s*:]+$/, '');
    });
}

function markEmptyFields() {
    qq('[id^="field_id"]').forEach(field => {
        const content = q('.field_uneditable', field);
        if (!content) return;

        const empty = !content.textContent.replace(/[\s-]/g, '') && !q('img, svg, i', content);
        field.classList.toggle('empty', empty);
    });
}

function trimForumLinks() {
    editText('.forum-links', /,\s*/g, '');
}

function addContactSpans(root = document) {
    qq('.profile-contact a', root).forEach(link => {
        if (!q(':scope > span', link)) link.append(createEl('span'));
    });
}

function moveAdminLinks() {
    const target = q('#page-navbar div > a[href="#bottom"]');
    if (!target) return;

    target.before(...qq('a[href^="/admin/?"]'));
}

function addQueendomTab() {
    if (!isAdmin()) return;
    q('#categories .tabsystem-tabs.off')?.insertAdjacentHTML(
        'beforeend',
        '<div class="tab" data-tab="c11"><span>queendom</span></div>'
    );
}

function addUsernameToNotiffiButton() {
    const pseudo = q('#notiffi_button .notif_username');
    if (pseudo) pseudo.textContent = user.username ?? '';
}

function hideAdminTools() {
    if (isAdmin()) return;
    qq('.admin .post-sep-three, .admin .post-icons, .listings .post-icons').forEach(el => el.remove());
}

function removeEditorButtons() {
    qq(REMOVED_EDITOR_BUTTONS).forEach(el => el.remove());
}

function flattenEditorToolbars() {
    qq('.sceditor-toolbar .sceditor-group').forEach(group => {
        group.replaceWith(...group.children);
    });
}

function addTranslateButton() {
    qq('.sceditor-button-fahide').forEach(fahide => {
        if (fahide.nextElementSibling?.classList.contains('sceditor-button-translate')) return;

        const btn = createEl('a', 'sceditor-button sceditor-button-translate');
        btn.setAttribute('unselectable', 'on');
        btn.title = 'Traduire';
        btn.innerHTML = '<div unselectable="on"></div>';

        btn.addEventListener('click', () => {
            const container = fahide.closest('.sceditor-container');
            const textarea = container?.nextElementSibling?.matches('textarea') ?
                container.nextElementSibling :
                document.getElementById('text_editor_textarea');

            getEditor(textarea)?.insertText(
                '<span class="trad"><vo>texte en vo</vo><vf>texte en fr</vf></span>'
            );
        });

        fahide.after(btn);
    });
}

function applyEditorIcons() {
    Object.entries(EDITOR_ICONS).forEach(([cls, icon]) => {
        qq(`.${cls}`).forEach(el => {
            if (el.dataset.icon === cls) return;

            el.innerHTML = icon;
            el.style.background = 'none';
            el.dataset.icon = cls;
        });
    });
}

function enhanceEditors() {
    if (!q('.sceditor-toolbar')) return;

    removeEditorButtons();
    flattenEditorToolbars();
    addTranslateButton();
    applyEditorIcons();
}

function addWarningsInput() {
    const form = q('#quick_reply');
    if (!form) return;

    const insert = () => {
        const toolbar = q('.sceditor-toolbar', form);
        if (!toolbar) return false;
        if (q('#warnings_input', form)) return true;

        const input = createEl('input', 'inputbox');
        input.type = 'text';
        input.id = 'warnings_input';
        input.placeholder = 'avertissements de contenu';
        input.addEventListener('keydown', e => {
            if (e.key === 'Enter') e.preventDefault();
        });

        toolbar.after(input);
        return true;
    };

    if (insert()) return;

    const observer = new MutationObserver(() => {
        if (insert()) observer.disconnect();
    });
    observer.observe(form, {
        childList: true,
        subtree: true
    });
}

function initWarningsInput() {
    const form = document.forms.post;
    if (!form?.message) return;

    const legacy = qq('#postingbox dl').find(el =>
        q('dt label', el)?.textContent.trim().startsWith('WARNINGS')
    );
    const legacyInput = legacy && q('input', legacy);
    legacyInput?.removeAttribute('name');

    const getInput = () => q('#warnings_input') ?? legacyInput;
    const editor = () => getEditor(q('#text_editor_textarea'));
    const read = () => editor()?.val() ?? form.message.value;
    const write = value => {
        const instance = editor();
        if (instance) instance.val(value);
        else form.message.value = value;
    };

    setTimeout(() => {
        const input = getInput();
        const match = read().match(WARNINGS_RAW);
        if (!input || !match) return;

        input.value = match[1];
        write(read().replace(WARNINGS_RAW, ''));
    }, EDITOR_DELAY);

    form.addEventListener(
        'submit',
        () => {
            const input = getInput();
            if (!input) return;

            const warnings = input.value.trim();
            const message = read().replace(WARNINGS_RAW, '');
            write(warnings ? `[warnings]${warnings}[/warnings]\n${message}` : message);
        },
        true
    );
}

function initPostWarnings() {
    qq('.post').forEach(post => {
        if (post.dataset.warnings) return;

        const message = q('.post-body .message', post);
        const target = q('.post-icons .warnings', post);
        if (!message || !target) return;

        post.dataset.warnings = 'done';

        const match = message.innerHTML.match(WARNINGS_HTML);
        if (!match) {
            target.closest('div').style.display = 'none';
            return;
        }

        target.textContent = new DOMParser()
            .parseFromString(match[1], 'text/html')
            .body.textContent.trim();
        message.innerHTML = message.innerHTML.replace(WARNINGS_HTML, '');
    });
}

function initTabs() {
    qq('.tabsystem').forEach(system => {
        const tabs = own(system, '.tab');
        const contents = own(system, '.tab-content');

        const activate = tab => {
            if (!tab) return;
            tabs.forEach(t => t.classList.toggle('active', t === tab));
            contents.forEach(c => c.classList.toggle('active', c.dataset.tab === tab.dataset.tab));
        };

        tabs.forEach(tab => tab.addEventListener('click', () => activate(tab)));
        activate(tabs.find(t => t.classList.contains('active')) || tabs[0]);
    });
}

function initTabsInline() {
    qq('.tabinline').forEach(system => {
        const contents = own(system, '.tab-content');
        const prev = own(system, '.tab.prev')[0];
        const next = own(system, '.tab.next')[0];
        if (!prev || !next || !contents.length) return;

        let index = Math.max(0, contents.findIndex(c => c.classList.contains('active')));

        const activate = i => {
            index = (i + contents.length) % contents.length;
            contents.forEach((c, n) => c.classList.toggle('active', n === index));
        };

        prev.addEventListener('click', () => activate(index - 1));
        next.addEventListener('click', () => activate(index + 1));
        activate(index);
    });
}

function initHeaderNav() {
    const categories = q('#categories');
    if (!categories) return;

    qq('.header-tab').forEach(headerTab => {
        if (!headerTab.id) return;

        headerTab.addEventListener('click', () => {
            const key = CSS.escape(headerTab.id);
            q(`.tab[data-tab="${key}"]`, categories)?.click();
            q(`.category[data-tab="${key}"]`, categories)?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
        });
    });
}

function initCategoriesToggle() {
    const html = document.documentElement;
    const categories = q('#categories');

    html.dataset.tabsAlignement ??= 'tabs';

    const sync = () => {
        const tabs = html.dataset.tabsAlignement === 'tabs';

        categories?.classList.toggle('tabsystem', tabs);
        categories?.classList.toggle('notabs', !tabs);
    };

    qq('.tabs-alignement-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            html.dataset.tabsAlignement = html.dataset.tabsAlignement === 'tabs' ? 'notabs' : 'tabs';
            sync();
        });
    });

    sync();
}

function initBlockToggles() {
    document.addEventListener('click', e => {
        e.target.closest('.title-toggle')?.closest('.bloc-toggle')?.classList.toggle('open');
    });
}

function initAdminPanels() {
    const overlay = createDiv('admin-overlay');

    document.addEventListener('click', e => {
        if (e.target.closest('.admin-close')) {
            e.target.closest('.admin-modal')?.classList.remove('open');
            overlay.remove();
            return;
        }

        if (e.target.closest('.modal-content')) return;

        const modal = e.target.closest('.admin-modal');
        qq('.admin-modal.open').forEach(m => {
            if (m !== modal) m.classList.remove('open');
        });

        if (modal && q('.modal-content', modal)) {
            modal.classList.add('open');
            if (!overlay.isConnected) document.body.append(overlay);
        } else {
            overlay.remove();
        }
    });
}

function initContactReveal() {
    qq('.post').forEach(post => {
        const profile = q('.post-profile', post);
        const avatar = q('.post-profile-avatar', post);
        const contact = q('.post-profile-contact', post);
        if (!profile || !avatar || !contact) return;

        const targets = () => (post.matches('.mini, .compact, .sms') ? [profile] : [avatar, contact]);
        const set = visible => contact.classList.toggle('visible', visible);

        [profile, avatar, contact].forEach(el => {
            el.addEventListener('mouseenter', () => {
                if (targets().includes(el)) set(true);
            });

            el.addEventListener('mouseleave', event => {
                if (!targets().includes(el)) return;
                if (!targets().some(target => target.contains(event.relatedTarget))) set(false);
            });
        });
    });
}

function initClockWall() {
    const cities = qq('#page-home .seven .phseven-city')
        .map(city => ({
            city,
            hour: q('hour', city),
            min: q('min', city),
            season: q('season', city),
            tempMin: q('tempmin', city),
            tempMax: q('tempmax', city),
            timeZone: city.dataset.tz,
            hemisphere: city.dataset.hemisphere,
            climate: CLIMATES[city.dataset.climate],
        }))
        .filter(({
            hour,
            min
        }) => hour && min);

    if (!cities.length) return;

    const update = () => {
        const now = new Date();

        cities.forEach(({
            city,
            hour,
            min,
            season,
            tempMin,
            tempMax,
            timeZone,
            hemisphere,
            climate
        }) => {
            [hour.textContent, min.textContent] = getClockFormatter(timeZone).format(now).split(':');

            const current = getSeason(now, timeZone, hemisphere);
            if (city.dataset.season === current) return;

            city.dataset.season = current;
            if (season) season.textContent = SEASON_LABELS[current];

            const range = climate?.[current];
            if (tempMin && range) tempMin.textContent = `${range[0]}°`;
            if (tempMax && range) tempMax.textContent = `${range[1]}°`;
        });
    };

    const tick = () => {
        update();
        setTimeout(tick, MINUTE - (Date.now() % MINUTE) + 50);
    };

    tick();
}

function applyGroupClasses(container, sourceSelector = '[class*="group-"]') {
    if (!container) return;

    const source = q(sourceSelector, container);
    if (!source) return;

    const skip = container.matches('.boxlien') ?
        isMention(container) :
        isMention(container) || hasMentionNear(source);
    if (skip) return;

    const groupClasses = [...source.classList].filter(cls => cls.startsWith('group-'));
    if (groupClasses.length) container.classList.add(...groupClasses);
}

function observeGroupContainers() {
    new MutationObserver(mutations => {
        for (const {
                addedNodes
            }
            of mutations) {
            for (const node of addedNodes) {
                if (node.nodeType !== 1 || !node.classList.contains('tooltipster-base')) continue;
                applyGroupClasses(q('.tooltipster-content', node));
            }
        }
    }).observe(document.body, {
        childList: true
    });

    const panel = q('#notiffi_panel');
    if (!panel) return;

    new MutationObserver(mutations => {
        for (const {
                addedNodes
            }
            of mutations) {
            for (const node of addedNodes) {
                if (node.nodeType !== 1) continue;
                if (node.matches('.notification')) applyGroupClasses(node);
                qq('.notification', node).forEach(el => applyGroupClasses(el));
            }
        }
    }).observe(panel, {
        childList: true,
        subtree: true
    });
}

function initGroupClasses() {
    qq(GROUP_TARGETS).forEach(el => applyGroupClasses(el));
    qq('.topic').forEach(el => applyGroupClasses(el, '.topic-author [class*="group-"]'));

    observeGroupContainers();

    const color = String(user.groupcolor ?? '').replace('#', '').toUpperCase();
    const groupClass = GROUP_COLORS[color] ?? 'group-test';
    qq('.sceditor-container, #notiffi_panel').forEach(el => el.classList.add(groupClass));
}

function setFieldValue(el, field, value) {
    const textNodes = [...el.childNodes].filter(node => node.nodeType === Node.TEXT_NODE);

    if (field === 'img') {
        q(':scope > img', el)?.remove();
        textNodes.forEach(node => node.remove());

        if (value) {
            const img = createEl('img');
            img.src = value;
            el.prepend(img);
        }
        return;
    }

    const text = Array.isArray(value) ? value.join(', ') : String(value);

    for (const node of textNodes) {
        const [, before, content, after] = FIELD_TEXT.exec(node.textContent);
        if (!content) continue;

        node.textContent = before + text + after;
        return;
    }

    el.prepend(text);
}

function fillCard(root, data, index) {
    if (!root || !data) return;

    qq('[data-field]', root).forEach(el => {
        const field = el.dataset.field;
        const value = resolveValue(field, data, index);
        if (value === undefined || value === null) return;

        setFieldValue(el, field, value);
    });

    if (data.groupId != null && root.matches('.list-row, .item')) {
        root.classList.add(`group-${data.groupId}`);
    }

    if (root.hasAttribute('data-family')) {
        root.style.setProperty('--fam-base', data.color || '#333333');
        root.style.setProperty('--fam-name', JSON.stringify(String(data.name ?? 'Nom')));
        root.style.setProperty('--fam-icon', JSON.stringify(data.icon ?? '\uE049'));
        root.style.setProperty('--fam-id', JSON.stringify(String(data.id ?? 'null')));
    }

    const fam = String(data.id ?? '');
    qq('.tab-content[data-tab="tree"] .node', root).forEach((node, i) => {
        q(':scope > .node-num', node)?.remove();
        node.dataset.id = i + 1;
        node.insertAdjacentHTML('afterbegin', `<span class="node-num">${fam}${i + 1}.</span>`);
    });
}

function fillAllCards() {
    const families = getFamilies();
    const characters = getCharacters();

    qq('[data-family]')
        .filter(el => !el.matches('.fam-row.bloc-toggle'))
        .forEach(el => {
            const data = families[el.dataset.family];
            if (data) fillCard(el, {
                ...families.default,
                ...data
            });
        });

    qq('[data-character]').forEach(el => fillCard(el, characters[el.dataset.character]));
}

function buildRow(el) {
    const tab = el.closest('.tab-content')?.dataset.tab;
    const data = getCharacters()[el.dataset.character];
    if (!TAB_FIELDS[tab] || !data) return;

    el.innerHTML = TAB_FIELDS[tab].split(',').map(fieldSpan).join('');
    fillCard(el, data, el.dataset.index);
}

function buildFamilyRow(el) {
    el.innerHTML =
        `<div class="title-toggle">${FAMILY_FIELDS.map(fieldSpan).join('')}</div>` +
        `<div class="content-toggle">${FAMILY_FIELDS_HIDDEN.map(fieldSpan).join('')}</div>`;

    const families = getFamilies();
    const data = {
        ...families.default,
        ...families[el.dataset.family]
    };
    const [city1, city2] = Object.values(data.cities ?? {});

    fillCard(el, {
        ...data,
        city1,
        city2
    });
}

function setCharacterKeys() {
    CHARACTER_KEYS.forEach(([selector, nameSelector]) => {
        qq(selector).forEach(el => {
            const name = q(nameSelector, el)?.textContent.trim();
            if (name) el.dataset.character = toCharacterKey(name);
        });
    });
}

function addSeparators() {
    SEPARATED_AFTER.forEach(selector => qq(selector).forEach(el => el.after(sep())));
}

const buildRows = () => qq('.list-row[data-character]').forEach(buildRow);
const buildFamilyRows = () => qq('.fam-row.bloc-toggle[data-family]').forEach(buildFamilyRow);
const transformDiceMessages = () => qq('.message').forEach(transformDiceMessage);
const applyAllIcons = () => applyIcons(ICONS);

function splitPseudonyme(root = document) {
    qq(PSEUDO_SELECTOR, root).forEach(el => {
        if (q('.prenom', el)) return;

        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);

        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            const [, first, rest] = node.textContent.match(NAME_PATTERN) ?? [];
            if (!first) continue;

            node.replaceWith(createEl('span', 'prenom', first), ' ', createEl('span', 'nom', rest.trim()));
            return;
        }
    });
}

function linkPseudos() {
    const characters = getCharacters();

    qq('.list-row [data-field="pseudo"]').forEach(el => {
        if (q('a', el)) return;

        const data = characters[el.closest('.list-row')?.dataset.character];
        if (!data?.id) return;

        const a = createEl('a', '', el.textContent.trim());
        a.href = `/u${data.id}`;
        el.replaceChildren(a);
    });
}

function replaceMentionAt() {
    qq('.mentiontag').forEach(a => {
        if (!once(a, 'mention')) return;

        const first = a.firstChild;
        if (first?.nodeType === Node.TEXT_NODE) {
            first.nodeValue = first.nodeValue.replace(/^\s*@\s*/, '');
        }
        a.prepend(createEl('i', 'fi fi-ts-bookmark'));
    });
}

function sortListRows() {
    const groups = new Map();
    qq('.list-row').forEach(row => {
        const parent = row.parentElement;
        if (!groups.has(parent)) groups.set(parent, []);
        groups.get(parent).push(row);
    });

    const key = row => (q(':scope > span', row)?.textContent ?? '').trim();

    groups.forEach(rows => {
        const markers = rows.map(row => {
            const m = document.createComment('');
            row.replaceWith(m);
            return m;
        });

        const sorted = [...rows].sort((a, b) =>
            key(a).localeCompare(key(b), 'fr', {
                sensitivity: 'base'
            })
        );

        markers.forEach((m, i) => m.replaceWith(sorted[i]));
    });
}

function groupPlayers() {
    const parents = new Map();

    qq('.list-row[data-character]').forEach(row => {
        const name = q(':scope > [data-field^="player"]', row)?.textContent.trim().toLowerCase();
        if (!name) return;

        if (!parents.has(row.parentElement)) parents.set(row.parentElement, new Map());
        const groups = parents.get(row.parentElement);
        if (!groups.has(name)) groups.set(name, []);
        groups.get(name).push(row);
    });

    parents.forEach(groups => {
        groups.forEach(([first, ...others]) => {
            others.forEach(row => {
                qq(':scope > [data-field="pseudo"]', row).forEach(p => first.append(p));
                row.remove();
            });
        });
    });
}

function countToggleRows() {
    qq('.bloc-toggle').forEach(bloc => {
        const title = q('.list-row.title-toggle span', bloc);
        if (!title || q('count', title)) return;

        title.append(createEl('count', '', qq('.content-toggle .list-row', bloc).length));
    });
}

function formatMemberPosts() {
    qq('.member-posts').forEach(el => {
        if (el.dataset.formatted) return;

        const value = parseFloat(el.textContent.replace(/[^\d.]/g, ''));
        if (Number.isNaN(value)) return;

        el.dataset.formatted = 'done';
        el.textContent =
            value < 1000 ?
            `$${value}M` :
            `$${String(value / 1000).replace('.', ',')}B`;
    });
}

function cloneMemberPseudo() {
    const pm = q('.fc-player-pseudo');
    const cm = q('.fc-player-content');
    if (!pm || !cm || q('.fc-player-pseudo-content', cm)) return;

    const clone = pm.cloneNode(true);
    clone.classList.replace('fc-player-pseudo', 'fc-player-pseudo-content');
    cm.prepend(clone);
}

function numberSpans() {
    qq('.fc-pres-content .tab-content:not([data-tab="carac"])').forEach(tab => {
        qq(':scope > span', tab).forEach((span, i) => {
            span.dataset.n = i + 1;
        });
    });
}

function organizeProfileElements() {
    qq('.profile, .post').forEach(root => {
        Object.entries(TAB_PROFILE).forEach(([key, fieldIds]) => {
            const container = q(key.startsWith('.') ? key : `.${key}`, root);
            if (!container) return;

            fieldIds.split(',').forEach(id => {
                const field = q(`#${id.trim()}`, root);
                if (field) container.append(field);
            });
        });
    });
}

function transformDiceMessage(el) {
    if (el.dataset.dice) return;

    const hr = q(':scope > hr', el);
    const [player, action] = qq(':scope > strong', el);
    if (!hr || !player || action?.textContent.trim() !== 'Lancer de dés') return;

    const type = hr.nextSibling?.textContent.match(/'([^']*)'/)?.[1].trim().toLowerCase() ?? '';
    const rules = DICE_RULES[type];

    const dice = [];
    for (let node = hr.nextSibling; node; node = node.nextSibling) {
        if (node.nodeName !== 'STRONG') continue;
        const value = parseInt(node.textContent, 10);
        if (!Number.isNaN(value)) dice.push(value);
    }
    if (!dice.length) return;

    const title = createDiv('dice-title');
    title.append(strongEl(player.textContent), ' a lancé le dé ', ...(type ? [strongEl(type)] : []));

    const list = createDiv('dice-results');
    dice.forEach(value => {
        const row = createDiv();
        row.append('Face ', strongEl(value), rules ? `: ${rules[value] ?? DICE_DEFAULT}` : '');
        list.append(row);
    });

    el.replaceChildren(title, list);
    el.dataset.dice = 'done';
}

function initQuotes() {
    qq('blockquote').forEach(blockquote => {
        const cite = q(':scope > div > cite', blockquote);
        if (!cite) return;

        cite.textContent = cite.textContent.replace(/\s*a écrit\s*:\s*$/i, '');
        blockquote.before(cite);
    });
}

function initCodeBoxes() {
    qq('.codebox dt').forEach(dt => {
        dt.textContent = dt.textContent.replace(/\s*:\s*$/, '');
    });

    qq('dl.codebox').forEach(box => {
        if (q('code', box)) box.classList.add('code');
    });

    qq('dl.codebox.code').forEach(box => {
        const code = q('dd code', box);
        const title = q('dt', box);
        if (title) title.style.display = 'none';
        if (!code || q('.copy-code', code)) return;

        const btn = createEl('span', 'copy-code');
        btn.innerHTML = COPY_ICONS.copy;
        code.prepend(btn);

        let timer;
        btn.addEventListener('click', async () => {
            if (btn.classList.contains('copied')) return;

            const clone = code.cloneNode(true);
            q('.copy-code', clone)?.remove();

            if (!(await copyText(clone.textContent))) return;

            btn.innerHTML = COPY_ICONS.copied;
            btn.classList.add('copied');

            clearTimeout(timer);
            timer = setTimeout(() => {
                btn.innerHTML = COPY_ICONS.copy;
                btn.classList.remove('copied');
            }, COPY_RESET_DELAY);
        });
    });
}

function initAges(root = document) {
    qq('.age-perso', root).forEach(el => {
        if (el.dataset.age) return;

        const birthDate = el.textContent.trim();
        const age = getAge(birthDate);
        if (age === null) return;

        el.dataset.age = age;
        el.textContent = `${age} ans (${birthDate})`;
    });
}

function buildCount(count, label, tag = 'div') {
    const text = Array.isArray(label) ? label[count > 1 ? 1 : 0] : `${label}${count > 1 ? 's' : ''}`;
    const el = createEl(tag);
    el.append(strongEl(count), text);
    return el;
}

async function loadNewestUserAvatar() {
    const href = q('#newest-user a[href^="/u"]')?.getAttribute('href');
    const target = q('#newest-user-avatar');
    if (!href || !target) return;

    if (user.avatar_link && href.match(PROFILE_PATH)?.[1] === String(user.user_id)) {
        const img = createEl('img');
        img.src = user.avatar_link;
        img.alt = user.username ?? '';
        target.replaceChildren(img);
        return;
    }

    const avatar = await cached(`avatar:${href}`, HOUR, async () => {
        const doc = await fetchDoc(href);
        const img = doc && q('.profile-avatar img', doc);
        return img ? {
            src: img.src,
            alt: img.alt
        } : null;
    });

    if (!avatar) return;

    const img = createEl('img');
    img.src = avatar.src;
    img.alt = avatar.alt;
    target.replaceChildren(img);
}

function initBoardStats() {
    q('#logged-in-user-list div br')?.remove();

    editHtml('#logged-in-user-list', [/Utilisateurs enregistrés\s*:\s*/i, '']);
    editHtml(
        '#total-posts',
        [/^Nos membres ont posté un total de\s*/i, ''],
        [/\s*messages/i, ' pactes sanglants']
    );
    editHtml('#l-connected-members div', [/Membres connectés au cours des 192 dernières heures\s*:\s*/i, '']);
    editHtml('#newest-user', [/^L'utilisateur enregistré le plus récent est\s*/i, '']);
    editHtml(
        '#total-users',
        [/Nous avons\s*/i, ''],
        [/\s*membres enregistrés/i, ' millionnaires et milliardaires,'],
        [/:\s*$/, '']
    );

    const online = q('#total-users-online');
    const hub = q('#hub .online');

    if (online && hub) {
        const text = online.textContent.replace(/\d+\s*Invisible\s*,?\s*/g, '');
        const count = pattern => parseInt(text.match(pattern)?.[1], 10) || 0;

        hub.append(
            buildCount(count(/Il y a en tout (\d+)/), 'connecté.e'),
            buildCount(count(/(\d+)\s*Enregistré/), 'enregistré.e'),
            buildCount(count(/(\d+)\s*Invité/), 'invité.e')
        );
    }
    online?.remove();

    editText('#l-connected-members, #logged-in-user-list', /,\s+/g, ' · ');
}

function initPageContext() {
    const page = q('#page-content');
    if (!page) return;

    const forumHref = qq('.topic-header-path a.nav', page).at(-1)?.href ?? '';
    const forumId = forumHref.match(/\/f(\d+)/)?.[1];

    const titleEl = q('.page-title', page);
    const titleHref =
        titleEl?.href ??
        titleEl?.querySelector('a')?.href ??
        titleEl?.closest('a')?.href ??
        '';
    const topicId = titleHref.match(/\/t(\d+)/)?.[1];

    const topiclist = q('.topiclist', page);
    const postlist = q('.postlist', page);

    if (topiclist && forumId) topiclist.id = forumId;
    if (!postlist) return;

    if (topicId) postlist.id = topicId;
    if (forumId) postlist.dataset.forum = forumId;

    if (postlist.id === '267') {
        postlist.classList.add('tabsystem', 'listings');
        qq('.post:first-of-type', postlist).forEach(post => post.classList.add('tabsystem-tabs'));
        qq('.post:not(:first-of-type)', postlist).forEach(post => post.classList.add('tab-content'));
        qq('.post-header, .post-profile, .post-sep-one, .post-sep-two, .post-sep-three', postlist)
            .forEach(el => el.classList.add('d-none'));

        const tabIds = {
            675: 'faces',
            691: 'addresses',
            692: 'jobs',
            693: 'players',
            694: 'tabone',
            695: 'tabtwo',
        };

        Object.entries(tabIds).forEach(([id, tab]) => {
            const post = document.getElementById(id);
            if (!post) return;
            post.dataset.tab = tab;
            q('.message', post)?.classList.add('listings-table');
        });
    }

    const postClasses = {
        272: 'mini',
        114: 'admin',
        275: 'sms'
    };
    const postClass = postClasses[postlist.id];
    if (postClass) qq('.post', postlist).forEach(post => post.classList.add(postClass));
}

function initTitles() {
    const pageTitle = q('.page-title')?.textContent;

    if (pageTitle) {
        qq('.fc-main-title-main, .fc-second-title-main').forEach(el => (el.textContent = pageTitle));
    }
    qq('.fc-main-title-sub, .fc-second-title-sub').forEach(el => (el.textContent = SUB_TITLE));
}

function initForumList() {
    qq('.forum-links:empty').forEach(el => el.remove());

    qq('.forum').forEach(el => {
        if (el.id) el.id = el.id.split('-')[0].replace('/', '').trim();
    });

    Object.entries(FORUM_TAB_CLASSES).forEach(([cls, tabs]) => {
        tabs.forEach(tab => {
            qq(`[data-tab="${tab}"] .forum`).forEach(forum => {
                forum.classList.remove('forum-divers');
                forum.classList.add(cls);
            });
        });
    });

    qq('.forumrow-description, .forumrow-lastpost').forEach(el => {
        const visible = el.textContent.trim() !== '' || Boolean(q('img, svg, i', el));
        el.style.display = visible ? '' : 'none';
    });

    Object.entries(FORUM_LINK_ICONS).forEach(([href, icon]) => {
        qq(`a[href="${href}"]`).forEach(a => {
            a.innerHTML = `<i class="${icon}"></i>`;
        });
    });

    qq('.forum-admin').forEach(forum => {
        const images = qq('.forum-description img', forum);
        images.forEach(img => img.classList.add('forum-img'));
        forum.prepend(...images);
    });

    qq('.forum-off').forEach(forum => {
        forum.prepend(...qq('.forum-lastpost-avatar', forum));
    });
}

function initForumPreviews() {
    qq('.forumlist:has(.forum-loc)').forEach(list => {
        if (!once(list, 'previews')) return;

        const forums = qq('.forum-loc', list);
        const box = createDiv('forum-previews');
        const previews = new Map();

        forums.forEach(forum => {
            const images = qq('.forum-description img', forum);
            if (!images.length) return;

            images.forEach(img => {
                img.loading = 'eager';
                img.decoding = 'async';
            });

            box.append(...images);
            previews.set(forum, images);
        });

        if (!previews.size) return;

        list.style.setProperty('--rows', Math.ceil(forums.length / 2));
        list.append(box);

        let current = [];

        const show = forum => {
            const images = previews.get(forum);
            if (!images || images === current) return;

            current.forEach(img => img.classList.remove('active'));
            images.forEach(img => img.classList.add('active'));
            current = images;
        };

        show(previews.keys().next().value);

        const onEnter = e => show(e.target.closest('.forum-loc'));
        ['mouseover', 'focusin'].forEach(type => list.addEventListener(type, onEnter));
    });
}

function buildOverview(link, sourceHead) {
    const key = toCharacterKey(getLinkName(link));
    const userId = link.pathname.match(PROFILE_PATH)?.[1];
    const head = document.importNode(sourceHead, true);

    const profile = createEl('a', '', 'profil');
    profile.href = link.href;
    profile.target = '_blank';
    profile.rel = 'noopener';

    q('.profile-statistics', head)?.prepend(profile);

    q('.profile-details', head)?.append(
        ...OVERVIEW_FIELDS.map(([field, text, className]) => {
            const div = createDiv(className, text);
            div.dataset.field = field;
            return div;
        })
    );

    fillCard(head, getCharacters()[key]);

    const overview = createDiv('profile overview');
    overview.classList.add(...(sourceHead.closest('.profile')?.classList ?? []));
    overview.dataset.character = key;
    if (userId) overview.id = `u${userId}`;
    overview.append(head);
    return overview;
}

function enhanceOverview(overview) {
    splitPseudonyme(overview);
    applyIcons(ICONS, overview);
    applyGroupClasses(overview);
    initAges(overview);
}

function markProfileLinks() {
    qq('a[href*="/u"]:not([title])').forEach(link => {
        if (isProfileLink(link) && !link.dataset.direct && !link.closest('.profile.overview')) link.title = OVERVIEW_TITLE;
    });
}

function initProfileOverview() {
    const overlay = createDiv('profile-overlay');

    let overview = null;
    let requestId = 0;

    const close = () => {
        requestId++;
        overview?.remove();
        overlay.remove();
        overview = null;
    };

    const open = async link => {
        close();
        const id = requestId;

        const doc = await fetchDoc(link.href);
        if (id !== requestId) return;

        const head = doc && q('.profile-head', doc);
        if (!head) {
            location.assign(link.href);
            return;
        }

        overview = buildOverview(link, head);
        document.body.append(overlay, overview);
        enhanceOverview(overview);
    };

    const findProfileLink = target => {
        const link = target.closest('a[href]');
        return link && !link.dataset.direct && !link.closest('.profile.overview') && isProfileLink(link) ? link : null;
    };

    document.addEventListener(
        'click',
        e => {
            const link = findProfileLink(e.target);
            const plainClick = e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey;

            if (link && plainClick) {
                e.preventDefault();
                e.stopPropagation();
                open(link);
                return;
            }

            if (overview && !e.target.closest('.profile.overview')) close();
        },
        true
    );

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') close();
    });
}

const MONTHS = ['jan', 'fev', 'mar', 'avr', 'mai', 'juin', 'juil', 'aou', 'sep', 'oct', 'nov', 'dec'];
const DATE_PATTERN = /(\d{1,2})\s+([^\s\d,.-]+)\.?\s+(\d{4})/;

const RP_STATUS = {
    registered: 'recensé.e',
    unregistered: 'non recensé.e',
    unvalidated: 'non validé.e',
    afked: 'absent.e',
    exceptional: 'recensé.e',
};

const CENSUS_TOPIC = '271';
const CENSUS_URL = '/t271-recensement';
const CENSUS_CONCURRENCY = 2;
const CENSUS_SELECTORS = {
    registered: '.registered',
    unregistered: '.unregistered',
    unvalidated: '.unvalidated',
    afked: '.afked',
    exceptional: '.exceptionnel',
};
const CENSUS_AUTOMATIC = ['registered', 'unregistered', 'unvalidated'];
const CENSUS_MANUAL = ['afked', 'exceptional'];

const RP_SEARCHES = [{
        path: 'st',
        rows: '.topic',
        key: row => q('a[href*="/t"]', row)?.getAttribute('href'),
        className: 'rp-topics',
        label: [' sujet rp', ' sujets rp'],
    },
    {
        path: 'spa',
        rows: '.post',
        key: row => row.textContent.trim(),
        className: 'rp-posts',
        label: [' réponse rp', ' réponses rp'],
    },
];

const normalizeName = name =>
    name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

const monthIndex = ({
    month,
    year
}) => year * 12 + month;

const isRpRow = (row, forums) =>
    qq('a[href*="/f"]', row).some(a => forums.has(getForumId(a.getAttribute('href'))));

function parsePostDate(row) {
    const text = q('.post-profile', row)?.textContent ?? row.textContent;
    const relative = text.match(/aujourd.hui|hier/i)?.[0].toLowerCase();

    if (relative) {
        const date = new Date();
        if (relative === 'hier') date.setDate(date.getDate() - 1);
        return {
            month: date.getMonth(),
            year: date.getFullYear()
        };
    }

    const [, , name, year] = text.match(DATE_PATTERN) ?? [];
    if (!name) return null;

    const normalized = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const month = MONTHS.findIndex(m => normalized.startsWith(m));

    return month < 0 ? null : {
        month,
        year: Number(year)
    };
}

async function loadRpForums() {
    const doc = await fetchDoc('/');
    if (!doc) return null;

    const found = new Set();

    FORUM_TAB_CLASSES['forum-loc'].forEach(tab => {
        qq(`[data-tab="${tab}"] .forum a[href*="/f"]`, doc).forEach(a => {
            const id = getForumId(a.getAttribute('href'));
            if (id) found.add(id);
        });
    });

    return found.size ? [...found] : null;
}

let rpForums;

function getRpForums() {
    rpForums ??= cached('rp-forums', DAY, loadRpForums).then(ids => ids && new Set(ids));
    return rpForums;
}

async function* crawlPages(start, prefix, filter = '') {
    const queue = [new URL(start, location.origin).href];
    const seen = new Set(queue);

    while (queue.length) {
        const doc = await fetchDoc(queue.shift());
        if (!doc) return;

        yield doc;

        qq(`a[href^="${prefix}"]`, doc).forEach(a => {
            if (!a.getAttribute('href').includes(filter)) return;

            const url = new URL(a.getAttribute('href'), location.origin).href;
            if (seen.has(url)) return;

            seen.add(url);
            queue.push(url);
        });
    }
}

const crawlSearch = (userId, path) => crawlPages(`/${path}/u${userId}`, `/${path}/u${userId}`);

async function mapLimit(items, limit, task) {
    const results = new Array(items.length);
    let next = 0;

    const worker = async () => {
        while (next < items.length) {
            const i = next++;
            results[i] = await task(items[i]);
        }
    };

    await Promise.all(Array.from({
        length: Math.min(limit, items.length)
    }, worker));
    return results;
}

async function countRpRows(userId, {
    path,
    rows,
    key
}, forums) {
    const counted = new Set();
    let pages = 0;

    for await (const doc of crawlSearch(userId, path)) {
        pages++;

        qq(rows, doc).forEach(row => {
            if (isRpRow(row, forums)) counted.add(key(row) ?? row.textContent.trim());
        });
    }

    return pages ? counted.size : null;
}

async function hasPostedThisMonth(userId, forums) {
    const now = new Date();
    const current = monthIndex({
        month: now.getMonth(),
        year: now.getFullYear()
    });
    let pages = 0;

    for await (const doc of crawlSearch(userId, 'spa')) {
        pages++;

        for (const row of qq('.post', doc)) {
            const date = parsePostDate(row);
            if (!date) continue;

            const age = monthIndex(date) - current;
            if (age < 0) return false;
            if (age === 0 && isRpRow(row, forums)) return true;
        }
    }

    return pages ? false : null;
}

function isRegistered(userId, forums) {
    const now = new Date();
    const key = `registered:${userId}:${now.getFullYear()}-${now.getMonth()}`;

    return cached(key, registered => (registered ? Infinity : DAY), () =>
        hasPostedThisMonth(userId, forums)
    );
}

function readNames(container) {
    const html = container.innerHTML.replace(/<\/(?:div|p|li)>|<br\s*\/?>/gi, '\n');
    const text = new DOMParser().parseFromString(html, 'text/html').body.textContent;

    const ids = qq('a[href]', container)
        .map(a => Number(a.getAttribute('href').match(/\/u(\d+)(?:$|[?#])/)?.[1]))
        .filter(Boolean);

    return {
        ids,
        names: text.split(/[\n,;]+/).map(normalizeName).filter(Boolean),
    };
}

function readManualLists(root) {
    return Object.fromEntries(
        CENSUS_MANUAL.map(status => {
            const container = q(`.post-body .message ${CENSUS_SELECTORS[status]}`, root);
            return [status, container ? readNames(container) : {
                ids: [],
                names: []
            }];
        })
    );
}

async function loadManualLists() {
    const doc = await fetchDoc(CENSUS_URL);
    return doc ? readManualLists(doc) : null;
}

const getManualLists = () => cached('census-manual', DAY, loadManualLists);

async function getStatus(member, lists, validated = true) {
    const manual = CENSUS_MANUAL.find(status => {
        const list = lists?.[status];
        return list && (list.ids.includes(member.id) || list.names.includes(normalizeName(member.name)));
    });
    if (manual) return manual;
    if (!validated) return 'unvalidated';

    const forums = await getRpForums();
    const registered = forums?.size ? await isRegistered(member.id, forums) : null;

    return registered === null ? null : registered ? 'registered' : 'unregistered';
}

async function initRpStats() {
    const userId = location.pathname.match(PROFILE_PATH)?.[1];
    const box = q('.roleplay-details');
    if (!userId || !box) return;

    const forums = await getRpForums();
    if (!forums?.size) return;

    const counts = await cached(`rp-counts:${userId}`, DAY, async () => {
        const found = await Promise.all(RP_SEARCHES.map(search => countRpRows(userId, search, forums)));
        return found.includes(null) ? null : found;
    });

    counts?.forEach((count, i) => {
        const div = buildCount(count, RP_SEARCHES[i].label);
        div.className = RP_SEARCHES[i].className;
        box.append(div);
    });

    const member = {
        id: Number(userId),
        name: q('.profile-pseudo')?.textContent.trim() ?? ''
    };
    const status = await getStatus(member, await getManualLists());

    if (status) box.append(createDiv('registered', RP_STATUS[status]));
}

const getMembers = () => cached('members', HOUR, loadMembers).then(list => list ?? []);

async function loadMembers() {
    const members = new Map();

    for await (const doc of crawlPages('/memberlist', '/memberlist', 'start=')) {
        qq('.memberlist .member', doc).forEach(el => {
            const link = q('a.member-pseudo', el);
            const id = Number(
                link && new URL(link.getAttribute('href'), location.origin).pathname.match(PROFILE_PATH)?.[1]
            );
            if (!id) return;

            members.set(id, {
                id,
                name: link.textContent.trim(),
                validated: Boolean(q('[class*="group-"]', link)),
            });
        });
    }

    return members.size ? [...members.values()] : null;
}

function renderCensusBlock(container, members) {
    const sorted = [...members].sort((a, b) => a.name.localeCompare(b.name, 'fr', {
        sensitivity: 'base'
    }));

    container.replaceChildren(
        ...sorted.map(member => {
            const row = createDiv('census-member');
            const link = createEl('a', '', member.name);
            link.href = `/u${member.id}`;
            row.append(link);
            return row;
        })
    );
}

async function initCensus() {
    if (q('.postlist')?.id !== CENSUS_TOPIC) return;

    const targets = Object.fromEntries(
        CENSUS_AUTOMATIC.map(status => [status, q(`.post-body .message ${CENSUS_SELECTORS[status]}`)])
    );
    const statuses = CENSUS_AUTOMATIC.filter(status => targets[status]);
    if (!statuses.length || !once(targets[statuses[0]], 'census')) return;

    const members = await getMembers();
    if (!members.length) return;

    const lists = readManualLists(document);

    const checked = await mapLimit(members, CENSUS_CONCURRENCY, async member => ({
        ...member,
        status: await getStatus(member, lists, member.validated),
    }));

    statuses.forEach(status => {
        renderCensusBlock(targets[status], checked.filter(member => member.status === status));
    });
}

let ownStatus;

const getOwnStatus = () =>
    (ownStatus ??= (async () => {
        const id = Number(user.user_id);
        if (!(id > 0)) return null;

        return getStatus({
            id,
            name: user.username ?? ''
        }, await getManualLists());
    })());

const NOTIFFI_LINKS = [
    ['Profil', id => `/u${id}`, true],
    ['Messages', id => `/spa/u${id}`],
    ['Sujets', id => `/st/u${id}`],
];

function createNotiffiAvatar(avatar) {
    const html = typeof avatar === 'string' ? avatar.trim() : '';
    let el = null;

    if (html.startsWith('<')) {
        const template = createEl('template');
        template.innerHTML = html;
        el = template.content.firstElementChild;
        el?.removeAttribute('style');
    }

    if (!el) {
        el = createEl('img');
        el.src = avatar || '';
    }

    el.classList.add('notiffi_head_ava');
    return el;
}

async function loadPresentationLink(userId) {
    const doc = await fetchDoc(`/u${userId}`);
    if (!doc) return null;

    const href = q('#field_id-10 .field_uneditable a', doc)?.getAttribute('href') ?? '';
    return /^https?:\/\//i.test(href) ? href : '';
}

async function addPresentationLink(links, userId) {
    const href = await cached(`presentation:${userId}`, HOUR, () => loadPresentationLink(userId));
    if (!href) return;

    const link = createEl('a', '', 'Présentation');
    link.href = href;
    links.append(link);
}

function initNotiffiHead() {
    const head = q('#notiffi_panel .notiffi_head');
    const userId = Number(user.user_id);
    if (!head || !user.username || !(userId > 0) || !once(head, 'built')) return;

    const links = createDiv('notiffi_head_links');
    NOTIFFI_LINKS.forEach(([text, getHref, external]) => {
        const link = createEl('a', '', text);
        link.href = getHref(userId);
        if (external) {
            link.dataset.direct = 'true';
            link.target = '_blank';
            link.rel = 'noopener';
        }
        links.append(link);
    });

    const details = createDiv('notiffi_head_details');
    details.append(createDiv('notiffi_head_data'), links);

    head.prepend(
        createNotiffiAvatar(user.avatar),
        createDiv('notiffi_head_pseudo', user.username),
        details
    );

    q('#notiffi_button_close')?.addEventListener('click', () => {
        q('#notiffi_panel')?.classList.remove('open');
    });

    addPresentationLink(links, userId);
}

const NOTIFFI_STATS = [
    ['notiffi_head_pts', 'user_points', [' point', ' points']],
    ['notiffi_head_msg', 'user_posts', [' message', ' messages']],
];

function showNotiffiStats(head) {
    if (!once(head, 'stats')) return;

    NOTIFFI_STATS.forEach(([className, field, label]) => {
        const span = q(`.${className}`, head) ?? head.appendChild(createEl('span', className));
        const count = buildCount(Number(user[field]) || 0, label, 'span');
        span.replaceChildren(...count.childNodes);
    });
}

function linkNotiffiProfile() {
    const pseudo = q('.notiffi_head_pseudo');
    if (!pseudo || !(Number(user.user_id) > 0) || !once(pseudo, 'linked')) return;

    const link = createEl('a');
    link.href = `/u${user.user_id}`;
    link.append(...pseudo.childNodes);
    pseudo.append(link);
}

function getPrivateMessageCount() {
    const unreadEl = q('.d-none .toread-message') || q('.d-none a[href="/privmsg?folder=inbox"]');
    if (!unreadEl) return 0;

    const match = unreadEl.textContent.match(/\d+/);
    return match ? Number(match[0]) : 0;
}

function showPrivateMessageCount() {
    const count = getPrivateMessageCount();

    qq('#page-navbar a.mainmenu[href="/privmsg?folder=inbox"] .mainmenu-count').forEach(badge => {
        badge.textContent = count > 0 ? count : '';
    });
}

async function showNotiffiRegistered(head) {
    const span = q('.notiffi_head_registered', head) ?? head.appendChild(createEl('span', 'notiffi_head_registered'));
    if (!once(span, 'registered')) return;

    const status = await getOwnStatus();
    if (!status) {
        span.remove();
        return;
    }

    span.textContent = RP_STATUS[status];
}

function enhanceNotiffiHead() {
    linkNotiffiProfile();

    const head = q('.notiffi_head_data');
    if (!head) return;

    showNotiffiStats(head);
    showNotiffiRegistered(head);
}

const GROUPS_URL = '/groups';
const PLAYER_GROUPS = [3, 8];

async function loadGroupCounts() {
    const doc = await fetchDoc(GROUPS_URL);
    if (!doc) return null;

    const counts = {};

    qq('.panel .inner fieldset span[id^="nb-users-g"]', doc).forEach(span => {
        const group = span.id.match(/^nb-users-g(\d+)$/)?.[1];
        if (group) counts[group] = Math.max(0, (parseInt(span.textContent, 10) || 0) - 1);
    });

    return Object.keys(counts).length ? counts : null;
}

function renderGroupBadge(container, group, count) {
    const target = container && q(`.group-${group}`, container);
    if (!target) return;

    const badge = q('.group-nb-users', target) ?? target.appendChild(createEl('span', 'group-nb-users'));
    badge.textContent = count;
}

async function syncHubGroups() {
    const container = q('#hub .groups');
    const total = q('#total-players strong');
    if (!container && !total) return;

    const counts = await cached('group-counts', HOUR, loadGroupCounts);
    if (!counts) return;

    let players = 0;

    Object.entries(counts).forEach(([group, count]) => {
        if (group >= PLAYER_GROUPS[0] && group <= PLAYER_GROUPS[1]) players += count;
        renderGroupBadge(container, group, count);
    });

    if (total) total.textContent = players;
}

const safe = fn => {
    try {
        fn();
    } catch (error) {
        console.error(fn.name || String(fn).slice(0, 80), error);
    }
};

applyColorScheme();

onReady(() => [
    observeBody,
    removeAdBlock,
    hideAdminTools,
    initPageContext,
    replaceBreadcrumbSeparators,
    cloneMemberPseudo,
    addSeparators,
    buildFamilyRows,
    transformDiceMessages,
    setCharacterKeys,
    fillAllCards,
    buildRows,
    initNotiffiHead,
    splitPseudonyme,
    initAges,
    initBoardStats,
    initTitles,
    initForumList,
    initForumPreviews,
    initColorScheme,
    numberSpans,
    loadNewestUserAvatar,
    replaceEmojis,
    linkPseudos,
    replaceMentionAt,
    groupPlayers,
    sortListRows,
    countToggleRows,
    formatMemberPosts,
    highlight,
    applyAllIcons,
    replaceZodiacIcons,
    replaceTopicLabels,
    enhanceEditors,
    fixFieldBackgrounds,
    addWarningsInput,
    removeSpacers,
    initQuotes,
    initCodeBoxes,
    initWarningsInput,
    initPostWarnings,
    addQueendomTab,
    unwrapTabs,
    formatFieldLabels,
    simplifyImageFields,
    trimForumLinks,
    moveAdminLinks,
    initProfileLabels,
    applyOtherLabels,
    trimProfileLabels,
    markEmptyFields,
    organizeProfileElements,
    initContactReveal,
    addContactSpans,
    initCategoriesToggle,
    initTabs,
    initTabsInline,
    initHeaderNav,
    initClockWall,
    initBlockToggles,
    initAdminPanels,
    markProfileLinks,
    initProfileOverview,
    initRpStats,
    initCensus,
    enhanceNotiffiHead,
    showPrivateMessageCount,
    addUsernameToNotiffiButton,
    syncHubGroups,
].forEach(safe));

if (document.readyState === 'complete') initGroupClasses();
else window.addEventListener('load', initGroupClasses);