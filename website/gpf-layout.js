
/* GPF — Unified Website Design & Multilingual Navigation */

(() => {

    "use strict";

    function init() {

        if (document.querySelector(".gpf-shared-header")) {
            return;
        }

        /* =====================================
           ANIMATED MOUNTAIN BACKGROUND
        ===================================== */

        if (
            !document.querySelector(
                'link[href*="gpf-world.css"]'
            )
        ) {

            const css = document.createElement("link");

            css.rel = "stylesheet";
            css.href = "/gpf-world.css";

            document.head.appendChild(css);

        }

        if (

            !document.querySelector(".gpf-world") &&

            !document.querySelector(
                'script[src*="gpf-world.js"]'
            )

        ) {

            const script = document.createElement("script");

            script.src = "/gpf-world.js";

            document.body.appendChild(script);

        }

        /* =====================================
           UNIFIED WEBSITE DESIGN
        ===================================== */

        const style = document.createElement("style");

        style.textContent = `

            body {
                isolation: isolate;
                background: #101e30 !important;
            }

            body > main,
            body > footer,
            body > .nk-wrap,
            body > .site-footer,
            body > .nk-footer {
                position: relative;
                z-index: 1;
            }

            body.gpf-world-enabled main {
                background: transparent !important;
            }

            body.gpf-world-enabled main > section,
            body.gpf-world-enabled .section,
            body.gpf-world-enabled .booking-section,
            body.gpf-world-enabled .nk-wrap {
                background: rgba(10,25,44,.70) !important;
            }

            body.gpf-world-enabled .section-tinted {
                background: rgba(13,35,54,.66) !important;
            }

            body.gpf-world-enabled .page-hero,
            body.gpf-world-enabled .nk-hero {
                background: rgba(10,25,44,.46) !important;
            }

            body.gpf-world-enabled .site-footer,
            body.gpf-world-enabled .nk-footer {
                background: rgba(9,23,39,.9) !important;
            }

            /* HEADER */

            .gpf-shared-header {
                position: sticky !important;
                top: 10px !important;
                z-index: 100 !important;
                width: calc(100% - 40px);
                max-width: 1550px;
                margin: 12px auto !important;
                padding: 0 !important;
                border: 1px solid rgba(255,255,255,.18);
                border-radius: 20px;
                background: rgba(12,26,45,.84) !important;
                backdrop-filter: blur(22px);
                -webkit-backdrop-filter: blur(22px);
                box-shadow: 0 12px 45px rgba(0,0,0,.22);
                box-sizing: border-box;
                overflow: visible !important;
            }

            .gpf-shared-topbar {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 20px;
                padding: 15px 26px;
                border-bottom: 1px solid rgba(255,255,255,.09);
            }

            .gpf-shared-brand {
                display: flex;
                align-items: center;
                gap: 13px;
                color: white !important;
                text-decoration: none !important;
                min-width: 0;
            }

            .gpf-shared-logo {
                display: block;
                width: 52px;
                height: 52px;
                padding: 4px;
                object-fit: contain;
                background: white;
                border-radius: 12px;
                flex-shrink: 0;
            }

            .gpf-shared-name {
                color: white;
                font-size: 15px;
                font-weight: 700;
                line-height: 1.5;
            }

            .gpf-shared-name small {
                display: block;
                color: #a9c4db;
                font-size: 11px;
                font-weight: 400;
            }

            .gpf-shared-tools {
                display: flex;
                align-items: center;
                gap: 16px;
                direction: ltr;
            }

            /* LANGUAGE SELECTOR */

            .gpf-shared-header .gpf-language-bar {
                position: static !important;
                inset: auto !important;
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 0 !important;
                margin: 0 !important;
                width: auto;
                border: 0;
                background: transparent !important;
            }

            .gpf-shared-header #gpf-language {
                width: auto;
                min-width: 120px;
                padding: 9px 12px;
                color: white;
                background: rgba(255,255,255,.07) !important;
                border: 1px solid rgba(255,255,255,.16);
                border-radius: 9px;
                font-size: 12px;
            }

            .gpf-shared-header #gpf-language option {
                background: #14283e;
                color: white;
            }

            /* SOCIAL MEDIA */

            .gpf-shared-social {
                display: flex;
                align-items: center;
                gap: 8px;
            }

            .gpf-shared-social a {
                display: grid;
                place-items: center;
                width: 34px;
                height: 34px;
                color: white !important;
                border-radius: 9px;
                text-decoration: none !important;
                transition: .2s;
            }

            .gpf-shared-social a:hover {
                background: rgba(255,255,255,.12);
                transform: translateY(-2px);
            }

            .gpf-shared-social svg {
                width: 19px;
                height: 19px;
            }

            /* NAVIGATION */

            .gpf-shared-nav-wrap {
                display: flex;
                justify-content: center;
                padding: 10px 22px;
            }

            .gpf-shared-menu {
                display: flex;
                flex-wrap: wrap;
                justify-content: center;
                align-items: center;
                gap: 5px;
                width: 100%;
            }

            .gpf-shared-menu > a,
            .gpf-shared-dropdown > summary {
                display: flex;
                align-items: center;
                gap: 7px;
                padding: 12px 13px;
                color: #e6eef7 !important;
                font-size: 13px;
                font-weight: 500;
                border-radius: 9px;
                border: 0;
                background: transparent;
                text-decoration: none !important;
                cursor: pointer;
                transition: .2s;
            }

            .gpf-shared-menu > a:hover,
            .gpf-shared-dropdown > summary:hover,
            .gpf-shared-dropdown[open] > summary {
                background: rgba(255,255,255,.09);
            }

            .gpf-shared-menu a[aria-current="page"] {
                background: rgba(169,215,243,.13);
                color: #c7e8ff !important;
            }

            .gpf-shared-dropdown {
                position: relative;
            }

            .gpf-shared-dropdown > summary {
                list-style: none;
            }

            .gpf-shared-dropdown > summary::-webkit-details-marker {
                display: none;
            }

            .gpf-shared-dropdown > summary::after {
                content: "⌄";
                color: #a9d7f3;
            }

            .gpf-shared-dropdown-panel {
                position: absolute;
                top: calc(100% + 12px);
                inset-inline-start: 0;
                min-width: 270px;
                padding: 9px;
                background: #14283e;
                border: 1px solid rgba(255,255,255,.16);
                border-radius: 14px;
                box-shadow: 0 18px 45px rgba(0,0,0,.35);
            }

            .gpf-shared-dropdown-panel a,
            .gpf-shared-pending {
                display: block;
                padding: 13px 12px;
                color: #e6eef7 !important;
                font-size: 13px;
                border-radius: 8px;
                text-decoration: none !important;
                white-space: normal;
            }

            .gpf-shared-dropdown-panel a:hover {
                background: rgba(169,215,243,.12);
            }

            .gpf-shared-pending {
                opacity: .55;
                cursor: default;
            }

            .gpf-shared-pending small {
                display: block;
                margin-top: 4px;
                font-size: 11px;
            }

            .gpf-shared-menu .gpf-book {
                margin-inline-start: 8px;
                padding: 12px 20px;
                border-radius: 10px;
                background: linear-gradient(
                    135deg,
                    #d0ecff,
                    #90c9ee
                );
                color: #10253c !important;
                font-weight: 700;
            }

            .gpf-shared-menu .gpf-book:hover {
                background: #e7f5ff;
            }

            #gpf-shared-menu-toggle {
                display: none;
            }

            /* MOBILE RESPONSIVE DESIGN */

            @media (max-width: 850px) {

                .gpf-shared-header {
                    top: 5px !important;
                    width: calc(100% - 16px);
                    margin: 6px auto !important;
                    border-radius: 15px;
                }

                .gpf-shared-topbar {
                    padding: 12px;
                    flex-wrap: wrap;
                    gap: 10px;
                }

                .gpf-shared-logo {
                    width: 42px;
                    height: 42px;
                }

                .gpf-shared-name {
                    font-size: 12px;
                }

                .gpf-shared-name small {
                    font-size: 9px;
                }

                .gpf-shared-tools {
                    width: 100%;
                    justify-content: space-between;
                }

                .gpf-shared-nav-wrap {
                    display: flex;
                    justify-content: flex-end;
                    flex-wrap: wrap;
                    padding: 9px 12px;
                }

                #gpf-shared-menu-toggle {
                    display: inline-flex;
                    padding: 9px 14px;
                    min-height: 38px;
                    color: white;
                    background: rgba(255,255,255,.05);
                    border: 1px solid rgba(255,255,255,.16);
                    border-radius: 9px;
                }

                .gpf-shared-menu {
                    display: none;
                    width: 100%;
                    max-height: 55vh;
                    overflow-y: auto;
                    flex-direction: column;
                    align-items: stretch;
                    justify-content: flex-start;
                    padding-top: 10px;
                }

                .gpf-shared-menu.is-open {
                    display: flex;
                }

                .gpf-shared-menu > a,
                .gpf-shared-dropdown > summary {
                    padding: 13px;
                    font-size: 14px;
                }

                .gpf-shared-dropdown-panel {
                    position: static;
                    width: 100%;
                    min-width: 0;
                    box-shadow: none;
                    background: rgba(255,255,255,.04);
                    box-sizing: border-box;
                }

                .gpf-shared-menu .gpf-book {
                    margin: 5px 0 0;
                    justify-content: center;
                }

            }

            @media print {

                .gpf-shared-header,
                .gpf-world {
                    display: none !important;
                }

            }

        `;

        document.head.appendChild(style);

        /* =====================================
           EXISTING WEBSITE HEADER
        ===================================== */

        const oldHeader = document.querySelector(

            ".site-header, .nk-header, body > header"

        );

        const oldLanguage =

            oldHeader?.querySelector("#gpf-language");

        const header = document.createElement("header");

        header.className =

            "site-header gpf-shared-header";

        /* =====================================
           NEW SHARED HEADER
        ===================================== */

        header.innerHTML = `

            <div class="gpf-shared-topbar">

                <a class="gpf-shared-brand"
                   href="/index.html">

                    <img
                        class="gpf-shared-logo"
                        src="/images/logo.jpg"
                        alt="Georgian Paragliding Federation"
                        width="52"
                        height="52"
                    >

                    <span class="gpf-shared-name">

                        საქართველოს პარაგლაიდინგის ფედერაცია

                        <small data-no-translate>
                            GEORGIAN PARAGLIDING FEDERATION
                        </small>

                    </span>

                </a>

                <div class="gpf-shared-tools">

                    <div class="gpf-language-bar">

                        <span
                            id="gpf-shared-flag"
                            aria-hidden="true"
                        >
                            🇬🇪
                        </span>

                        <select
                            id="gpf-language"
                            aria-label="აირჩიეთ ენა"
                        >

                            <option value="ka">
                                ქართული
                            </option>

                            <option value="en">
                                English
                            </option>

                            <option value="fr">
                                Français
                            </option>

                            <option value="ar">
                                العربية
                            </option>

                            <option value="zh">
                                中文
                            </option>

                        </select>

                    </div>

                    <div class="gpf-shared-social">

                        <a
                            href="https://www.facebook.com/GeorgianParaglidingFederation/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Facebook"
                        >

                            <svg viewBox="0 0 24 24"
                                 aria-hidden="true">

                                <path
                                    fill="currentColor"
                                    d="M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.7 0-4.2 1.6-4.2 4.3V10H8v3h2.6v8H14z"
                                />

                            </svg>

                        </a>

                        <a
                            href="https://www.instagram.com/georgian_paragliding_fed/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                        >

                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.8"
                                aria-hidden="true"
                            >

                                <rect
                                    x="3"
                                    y="3"
                                    width="18"
                                    height="18"
                                    rx="5"
                                />

                                <circle
                                    cx="12"
                                    cy="12"
                                    r="4"
                                />

                                <circle
                                    cx="17.5"
                                    cy="6.5"
                                    r="1"
                                    fill="currentColor"
                                    stroke="none"
                                />

                            </svg>

                        </a>

                    </div>

                </div>

            </div>

            <div class="gpf-shared-nav-wrap">

                <button
                    id="gpf-shared-menu-toggle"
                    type="button"
                    aria-expanded="false"
                    aria-controls="gpf-shared-menu"
                    data-label="menu"
                    data-no-translate
                >

                    მენიუ ☰

                </button>

                <nav
                    class="gpf-shared-menu"
                    id="gpf-shared-menu"
                    aria-label="მთავარი მენიუ"
                >

                    <a
                        href="/index.html"
                        data-label="home"
                        data-no-translate
                    >
                        მთავარი
                    </a>

                    <!-- FEDERATION -->

                    <details class="gpf-shared-dropdown">

                        <summary>

                            <span
                                data-label="federation"
                                data-no-translate
                            >
                                ფედერაცია
                            </span>

                        </summary>

                        <div class="gpf-shared-dropdown-panel">

                            <a href="/about.html"
                               data-label="about"
                               data-no-translate>
                                ჩვენ შესახებ
                            </a>

                            <a href="/news.html"
                               data-label="news"
                               data-no-translate>
                                სიახლეები
                            </a>

                            <a href="/document.html"
                               data-label="documents"
                               data-no-translate>
                                დოკუმენტები
                            </a>

                        </div>

                    </details>

                    <!-- FLYING IN GEORGIA -->

                    <details class="gpf-shared-dropdown">

                        <summary>

                            <span
                                data-label="flying"
                                data-no-translate
                            >
                                ფრენა საქართველოში
                            </span>

                        </summary>

                        <div class="gpf-shared-dropdown-panel">

                            <a href="/airspaces.html"
                               data-label="airspaces"
                               data-no-translate>
                                საჰაერო სივრცეები
                            </a>

                            <a href="/Needtoknow.html"
                               data-label="info"
                               data-no-translate>
                                საჭირო ინფორმაცია
                            </a>

                            <a href="/index.html#locations"
                               data-label="locations"
                               data-no-translate>
                                საფრენი ადგილები
                            </a>

                            <a href="/pilots.html"
                               data-label="pilots"
                               data-no-translate>
                                გაიცანი ჩვენი პილოტები
                            </a>

                        </div>

                    </details>

                    <!-- DIGITAL SERVICES -->

                    <details class="gpf-shared-dropdown">

                        <summary>

                            <span
                                data-label="services"
                                data-no-translate
                            >
                                ციფრული სერვისები
                            </span>

                        </summary>

                        <div class="gpf-shared-dropdown-panel">

                            <a href="/active-licenses.html"
                               data-label="licenses"
                               data-no-translate>
                                პილოტების ლიცენზიები
                            </a>

                            <a href="/foreign-pilot-registration.html"
                               data-label="foreign"
                               data-no-translate>
                                უცხოელი პილოტების რეგისტრაცია
                            </a>

                        </div>

                    </details>

                    <!-- GALLERY -->

                    <a href="/gallery.html"
                       data-label="gallery"
                       data-no-translate>
                        გალერეა
                    </a>

                    <!-- CONTACT -->

                    <a href="/contact.html"
                       data-label="contact"
                       data-no-translate>
                        კონტაქტი
                    </a>

                    <!-- BOOK YOUR FLIGHT -->

                    <a
                        href="/BookYourFlight.html"
                        class="gpf-book"
                        data-label="booking"
                        data-no-translate
                    >
                        დაგეგმე შენი თავგადასავალი ↗
                    </a>

                </nav>

            </div>

        `;

        /* =====================================
           PRESERVE LANGUAGE SELECTOR
        ===================================== */

        if (oldLanguage) {

            header.querySelector("#gpf-language")
                .replaceWith(oldLanguage);

        }

        if (oldHeader) {

            oldHeader.replaceWith(header);

        } else {

            document.body.prepend(header);

        }

        /* =====================================
           CURRENT PAGE
        ===================================== */

        const page =

            location.pathname
                .split("/")
                .pop()

            || "index.html";

        header.querySelectorAll("nav a")
            .forEach(link => {

                const url = new URL(link.href);

                const filename =

                    url.pathname
                        .split("/")
                        .pop();

                if (

                    filename.toLowerCase() ===
                    page.toLowerCase() &&

                    !url.hash

                ) {

                    link.setAttribute(
                        "aria-current",
                        "page"
                    );

                }

            });

        /* =====================================
           DROPDOWN MENU CONTROLS
        ===================================== */

        const dropdowns = [

            ...header.querySelectorAll(
                ".gpf-shared-dropdown"
            )

        ];

        dropdowns.forEach(dropdown => {

            dropdown.addEventListener("toggle", () => {

                if (!dropdown.open) return;

                dropdowns.forEach(other => {

                    if (dropdown !== other) {

                        other.open = false;

                    }

                });

            });

        });

        const menu = header.querySelector(
            "#gpf-shared-menu"
        );

        const toggle = header.querySelector(
            "#gpf-shared-menu-toggle"
        );

        function closeMenu() {

            menu.classList.remove("is-open");

            toggle.setAttribute(
                "aria-expanded",
                "false"
            );

            dropdowns.forEach(item => {

                item.open = false;

            });

        }

        toggle.addEventListener("click", () => {

            const open = menu.classList.toggle(
                "is-open"
            );

            toggle.setAttribute(
                "aria-expanded",
                String(open)
            );

        });

        document.addEventListener("click", event => {

            if (!header.contains(event.target)) {

                closeMenu();

            }

            dropdowns.forEach(item => {

                if (!item.contains(event.target)) {

                    item.open = false;

                }

            });

        });

        menu.addEventListener("click", event => {

            if (event.target.closest("a")) {

                closeMenu();

            }

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                closeMenu();

            }

        });

        /* =====================================
           MULTILINGUAL NAVIGATION
        ===================================== */

        const keys = [

            "menu",
            "home",
            "federation",
            "about",
            "news",
            "documents",
            "flying",
            "airspaces",
            "info",
            "locations",
            "pilots",
            "services",
            "licenses",
            "foreign",
            "upcoming",
            "gallery",
            "contact",
            "booking"

        ];

        const translations = {

            ka: [

                "მენიუ ☰",
                "მთავარი",
                "ფედერაცია",
                "ჩვენ შესახებ",
                "სიახლეები",
                "დოკუმენტები",
                "ფრენა საქართველოში",
                "საჰაერო სივრცეები",
                "საჭირო ინფორმაცია",
                "საფრენი ადგილები",
                "გაიცანი ჩვენი პილოტები",
                "ციფრული სერვისები",
                "პილოტების ლიცენზიები",
                "უცხოელი პილოტების რეგისტრაცია",
                "მზადების პროცესში",
                "გალერეა",
                "კონტაქტი",
                "დაგეგმე შენი თავგადასავალი ↗"

            ],

            en: [

                "Menu ☰",
                "Home",
                "Federation",
                "About Us",
                "News",
                "Documents",
                "Flying in Georgia",
                "Airspaces",
                "Need to Know",
                "Flying Sites",
                "Meet Our Pilots",
                "Digital Services",
                "Pilot Licences",
                "Foreign Pilot Registration",
                "Under development",
                "Gallery",
                "Contact",
                "Plan Your Adventure ↗"

            ],

            fr: [

                "Menu ☰",
                "Accueil",
                "Fédération",
                "À propos",
                "Actualités",
                "Documents",
                "Voler en Géorgie",
                "Espaces aériens",
                "Informations utiles",
                "Sites de vol",
                "Rencontrez nos pilotes",
                "Services numériques",
                "Licences de pilotes",
                "Inscription des pilotes étrangers",
                "En développement",
                "Galerie",
                "Contact",
                "Préparez votre aventure ↗"

            ],

            ar: [

                "القائمة ☰",
                "الرئيسية",
                "الاتحاد",
                "من نحن",
                "الأخبار",
                "الوثائق",
                "الطيران في جورجيا",
                "المجالات الجوية",
                "معلومات مهمة",
                "مواقع الطيران",
                "تعرّف على طيارينا",
                "الخدمات الرقمية",
                "تراخيص الطيارين",
                "تسجيل الطيارين الأجانب",
                "قيد التطوير",
                "معرض الصور",
                "اتصل بنا",
                "خطط لمغامرتك ↗"

            ],

            zh: [

                "菜单 ☰",
                "首页",
                "协会",
                "关于我们",
                "新闻",
                "文件",
                "在格鲁吉亚飞行",
                "空域",
                "须知",
                "飞行地点",
                "认识我们的飞行员",
                "数字服务",
                "飞行员执照",
                "外国飞行员注册",
                "开发中",
                "图库",
                "联系方式",
                "规划你的冒险 ↗"

            ]

        };

        const flags = {

            ka: "🇬🇪",
            en: "🇬🇧",
            fr: "🇫🇷",
            ar: "🇸🇦",
            zh: "🇨🇳"

        };

        const navigationLabels = {

            ka: "მთავარი მენიუ",
            en: "Main navigation",
            fr: "Navigation principale",
            ar: "القائمة الرئيسية",
            zh: "主导航"

        };

        /* =====================================
           UPDATE THE WHOLE NAVIGATION LANGUAGE
        ===================================== */

        function updateLanguage() {

            const language =

                document.documentElement.lang
                    .split("-")[0];

            const selectedLanguage =

                translations[language]
                    ? language
                    : "ka";

            const text =

                translations[selectedLanguage];

            const flag = header.querySelector(

                "#gpf-shared-flag"

            );

            if (flag) {

                const value =

                    flags[selectedLanguage];

                if (flag.textContent !== value) {

                    flag.textContent = value;

                }

            }

            const languageSelector =

                header.querySelector("#gpf-language");

            if (languageSelector) {

                languageSelector.value =

                    selectedLanguage;

            }

            menu.setAttribute(

                "aria-label",

                navigationLabels[selectedLanguage]

            );

            header.querySelectorAll("[data-label]")
                .forEach(element => {

                    const index = keys.indexOf(

                        element.dataset.label

                    );

                    if (index >= 0) {

                        const translated = text[index];

                        if (
                            element.textContent !==
                            translated
                        ) {

                            element.textContent =
                                translated;

                        }

                    }

                });

            /* Preserve selected language in links */

            header.querySelectorAll('a[href^="/"]')
                .forEach(link => {

                    const url = new URL(link.href);

                    url.searchParams.set(

                        "lang",

                        selectedLanguage

                    );

                    link.href =

                        url.pathname +

                        url.search +

                        url.hash;

                });

        }

        /* =====================================
           WATCH LANGUAGE CHANGES
        ===================================== */

        new MutationObserver(updateLanguage).observe(

            document.documentElement,

            {

                attributes: true,

                attributeFilter: ["lang"]

            }

        );

        document.addEventListener(

            "gpf:languagechange",

            updateLanguage

        );

        document.addEventListener(

            "gpf:languagesready",

            updateLanguage

        );

        updateLanguage();

        /* =====================================
           LOAD UNIFIED TRANSLATION SYSTEM
        ===================================== */

        if (

            !document.querySelector(
                'script[src*="languages.js"]'
            ) &&

            !window.GPFLanguagesLoading

        ) {

            const languageScript =

                document.createElement("script");

            languageScript.src =

                "/languages.js?v=20261225-3";

            languageScript.async = false;

            languageScript.onerror = () => {

                console.error(

                    "GPF: Translation system failed to load."

                );

            };

            document.body.appendChild(

                languageScript

            );

        }

    }

    /* =====================================
       INITIALIZE WEBSITE
    ===================================== */

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            init,

            { once: true }

        );

    } else {

        init();

    }

})();
