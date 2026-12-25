
(() => {
    "use strict";

    if (window.GPFLanguagesLoading) return;
    window.GPFLanguagesLoading = true;

    const LANGUAGES = ["ka", "en", "fr", "ar", "zh"];

    const NAMES = {
        ka: "ქართული",
        en: "English",
        fr: "Français",
        ar: "العربية",
        zh: "中文"
    };

    const FLAGS = {
        ka: "🇬🇪",
        en: "🇬🇧",
        fr: "🇫🇷",
        ar: "🇸🇦",
        zh: "🇨🇳"
    };

    const LABELS = {
        ka: "აირჩიეთ ენა",
        en: "Choose a language",
        fr: "Choisir une langue",
        ar: "اختر اللغة",
        zh: "选择语言"
    };

    const TRANSLATIONS_URL = new URL(
        "translations.json",
        document.currentScript?.src || location.href
    );

    TRANSLATIONS_URL.searchParams.set(
        "v",
        "20261225-3"
    );

    const STORAGE_KEY = "gpf-language";

    const normalize = value =>
        String(value ?? "")
            .normalize("NFC")
            .replace(/\s+/g, " ")
            .trim();

    let currentLanguage = "ka";

    const dictionaries = {};
    const sourceKeys = new Set();
    const reverse = new Map();
    const templates = [];

    const textCache = new WeakMap();
    const attributeCache = new WeakMap();

    let observer = null;

    window.GPFTranslate = value => value;

    window.GPFMessage = lines => lines.slice();

    /* =====================================
       PAGE TITLES
    ===================================== */

    const pageTitles = {
        "index.html": "Home",
        "about.html": "About Us",
        "gallery.html": "Gallery",
        "document.html": "Documents",
        "news.html": "News",
        "needtoknow.html": "Need to know",
        "need-to-know.html": "Need to know",
        "contact.html": "Contact",
        "bookyourflight.html": "Plan Your Adventure",
        "airspaces.html": "Airspaces",
        "pilots.html": "Meet Our Pilots",
        "flying.html": "Flying in Georgia",
        "active-licenses.html": "Pilot Licences",
        "foreign-pilot-registration.html":
            "Foreign Pilot Registration",
        "foreign-pilot-registration-test.html":
            "TEST — Foreign Pilot Registration",
        "privacy.html": "Privacy notice"
    };

    /* =====================================
       ELEMENTS THAT MUST NOT BE TRANSLATED
    ===================================== */

    const ignoredElements = [

        "script",
        "style",
        "textarea",
        "code",
        "pre",
        "svg",
        "iframe",

        "[contenteditable]",
        "[translate='no']",
        "[data-no-translate]",

        ".gpf-language-bar",
        "#gpf-language",

        ".cf-turnstile",

        "[data-gpf-label]",
        "[data-label]",
        "[data-pilot-text]",

        ".pilot-card",
        ".pilots-count",
        ".pilots-empty",

        "#pilot-location",
        "#pilot-type",

        ".airspace-code",
        ".airspace-coordinates"

    ].join(",");

    const translatedAttributes = [
        "alt",
        "title",
        "placeholder",
        "aria-label"
    ];

    /* =====================================
       INITIAL LANGUAGE
    ===================================== */

    function getInitialLanguage() {

        const requested = new URLSearchParams(
            location.search
        ).get("lang");

        if (LANGUAGES.includes(requested)) {
            return requested;
        }

        try {

            const saved = localStorage.getItem(
                STORAGE_KEY
            );

            if (LANGUAGES.includes(saved)) {
                return saved;
            }

        } catch (_) {}

        return "ka";
    }

    function saveLanguage() {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                currentLanguage
            );

        } catch (_) {}

    }

    /* =====================================
       LOAD TRANSLATIONS
    ===================================== */

    async function loadTranslations() {

        const response = await fetch(
            TRANSLATIONS_URL,
            {
                cache: "no-cache"
            }
        );

        if (!response.ok) {

            throw new Error(
                "Translation HTTP error: " +
                response.status
            );

        }

        const data = await response.json();

        for (const language of LANGUAGES) {

            if (
                !data[language] ||
                typeof data[language] !== "object" ||
                Array.isArray(data[language])
            ) {

                throw new Error(
                    "Missing dictionary: " + language
                );

            }

            dictionaries[language] = new Map();

            Object.entries(
                data[language]
            ).forEach(([key, value]) => {

                if (typeof value !== "string") return;

                const normalizedKey = normalize(key);

                sourceKeys.add(normalizedKey);

                dictionaries[language].set(
                    normalizedKey,
                    value
                );

            });

        }

        /*
         * Existing translations may use either
         * Georgian or English as the source text.
         */

        for (const key of sourceKeys) {

            if (/[ა-ჰ]/.test(key)) {

                if (!dictionaries.ka.has(key)) {
                    dictionaries.ka.set(key, key);
                }

            } else {

                if (!dictionaries.en.has(key)) {
                    dictionaries.en.set(key, key);
                }

            }

        }

        /* Reverse index */

        for (
            const language of [
                "en", "fr", "ar", "zh", "ka"
            ]
        ) {

            for (
                const [key, value]
                of dictionaries[language]
            ) {

                const normalizedValue =
                    normalize(value);

                if (!normalizedValue) continue;

                if (!reverse.has(normalizedValue)) {

                    reverse.set(
                        normalizedValue,
                        new Set()
                    );

                }

                reverse.get(
                    normalizedValue
                ).add(key);

            }

        }

        prepareTemplates();

    }

    /* =====================================
       DYNAMIC TRANSLATIONS
       Counts, photographs, application IDs
    ===================================== */

    function escapeRegex(text) {

        return text.replace(
            /[.*+?^${}()|[\]\\]/g,
            "\\$&"
        );

    }

    function prepareTemplates() {

        for (const key of sourceKeys) {

            if (!/\{(?:n|id)\}/.test(key)) {
                continue;
            }

            const variants = new Set([key]);

            for (const language of LANGUAGES) {

                const value =
                    dictionaries[language].get(key);

                if (value) variants.add(value);

            }

            for (const variant of variants) {

                const parts = variant.split(
                    /(\{(?:n|id)\})/
                );

                const names = [];

                const pattern = parts.map(part => {

                    if (part === "{n}") {

                        names.push(part);

                        return "(\\d+)";

                    }

                    if (part === "{id}") {

                        names.push(part);

                        return "(.+?)";

                    }

                    return escapeRegex(
                        normalize(part) === part
                            ? part
                            : part.replace(/\s+/g, " ")
                    );

                }).join("");

                templates.push({

                    key,

                    names,

                    regex: new RegExp(
                        "^" + pattern + "$"
                    )

                });

            }

        }

    }

    /* =====================================
       TRANSLATE TEXT
    ===================================== */

    function translate(value) {

        if (value === null || value === undefined) {
            return value;
        }

        const original = String(value);
        const key = normalize(original);

        if (!key) return original;

        const dictionary =
            dictionaries[currentLanguage];

        if (!dictionary) return original;

        /* Direct translation */

        if (dictionary.has(key)) {

            return dictionary.get(key);

        }

        /* Previously translated text */

        const candidates = reverse.get(key);

        if (candidates) {

            for (const candidate of candidates) {

                if (dictionary.has(candidate)) {

                    return dictionary.get(candidate);

                }

            }

        }

        /* Dynamic numbers and identifiers */

        for (const template of templates) {

            const match = key.match(template.regex);

            if (!match) continue;

            let result =
                dictionary.get(template.key);

            if (!result) continue;

            template.names.forEach((name, index) => {

                result = result.replace(
                    name,
                    () => match[index + 1]
                );

            });

            return result;

        }

        return original;

    }

    window.GPFTranslate = translate;

    /* =====================================
       WHATSAPP MESSAGE TRANSLATION
       Keep personal information unchanged
    ===================================== */

    window.GPFMessage = lines => {

        return lines.map((line, index) => {

            if (index > 11) return line;

            const prefixes = [

                "Location:",
                "Preferred date:",
                "Participants:",
                "Name:",
                "Phone:"

            ];

            for (const prefix of prefixes) {

                if (!line.startsWith(prefix)) {
                    continue;
                }

                const value = line
                    .slice(prefix.length)
                    .trim();

                return translate(prefix) + " " +

                    (
                        prefix === "Location:"
                            ? translate(value)
                            : value
                    );

            }

            return translate(line);

        });

    };

    /* =====================================
       TRANSLATE HTML TEXT NODES
    ===================================== */

    function shouldIgnore(element) {

        if (!element) return true;

        if (element.closest(ignoredElements)) {
            return true;
        }

        /*
         * Operator company names must remain
         * identical to the registered values.
         */

        if (
            element.tagName === "OPTION" &&
            element.closest("#operatorSelect") &&
            element.value &&
            element.value !== "manual"
        ) {

            return true;

        }

        return false;

    }

    function translateTextNode(node) {

        const parent = node.parentElement;

        if (shouldIgnore(parent)) return;

        const raw = node.nodeValue;

        if (!normalize(raw)) return;

        /*
         * Preserve original option values,
         * even when the displayed text changes.
         */

        if (
            parent.tagName === "OPTION" &&
            !parent.hasAttribute("value")
        ) {

            parent.setAttribute(
                "value",
                parent.value
            );

        }

        let cached = textCache.get(node);

        if (!cached || raw !== cached.last) {

            cached = {

                source: normalize(raw),

                original: raw,

                before: raw.match(/^\s*/)[0],

                after: raw.match(/\s*$/)[0],

                last: raw

            };

        }

        const translated = translate(cached.source);

        const output =
            translated === cached.source
                ? cached.original
                : cached.before +
                  translated +
                  cached.after;

        if (node.nodeValue !== output) {

            node.nodeValue = output;

        }

        cached.last = output;

        textCache.set(node, cached);

    }

    /* =====================================
       TRANSLATE ATTRIBUTES
    ===================================== */

    function translateAttributes(element) {

        const cache =
            attributeCache.get(element) || {};

        for (const attribute of translatedAttributes) {

            if (!element.hasAttribute(attribute)) {
                continue;
            }

            const raw =
                element.getAttribute(attribute);

            let cached = cache[attribute];

            if (!cached || cached.last !== raw) {

                cached = {
                    source: raw,
                    last: raw
                };

            }

            const translated =
                translate(cached.source);

            if (translated !== raw) {

                element.setAttribute(
                    attribute,
                    translated
                );

            }

            cached.last = translated;

            cache[attribute] = cached;

        }

        attributeCache.set(element, cache);

    }

    /* =====================================
       LOCALIZE ALL PAGE ELEMENTS
    ===================================== */

    function localizeNode(node) {

        if (!node) return;

        if (node.nodeType === Node.TEXT_NODE) {

            translateTextNode(node);

            return;

        }

        if (node.nodeType !== Node.ELEMENT_NODE) {
            return;
        }

        if (shouldIgnore(node)) return;

        translateAttributes(node);

        Array.from(node.childNodes)
            .forEach(localizeNode);

    }

    /* =====================================
       FOREIGN PILOT REGISTRATION
    ===================================== */

    function enableRegistrationTranslations() {

        const page = location.pathname
            .split("/")
            .pop()
            .toLowerCase();

        if (

            page === "foreign-pilot-registration.html" ||

            page === "foreign-pilot-registration-test.html"

        ) {

            const main =
                document.querySelector("main.fp-page");

            if (main) {

                main.removeAttribute(
                    "data-no-translate"
                );

            }

        }

    }

    /* =====================================
       LANGUAGE SELECTOR
    ===================================== */

    function updateSelectors() {

        document.querySelectorAll(
            "#gpf-language"
        ).forEach(select => {

            if (
                select.dataset.gpfLanguageReady !== "yes"
            ) {

                select.replaceChildren();

                for (const language of LANGUAGES) {

                    const option =
                        document.createElement("option");

                    option.value = language;

                    option.textContent =
                        NAMES[language];

                    select.appendChild(option);

                }

                select.dataset.gpfLanguageReady =
                    "yes";

            }

            select.value = currentLanguage;

            select.disabled = false;

            select.dir = "ltr";

            select.setAttribute(

                "aria-label",

                LABELS[currentLanguage]

            );

        });

        document.querySelectorAll(

            "#language-flag, #gpf-shared-flag"

        ).forEach(flag => {

            const value = FLAGS[currentLanguage];

            if (flag.textContent !== value) {

                flag.textContent = value;

            }

        });

    }

    /* =====================================
       PAGE TITLE
    ===================================== */

    function updatePageTitle() {

        const filename =

            location.pathname
                .split("/")
                .pop()
                .toLowerCase()

            || "index.html";

        const pageTitle = pageTitles[filename];

        if (!pageTitle) return;

        document.title =

            translate(pageTitle) +

            " | " +

            translate(
                "Georgian Paragliding Federation"
            );

    }

    /* =====================================
       DYNAMIC CONTENT OBSERVER
    ===================================== */

    const observerSettings = {

        subtree: true,

        childList: true,

        characterData: true,

        attributes: true,

        attributeFilter: translatedAttributes

    };

    function startObserver() {

        if (!observer || !document.body) return;

        observer.observe(

            document.body,

            observerSettings

        );

    }

    function createObserver() {

        observer = new MutationObserver(records => {

            observer.disconnect();

            try {

                let updateLanguageSelector = false;

                for (const record of records) {

                    if (record.type === "childList") {

                        for (const node of record.addedNodes) {

                            localizeNode(node);

                            if (
                                node.nodeType ===
                                Node.ELEMENT_NODE
                            ) {

                                if (

                                    node.matches(
                                        "#gpf-language"
                                    ) ||

                                    node.querySelector(
                                        "#gpf-language"
                                    )

                                ) {

                                    updateLanguageSelector =
                                        true;

                                }

                            }

                        }

                    } else {

                        localizeNode(record.target);

                    }

                }

                if (updateLanguageSelector) {

                    updateSelectors();

                }

            } finally {

                startObserver();

            }

        });

    }

    /* =====================================
       APPLY SELECTED LANGUAGE
    ===================================== */

    function applyLanguage() {

        if (observer) observer.disconnect();

        enableRegistrationTranslations();

        if (

            document.documentElement.lang !==
            currentLanguage

        ) {

            document.documentElement.lang =
                currentLanguage;

        }

        document.documentElement.dir =

            currentLanguage === "ar"
                ? "rtl"
                : "ltr";

        localizeNode(document.body);

        updateSelectors();

        updatePageTitle();

        document.querySelectorAll(

            "input[type='tel'], " +
            "input[type='email'], " +
            ".airspace-code, " +
            ".airspace-coordinates"

        ).forEach(element => {

            element.dir = "ltr";

        });

        const federationName =

            document.getElementById(
                "federationName"
            );

        if (

            federationName?.readOnly &&

            !federationName.name

        ) {

            federationName.value = translate(

                "Georgian Paragliding Federation"

            );

        }

        saveLanguage();

        startObserver();

        document.dispatchEvent(

            new CustomEvent(

                "gpf:languagechange",

                {

                    detail: {

                        language: currentLanguage

                    }

                }

            )

        );

    }

    /* =====================================
       CHANGE LANGUAGE
    ===================================== */

    function setLanguage(language) {

        if (!LANGUAGES.includes(language)) {
            return;
        }

        currentLanguage = language;

        const url = new URL(location.href);

        url.searchParams.set(

            "lang",

            currentLanguage

        );

        history.replaceState(

            null,

            "",

            url

        );

        applyLanguage();

    }

    window.GPFSetLanguage = setLanguage;

    window.GPFGetLanguage = () => currentLanguage;

    document.addEventListener(

        "change",

        event => {

            if (

                event.target?.id !==
                "gpf-language"

            ) {

                return;

            }

            setLanguage(event.target.value);

        }

    );

    /* =====================================
       PRESERVE LANGUAGE BETWEEN PAGES
    ===================================== */

    document.addEventListener(

        "click",

        event => {

            if (!(event.target instanceof Element)) {
                return;
            }

            const link =

                event.target.closest("a[href]");

            if (!link || link.hasAttribute("download")) {
                return;
            }

            const href =
                link.getAttribute("href");

            if (

                !href ||

                href.startsWith("#") ||

                href.startsWith("mailto:") ||

                href.startsWith("tel:") ||

                href.startsWith("javascript:")

            ) {

                return;

            }

            let url;

            try {

                url = new URL(

                    href,

                    location.href

                );

            } catch (_) {

                return;

            }

            if (url.origin !== location.origin) {
                return;
            }

            if (

                !/\.html$/i.test(url.pathname) &&

                !url.pathname.endsWith("/")

            ) {

                return;

            }

            url.searchParams.set(

                "lang",

                currentLanguage

            );

            link.href = url.href;

        },

        true

    );

    /* =====================================
       TRANSLATION ERROR
    ===================================== */

    function showTranslationError(error) {

        console.error(

            "GPF translation error:",

            error

        );

        document.querySelectorAll(

            "#gpf-language"

        ).forEach(select => {

            select.disabled = true;

            select.title =

                "translations.json ვერ ჩაიტვირთა";

        });

    }

    /* =====================================
       INITIALIZE
    ===================================== */

    async function initialize() {

        try {

            await loadTranslations();

            currentLanguage =

                getInitialLanguage();

            createObserver();

            applyLanguage();

            window.GPFLanguagesReady = true;

            document.dispatchEvent(

                new CustomEvent(

                    "gpf:languagesready"

                )

            );

        } catch (error) {

            showTranslationError(error);

        }

    }

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initialize,

            { once: true }

        );

    } else {

        initialize();

    }

})();
