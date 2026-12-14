// ========================================
// BURGER MENU — RU / EN
// ========================================

document.addEventListener('DOMContentLoaded', () => {

    const header = document.querySelector('.header');
    const burger = document.querySelector('.burger');
    const menu = document.querySelector('.header__menu');
    const overlay = document.querySelector('.header__overlay');
    const logo = document.querySelector('.header .logo');

    const menuLinks = document.querySelectorAll(
        '.header__menu-link'
    );

    const contactButton = document.querySelector(
        '.header__contact-btn'
    );

    const socialLinks = document.querySelectorAll(
        '.header__social-link'
    );

    const mobileScreen = window.matchMedia(
        '(max-width: 1024px)'
    );

    if (!header || !burger || !menu || !overlay) {
        return;
    }

    // ====================================
    // ОПРЕДЕЛЕНИЕ ЯЗЫКА
    // ====================================

    const isEnglish = document.documentElement.lang
        .toLowerCase()
        .split('-')[0] === 'en';

    const menuTexts = isEnglish
        ? {
            open: 'Open menu',
            close: 'Close menu'
        }
        : {
            open: 'Открыть меню',
            close: 'Закрыть меню'
        };

    let isMenuOpen = false;

    // ====================================
    // ВЫСОТА ХЕДЕРА
    // ====================================

    function updateHeaderHeight() {

        const headerHeight = header.offsetHeight;

        header.style.setProperty(
            '--header-height',
            `${headerHeight}px`
        );

    }

    // ====================================
    // ОТКРЫТИЕ МЕНЮ
    // ====================================

    function openMenu() {

        if (!mobileScreen.matches || isMenuOpen) {
            return;
        }

        updateHeaderHeight();

        isMenuOpen = true;

        burger.classList.add('burger--active');

        menu.classList.add('header__menu--active');

        overlay.classList.add('header__overlay--active');

        document.body.classList.add('menu-open');

        burger.setAttribute('aria-expanded', 'true');

        burger.setAttribute('aria-label', menuTexts.close);

        menu.removeAttribute('inert');

        menu.setAttribute('aria-hidden', 'false');

        requestAnimationFrame(() => {

            if (!isMenuOpen) return;

            const activeLink = menu.querySelector(
                '.header__menu-link--active'
            );

            const firstLink = menu.querySelector(
                '.header__menu-link'
            );

            const focusTarget = activeLink || firstLink;

            focusTarget?.focus({
                preventScroll: true
            });

        });

    }

    // ====================================
    // ЗАКРЫТИЕ МЕНЮ
    // ====================================

    function closeMenu(returnFocus = true) {

        isMenuOpen = false;

        burger.classList.remove('burger--active');

        menu.classList.remove('header__menu--active');

        overlay.classList.remove('header__overlay--active');

        document.body.classList.remove('menu-open');

        burger.setAttribute('aria-expanded', 'false');

        burger.setAttribute('aria-label', menuTexts.open);

        if (mobileScreen.matches) {

            if (
                returnFocus ||
                menu.contains(document.activeElement)
            ) {

                burger.focus({
                    preventScroll: true
                });

            }

            menu.setAttribute('inert', '');

            menu.setAttribute('aria-hidden', 'true');

        } else {

            menu.removeAttribute('inert');

            menu.removeAttribute('aria-hidden');

        }

    }

    // ====================================
    // ПЕРЕКЛЮЧЕНИЕ БУРГЕРА
    // ====================================

    burger.addEventListener('click', () => {

        if (isMenuOpen) {
            closeMenu();
        } else {
            openMenu();
        }

    });

    // ====================================
    // ЗАКРЫТИЕ ПО ОВЕРЛЕЮ
    // ====================================

    overlay.addEventListener('click', () => {

        closeMenu();

    });

    // ====================================
    // ЗАКРЫТИЕ ПО ЛОГОТИПУ
    // ====================================

    logo?.addEventListener('click', () => {

        if (isMenuOpen) {
            closeMenu(false);
        }

    });

    // ====================================
    // ЗАКРЫТИЕ ПРИ ВЫБОРЕ РАЗДЕЛА
    // ====================================

    menuLinks.forEach(link => {

        link.addEventListener('click', () => {

            if (isMenuOpen) {
                closeMenu(false);
            }

        });

    });

    // ====================================
    // ОТКРЫТИЕ ФОРМЫ СВЯЗИ
    // ====================================

    contactButton?.addEventListener('click', () => {

        if (isMenuOpen) {
            closeMenu(true);
        }

    });

    // ====================================
    // СОЦИАЛЬНЫЕ ССЫЛКИ
    // ====================================

    socialLinks.forEach(link => {

        link.addEventListener('click', () => {

            if (isMenuOpen) {
                closeMenu(false);
            }

        });

    });

    // ====================================
    // ЗАКРЫТИЕ ПО ESCAPE
    // ====================================

    document.addEventListener('keydown', event => {

        if (
            event.key === 'Escape' &&
            isMenuOpen
        ) {

            event.preventDefault();

            closeMenu();

        }

    });

    // ====================================
    // УПРАВЛЕНИЕ С КЛАВИАТУРЫ
    // ====================================

    document.addEventListener('keydown', event => {

        if (
            !isMenuOpen ||
            event.key !== 'Tab'
        ) {
            return;
        }

        const focusableElements = Array.from(
            header.querySelectorAll(
                'a[href], button:not(:disabled)'
            )
        ).filter(element => {

            return (
                element.getClientRects().length > 0 &&
                !element.closest('[inert]')
            );

        });

        if (!focusableElements.length) return;

        const firstElement = focusableElements[0];

        const lastElement =
            focusableElements[focusableElements.length - 1];

        if (
            event.shiftKey &&
            document.activeElement === firstElement
        ) {

            event.preventDefault();

            lastElement.focus();

        } else if (
            !event.shiftKey &&
            document.activeElement === lastElement
        ) {

            event.preventDefault();

            firstElement.focus();

        }

    });

    // ====================================
    // АКТИВНЫЙ РАЗДЕЛ
    // ====================================

    const sections = Array.from(menuLinks)
        .map(link => {

            const href = link.getAttribute('href');

            return document.querySelector(href);

        })
        .filter(Boolean);

    function updateActiveSection() {

        let currentSection = 'home';

        const scrollPosition =
            window.scrollY + header.offsetHeight + 100;

        sections.forEach(section => {

            const sectionTop =
                section.getBoundingClientRect().top +
                window.scrollY;

            if (scrollPosition >= sectionTop) {
                currentSection = section.id;
            }

        });

        // Контакты при достижении конца страницы

        const isPageBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 5;

        if (
            isPageBottom &&
            document.getElementById('contacts')
        ) {
            currentSection = 'contacts';
        }

        menuLinks.forEach(link => {

            const isActive =
                link.getAttribute('href') ===
                `#${currentSection}`;

            link.classList.toggle(
                'header__menu-link--active',
                isActive
            );

            if (isActive) {

                link.setAttribute(
                    'aria-current',
                    'location'
                );

            } else {

                link.removeAttribute('aria-current');

            }

        });

    }

    // ====================================
    // ОТСЛЕЖИВАНИЕ ПРОКРУТКИ
    // ====================================

    let scrollFrame = null;

    window.addEventListener('scroll', () => {

        if (scrollFrame !== null) return;

        scrollFrame = requestAnimationFrame(() => {

            updateActiveSection();

            scrollFrame = null;

        });

    }, { passive: true });

    // ====================================
    // ИЗМЕНЕНИЕ ШИРИНЫ ЭКРАНА
    // ====================================

    function handleScreenChange() {

        closeMenu(false);

        updateHeaderHeight();

        updateActiveSection();

    }

    mobileScreen.addEventListener(
        'change',
        handleScreenChange
    );

    // ====================================
    // ИЗМЕНЕНИЕ ВЫСОТЫ ХЕДЕРА
    // ====================================

    const headerObserver = new ResizeObserver(() => {

        updateHeaderHeight();

    });

    headerObserver.observe(header);

    window.addEventListener(
        'resize',
        updateActiveSection
    );

    window.addEventListener(
        'load',
        updateActiveSection
    );

    // ====================================
    // ИНИЦИАЛИЗАЦИЯ
    // ====================================

    handleScreenChange();

});


// ========================================
// CONTACT MODAL — RU / EN
// ========================================

document.addEventListener('DOMContentLoaded', () => {

    // ====================================
    // ОПРЕДЕЛЕНИЕ ЯЗЫКА СТРАНИЦЫ
    // ====================================

    const language = document.documentElement.lang
        .toLowerCase()
        .split('-')[0];

    const isEnglish = language === 'en';

    // ====================================
    // ПЕРЕВОДЫ
    // ====================================

    const translations = {

        ru: {
            sending: 'Отправка...',
            submit: 'Отправить сообщение',
            serviceError:
                'Сервис отправки писем временно недоступен.',
            sendError:
                'Не удалось отправить сообщение. Попробуйте ещё раз.'
        },

        en: {
            sending: 'Sending...',
            submit: 'Send Message',
            serviceError:
                'The email service is temporarily unavailable.',
            sendError:
                'Unable to send your message. Please try again.'
        }

    };

    const texts = isEnglish
        ? translations.en
        : translations.ru;

    // ====================================
    // ЭЛЕМЕНТЫ МОДАЛЬНОГО ОКНА
    // ====================================

    const modal = document.getElementById(
        'contact-modal'
    );

    if (!modal) return;

    const modalDialog = modal.querySelector(
        '.modal__content'
    );

    const closeButtons = modal.querySelectorAll(
        '[data-modal-close]'
    );

    const openButtons = document.querySelectorAll(
        '.footer__contact-btn, .services__btn, .header__contact-btn, a[href="#contact-modal"]'
    );

    const form = modal.querySelector(
        '#contact-form'
    );

    const formContent = modal.querySelector(
        '.modal__form-content'
    );

    const formStatus = modal.querySelector(
        '#contact-modal-status'
    );

    const successBlock = modal.querySelector(
        '#contact-modal-success'
    );

    const successTitle = modal.querySelector(
        '#contact-success-title'
    );

    const submitBtn = form?.querySelector(
        '.modal__submit'
    );

    const submitText = submitBtn?.querySelector(
        'span'
    );

    if (
        !form ||
        !modalDialog ||
        !formContent ||
        !successBlock ||
        !successTitle ||
        !submitBtn ||
        !submitText
    ) {

        console.error(
            'Contact modal markup is incomplete.'
        );

        return;

    }

    // ====================================
    // НАСТРОЙКИ EMAILJS
    // ====================================

    const serviceID = 'service_vzf4p8r';

    const templateID = 'template_c148hgh';

    const publicKey = 's-VLMCYTS8ohoXnUP';

    // ====================================
    // ПЕРЕДАЧА ЯЗЫКА В EMAILJS
    // ====================================

    let languageInput = form.querySelector(
        'input[name="language"]'
    );

    if (!languageInput) {

        languageInput = document.createElement('input');

        languageInput.type = 'hidden';
        languageInput.name = 'language';

        form.appendChild(languageInput);

    }

    languageInput.value = isEnglish ? 'en' : 'ru';

    languageInput.defaultValue = languageInput.value;

    // ====================================
    // ОПРЕДЕЛЕНИЕ ЯЗЫКА АВТООТВЕТА
    // ====================================

    let englishInput = form.querySelector(
        'input[name="is_en"]'
    );

    if (isEnglish) {

        if (!englishInput) {

            englishInput = document.createElement('input');

            englishInput.type = 'hidden';
            englishInput.name = 'is_en';

            form.appendChild(englishInput);

        }

        englishInput.value = '1';

        englishInput.defaultValue = '1';

    } else if (englishInput) {

        englishInput.remove();

    }

    // ====================================
    // СОСТОЯНИЕ МОДАЛЬНОГО ОКНА
    // ====================================

    let previousFocus = null;
    let closeTimer = null;
    let successTimer = null;
    let focusTimer = null;
    let openFrame = null;

    let isSubmitting = false;
    let isShowingSuccess = false;

    let modalSession = 0;

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    submitText.textContent = texts.submit;

    // ====================================
    // ПРОВЕРКА СОСТОЯНИЯ ОКНА
    // ====================================

    function isContactModalOpen() {

        return (
            !modal.hidden &&
            modal.getAttribute('aria-hidden') === 'false'
        );

    }

    // ====================================
    // ВОССТАНОВЛЕНИЕ ФОРМЫ
    // ====================================

    function restoreContactForm() {

        clearTimeout(successTimer);

        isShowingSuccess = false;

        successBlock.hidden = true;

        formContent.hidden = false;

        formContent.classList.remove(
            'modal__form-content--hide'
        );

        modalDialog.setAttribute(
            'aria-labelledby',
            'contact-modal-title'
        );

        if (formStatus) {
            formStatus.textContent = '';
        }

        submitBtn.disabled = isSubmitting;

        submitText.textContent = isSubmitting
            ? texts.sending
            : texts.submit;

    }

    // ====================================
    // ОТКРЫТИЕ МОДАЛЬНОГО ОКНА
    // ====================================

    function openModal() {

        if (
            isContactModalOpen() ||
            openFrame !== null
        ) {
            return;
        }

        clearTimeout(closeTimer);
        clearTimeout(focusTimer);

        previousFocus = document.activeElement;

        restoreContactForm();

        modal.hidden = false;

        modalDialog.scrollTop = 0;

        document.body.classList.add('modal-open');

        openFrame = requestAnimationFrame(() => {

            openFrame = null;

            modal.classList.add('modal--active');

            modal.setAttribute(
                'aria-hidden',
                'false'
            );

            focusTimer = setTimeout(() => {

                if (isContactModalOpen()) {

                    modal.querySelector(
                        '.modal__close'
                    )?.focus();

                }

            }, reducedMotion.matches ? 0 : 100);

        });

    }

    // ====================================
    // ЗАКРЫТИЕ МОДАЛЬНОГО ОКНА
    // ====================================

    function closeModal() {

        if (
            !isContactModalOpen() &&
            openFrame === null
        ) {
            return;
        }

        modalSession++;

        clearTimeout(closeTimer);
        clearTimeout(successTimer);
        clearTimeout(focusTimer);

        if (openFrame !== null) {

            cancelAnimationFrame(openFrame);

            openFrame = null;

        }

        modal.classList.remove('modal--active');

        document.body.classList.remove('modal-open');

        if (previousFocus?.isConnected) {
            previousFocus.focus();
        }

        modal.setAttribute(
            'aria-hidden',
            'true'
        );

        closeTimer = setTimeout(() => {

            modal.hidden = true;

            restoreContactForm();

        }, reducedMotion.matches ? 0 : 400);

    }

    // ====================================
    // КНОПКИ ОТКРЫТИЯ
    // ====================================

    openButtons.forEach(button => {

        button.addEventListener('click', event => {

            event.preventDefault();

            openModal();

        });

    });

    // ====================================
    // КНОПКИ ЗАКРЫТИЯ И ОВЕРЛЕЙ
    // ====================================

    closeButtons.forEach(button => {

        button.addEventListener(
            'click',
            closeModal
        );

    });

    // ====================================
    // ЗАКРЫТИЕ ПО ESCAPE
    // ====================================

    document.addEventListener('keydown', event => {

        if (!isContactModalOpen()) return;

        if (event.key === 'Escape') {

            event.preventDefault();

            closeModal();

        }

    });

    // ====================================
    // УДЕРЖАНИЕ ФОКУСА В МОДАЛЬНОМ ОКНЕ
    // ====================================

    modal.addEventListener('keydown', event => {

        if (
            event.key !== 'Tab' ||
            !isContactModalOpen()
        ) {
            return;
        }

        const focusableElements = Array.from(
            modal.querySelectorAll(
                'button:not(:disabled), ' +
                'input:not(:disabled):not([type="hidden"]), ' +
                'textarea:not(:disabled), ' +
                'a[href]'
            )
        ).filter(element => {

            return (
                !element.closest('[hidden]') &&
                element.getClientRects().length > 0
            );

        });

        if (!focusableElements.length) return;

        const firstElement = focusableElements[0];

        const lastElement =
            focusableElements[focusableElements.length - 1];

        if (
            event.shiftKey &&
            (
                document.activeElement === firstElement ||
                !focusableElements.includes(
                    document.activeElement
                )
            )
        ) {

            event.preventDefault();

            lastElement.focus();

        } else if (
            !event.shiftKey &&
            document.activeElement === lastElement
        ) {

            event.preventDefault();

            firstElement.focus();

        }

    });

    // ====================================
    // ПОКАЗ ПОДТВЕРЖДЕНИЯ
    // ====================================

    function showSuccessMessage() {

        isShowingSuccess = true;

        submitBtn.disabled = true;

        formContent.classList.add(
            'modal__form-content--hide'
        );

        clearTimeout(successTimer);

        successTimer = setTimeout(() => {

            if (!isContactModalOpen()) return;

            formContent.hidden = true;

            successBlock.hidden = false;

            modalDialog.setAttribute(
                'aria-labelledby',
                'contact-success-title'
            );

            modalDialog.scrollTop = 0;

            successTitle.focus({
                preventScroll: true
            });

        }, reducedMotion.matches ? 0 : 300);

    }

    // ====================================
    // ОЧИСТКА ОШИБКИ ПРИ ВВОДЕ
    // ====================================

    form.addEventListener('input', () => {

        if (formStatus && !isSubmitting) {

            formStatus.textContent = '';

        }

    });

    // ====================================
    // ОТПРАВКА ФОРМЫ — EMAILJS
    // ====================================

    form.addEventListener('submit', async event => {

        event.preventDefault();

        // Защита от повторной отправки

        if (isSubmitting || isShowingSuccess) {
            return;
        }

        // Проверка заполнения формы

        if (!form.checkValidity()) {

            form.reportValidity();

            return;

        }

        // Проверка подключения EmailJS

        if (
            !window.emailjs ||
            typeof window.emailjs.sendForm !== 'function'
        ) {

            if (formStatus) {

                formStatus.textContent =
                    texts.serviceError;

            }

            return;

        }

        const currentSession = modalSession;

        const fields = form.querySelectorAll(
            'input:not([type="hidden"]), textarea'
        );

        // Передача текущего языка

        languageInput.value = isEnglish
            ? 'en'
            : 'ru';

        if (isEnglish && englishInput) {
            englishInput.value = '1';
        }

        // Блокировка повторной отправки

        isSubmitting = true;

        submitBtn.disabled = true;

        submitText.textContent = texts.sending;

        form.setAttribute('aria-busy', 'true');

        fields.forEach(field => {

            field.readOnly = true;

        });

        if (formStatus) {

            formStatus.textContent = '';

        }

        try {

            // Отправка сообщения

            await window.emailjs.sendForm(
                serviceID,
                templateID,
                form,
                {
                    publicKey: publicKey
                }
            );

            // Очистка формы

            form.reset();

            // Показ подтверждения

            if (
                currentSession === modalSession &&
                isContactModalOpen()
            ) {

                showSuccessMessage();

            }

        } catch (error) {

            console.error('EmailJS error:', error);

            // Сохраняем введённые данные при ошибке

            if (
                formStatus &&
                currentSession === modalSession &&
                isContactModalOpen()
            ) {

                formStatus.textContent =
                    texts.sendError;

            }

        } finally {

            // Восстановление кнопки

            isSubmitting = false;

            submitBtn.disabled = isShowingSuccess;

            submitText.textContent = texts.submit;

            form.removeAttribute('aria-busy');

            fields.forEach(field => {

                field.readOnly = false;

            });

        }

    });

});


// ========================================
// ИНТЕРАКТИВНЫЙ СНЕГ — HEADER И HERO
// ========================================

(function () {

    'use strict';

    function initSnow() {

        const canvas = document.getElementById('snow');

        const header = document.querySelector('.header');

        const hero = document.querySelector('.hero');

        if (!canvas || !hero) return;

        const ctx = canvas.getContext('2d');

        if (!ctx) return;

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        );

        // ====================================
        // НАСТРОЙКИ СНЕГА
        // ====================================

        const settings = {

            desktopCount: 1250,
            tabletCount: 900,
            mobileCount: 620,

            wind: 8,

            mouseRadius: 110,
            mouseForce: 650,

            clickRadius: 150,
            clickForce: 320,

            maxSnowHeight: 25,
            mobileSnowHeight: 15,

            pileStep: 4,

            maxParticles: 300,

            // Тёплые оттенки снега

            colors: [
                '255, 248, 238',
                '255, 245, 230',
                '245, 230, 211'
            ]

        };

        let width = 0;
        let height = 0;
        let snowLimit = 0;

        let flakes = [];
        let particles = [];
        let snowPile = [];

        let animationId = null;
        let previousTime = 0;
        let isVisible = true;

        const mouse = {

            x: -1000,
            y: -1000,
            active: false,
            lastMove: 0

        };

        // ====================================
        // СЛУЧАЙНОЕ ЧИСЛО
        // ====================================

        function random(min, max) {

            return Math.random() * (max - min) + min;

        }

        // ====================================
        // ОГРАНИЧЕНИЕ ЗНАЧЕНИЯ
        // ====================================

        function clamp(value, min, max) {

            return Math.max(
                min,
                Math.min(max, value)
            );

        }

        // ====================================
        // СЛУЧАЙНЫЙ ОТТЕНОК СНЕГА
        // ====================================

        function getSnowColor() {

            return settings.colors[
                Math.floor(
                    Math.random() * settings.colors.length
                )
            ];

        }

        // ====================================
        // КОЛИЧЕСТВО СНЕЖИНОК
        // ====================================

        function getFlakeCount() {

            if (width <= 639) {
                return settings.mobileCount;
            }

            if (width <= 1024) {
                return settings.tabletCount;
            }

            return settings.desktopCount;

        }

        // ====================================
        // СОЗДАНИЕ СНЕЖИНКИ
        // ====================================

        function createFlake(initial = false) {

            const depth = Math.random();

            let radius;
            let speed;
            let opacity;
            let swing;
            let twinkle;

            // 60% — мелкие снежинки

            if (depth < 0.6) {

                radius = random(0.5, 1.1);
                speed = random(15, 28);
                opacity = random(0.35, 0.65);
                swing = random(3, 10);
                twinkle = false;

            }

            // 30% — средние снежинки

            else if (depth < 0.9) {

                radius = random(1.1, 1.7);
                speed = random(25, 40);
                opacity = random(0.55, 0.85);
                swing = random(6, 15);
                twinkle = false;

            }

            // 10% — снежинки с мерцанием

            else {

                radius = random(1.7, 2.2);
                speed = random(35, 50);
                opacity = random(0.75, 1);
                swing = random(8, 20);
                twinkle = true;

            }

            return {

                x: random(0, width),

                y: initial
                    ? random(0, height)
                    : random(-60, -5),

                radius: radius,
                speed: speed,
                opacity: opacity,
                swing: swing,

                color: getSnowColor(),

                phase: random(0, Math.PI * 2),
                swingSpeed: random(0.4, 1.2),

                twinkle: twinkle,
                twinklePhase: random(0, Math.PI * 2),
                twinkleSpeed: random(1, 2.5),

                vx: 0,
                vy: 0

            };

        }

        // ====================================
        // РАЗМЕР CANVAS
        // ====================================

        function resizeCanvas() {

            const oldWidth = width;
            const oldHeight = height;
            const oldPile = snowPile;

            const heroRect = hero.getBoundingClientRect();

            width = Math.max(
                1,
                document.documentElement.clientWidth
            );

            height = Math.max(
                1,
                Math.floor(heroRect.bottom + window.scrollY)
            );

            const dpr = Math.min(
                window.devicePixelRatio || 1,
                2
            );

            canvas.width = Math.round(width * dpr);

            canvas.height = Math.round(height * dpr);

            canvas.style.width = width + 'px';

            canvas.style.height = height + 'px';

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            snowLimit = width <= 639
                ? settings.mobileSnowHeight
                : settings.maxSnowHeight;

            const columns = Math.ceil(
                width / settings.pileStep
            ) + 1;

            // Сохраняем сугробы при изменении экрана

            snowPile = Array.from(
                { length: columns },
                (_, index) => {

                    if (!oldPile.length) return 0;

                    const oldIndex = Math.round(
                        index / (columns - 1) *
                        (oldPile.length - 1)
                    );

                    return Math.min(
                        oldPile[oldIndex] || 0,
                        snowLimit
                    );

                }
            );

            if (oldWidth && oldHeight) {

                flakes.forEach(flake => {

                    flake.x *= width / oldWidth;

                    flake.y *= height / oldHeight;

                });

            }

            const count = getFlakeCount();

            flakes.length = Math.min(
                flakes.length,
                count
            );

            while (flakes.length < count) {

                flakes.push(createFlake(true));

            }

            particles = [];

            resetMouse();

        }

        // ====================================
        // ИНДЕКС УЧАСТКА СУГРОБА
        // ====================================

        function getPileIndex(x) {

            return clamp(
                Math.floor(x / settings.pileStep),
                0,
                snowPile.length - 1
            );

        }

        // ====================================
        // ВЫСОТА СНЕГА
        // ====================================

        function getGround(x) {

            return height - snowPile[getPileIndex(x)];

        }

        // ====================================
        // ПОСТЕПЕННОЕ НАКОПЛЕНИЕ СНЕГА
        // ====================================

        function addSnow(x, amount) {

            const index = getPileIndex(x);

            for (let i = -3; i <= 3; i++) {

                const position = index + i;

                if (
                    position < 0 ||
                    position >= snowPile.length
                ) {
                    continue;
                }

                const weight = 1 - Math.abs(i) / 4;

                snowPile[position] = Math.min(
                    snowLimit,
                    snowPile[position] + amount * weight
                );

            }

        }

        // ====================================
        // СГЛАЖИВАНИЕ СУГРОБОВ
        // ====================================

        function smoothSnowPile(dt) {

            const smoothing = Math.min(
                2 * dt,
                0.15
            );

            for (let i = 1; i < snowPile.length; i++) {

                const difference =
                    snowPile[i - 1] - snowPile[i];

                const movement =
                    difference * smoothing;

                snowPile[i - 1] -= movement;

                snowPile[i] += movement;

            }

        }

        // ====================================
        // ОТРИСОВКА МОЛОЧНЫХ СУГРОБОВ
        // ====================================

        function drawSnowPile() {

            if (!snowPile.some(value => value > 0.1)) {
                return;
            }

            const gradient = ctx.createLinearGradient(
                0,
                height - snowLimit,
                0,
                height
            );

            gradient.addColorStop(
                0,
                'rgba(255, 253, 248, 0.98)'
            );

            gradient.addColorStop(
                0.5,
                'rgba(255, 248, 238, 0.96)'
            );

            gradient.addColorStop(
                1,
                'rgba(245, 230, 211, 0.95)'
            );

            ctx.beginPath();

            ctx.moveTo(0, height);

            ctx.lineTo(
                0,
                height - snowPile[0]
            );

            for (let i = 1; i < snowPile.length; i++) {

                const x = i * settings.pileStep;

                const y = height - snowPile[i];

                const previousX =
                    (i - 1) * settings.pileStep;

                const previousY =
                    height - snowPile[i - 1];

                ctx.quadraticCurveTo(
                    previousX,
                    previousY,
                    (previousX + x) / 2,
                    (previousY + y) / 2
                );

            }

            ctx.lineTo(
                width,
                height - snowPile[snowPile.length - 1]
            );

            ctx.lineTo(width, height);

            ctx.closePath();

            ctx.fillStyle = gradient;

            ctx.fill();

        }

        // ====================================
        // ОТРИСОВКА СНЕЖИНКИ
        // ====================================

        function drawFlake(flake) {

            let opacity = flake.opacity;

            // Лёгкое мерцание

            if (flake.twinkle) {

                opacity *=
                    0.82 +
                    Math.sin(flake.twinklePhase) * 0.18;

            }

            ctx.beginPath();

            ctx.arc(
                flake.x,
                flake.y,
                flake.radius,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                `rgba(${flake.color}, ${opacity})`;

            ctx.fill();

        }

        // ====================================
        // ВЗАИМОДЕЙСТВИЕ С МЫШКОЙ
        // ====================================

        function interactWithMouse(flake, dt) {

            if (!mouse.active) return;

            const dx = flake.x - mouse.x;

            const dy = flake.y - mouse.y;

            const distance = Math.sqrt(
                dx * dx + dy * dy
            );

            if (distance < settings.mouseRadius) {

                const force =
                    1 - distance / settings.mouseRadius;

                const angle = Math.atan2(dy, dx);

                flake.vx +=
                    Math.cos(angle) *
                    force *
                    settings.mouseForce *
                    dt;

                flake.vy +=
                    Math.sin(angle) *
                    force *
                    settings.mouseForce *
                    dt;

            }

        }

        // ====================================
        // ОБНОВЛЕНИЕ СНЕЖИНОК
        // ====================================

        function updateFlakes(dt) {

            const damping = Math.exp(-2.5 * dt);

            flakes.forEach((flake, index) => {

                flake.phase += flake.swingSpeed * dt;

                if (flake.twinkle) {

                    flake.twinklePhase +=
                        flake.twinkleSpeed * dt;

                }

                interactWithMouse(flake, dt);

                flake.vx *= damping;

                flake.vy *= damping;

                flake.x += (
                    Math.sin(flake.phase) * flake.swing +
                    settings.wind +
                    flake.vx
                ) * dt;

                flake.y += (
                    flake.speed + flake.vy
                ) * dt;

                if (flake.x > width + 10) {
                    flake.x = -10;
                }

                if (flake.x < -10) {
                    flake.x = width + 10;
                }

                // Достижение нижней границы Hero

                if (
                    flake.y + flake.radius >=
                    getGround(flake.x)
                ) {

                    addSnow(
                        flake.x,
                        flake.radius * 0.8
                    );

                    flakes[index] = createFlake();

                    return;

                }

                drawFlake(flake);

            });

        }

        // ====================================
        // СОЗДАНИЕ СНЕЖНЫХ БРЫЗГ
        // ====================================

        function createParticle(x, y, power) {

            if (
                particles.length >= settings.maxParticles
            ) {
                return;
            }

            particles.push({

                x: x,
                y: y,

                radius: random(0.5, 2),

                vx: random(-power, power),

                vy: random(
                    -power * 1.5,
                    -power * 0.4
                ),

                opacity: random(0.5, 1),

                color: getSnowColor(),

                twinkle: false

            });

        }

        // ====================================
        // РАЗЛЕТАЮЩИЕСЯ ЧАСТИЦЫ
        // ====================================

        function updateParticles(dt) {

            for (
                let i = particles.length - 1;
                i >= 0;
                i--
            ) {

                const particle = particles[i];

                particle.vy += 450 * dt;

                particle.vx *= Math.exp(-0.8 * dt);

                particle.x += particle.vx * dt;

                particle.y += particle.vy * dt;

                if (
                    particle.x < 0 ||
                    particle.x > width
                ) {

                    particles.splice(i, 1);

                    continue;

                }

                if (
                    particle.y >= getGround(particle.x) &&
                    particle.vy > 0
                ) {

                    addSnow(
                        particle.x,
                        particle.radius * 0.15
                    );

                    particles.splice(i, 1);

                    continue;

                }

                drawFlake(particle);

            }

        }

        // ====================================
        // ВЗАИМОДЕЙСТВИЕ С СУГРОБАМИ
        // ====================================

        function disturbSnow(x, y, strong = false) {

            const radius = strong ? 100 : 50;

            if (y < height - snowLimit - radius) {
                return;
            }

            const start = getPileIndex(x - radius);

            const end = getPileIndex(x + radius);

            for (let i = start; i <= end; i++) {

                const pileX = i * settings.pileStep;

                const pileY = height - snowPile[i];

                const dx = pileX - x;

                const dy = Math.max(pileY - y, 0);

                const distance = Math.sqrt(
                    dx * dx + dy * dy
                );

                if (
                    distance >= radius ||
                    snowPile[i] < 0.5
                ) {
                    continue;
                }

                const force = 1 - distance / radius;

                const removed = Math.min(
                    snowPile[i],
                    force * (strong ? 25 : 7)
                );

                snowPile[i] -= removed;

                const count = Math.ceil(removed / 2);

                for (let j = 0; j < count; j++) {

                    createParticle(
                        pileX,
                        pileY,
                        strong ? 220 : 110
                    );

                }

            }

        }

        // ====================================
        // РАЗЛЁТ СНЕЖИНОК ПРИ НАЖАТИИ
        // ====================================

        function explodeSnow(x, y) {

            flakes.forEach(flake => {

                const dx = flake.x - x;

                const dy = flake.y - y;

                const distance = Math.sqrt(
                    dx * dx + dy * dy
                );

                if (distance < settings.clickRadius) {

                    const angle = Math.atan2(dy, dx);

                    const force =
                        (1 - distance / settings.clickRadius) *
                        settings.clickForce;

                    flake.vx += Math.cos(angle) * force;

                    flake.vy += Math.sin(angle) * force;

                }

            });

            disturbSnow(x, y, true);

        }

        // ====================================
        // ПРОВЕРКА АКТИВНОСТИ АНИМАЦИИ
        // ====================================

        function canAnimate() {

            return (
                isVisible &&
                !reducedMotion.matches &&
                !document.hidden &&
                !document.body.classList.contains('modal-open') &&
                !document.body.classList.contains('menu-open')
            );

        }

        // ====================================
        // КООРДИНАТЫ КУРСОРА
        // ====================================

        function getPointerPosition(event) {

            const rect = canvas.getBoundingClientRect();

            return {

                x: event.clientX - rect.left,

                y: event.clientY - rect.top

            };

        }

        // ====================================
        // ДВИЖЕНИЕ МЫШКИ И КАСАНИЕ ЭКРАНА
        // ====================================

        function handlePointerMove(event) {

            if (!canAnimate()) return;

            const position = getPointerPosition(event);

            if (
                position.x < 0 ||
                position.x > width ||
                position.y < 0 ||
                position.y > height
            ) {

                resetMouse();

                return;

            }

            mouse.x = position.x;

            mouse.y = position.y;

            mouse.active = true;

            mouse.lastMove = performance.now();

            disturbSnow(mouse.x, mouse.y);

        }

        // ====================================
        // НАЖАТИЕ МЫШКОЙ
        // ====================================

        function handlePointerDown(event) {

            if (!canAnimate() || event.button !== 0) {
                return;
            }

            const position = getPointerPosition(event);

            if (
                position.x < 0 ||
                position.x > width ||
                position.y < 0 ||
                position.y > height
            ) {
                return;
            }

            explodeSnow(position.x, position.y);

        }

        // ====================================
        // ОТКЛЮЧЕНИЕ ВОЗДЕЙСТВИЯ КУРСОРА
        // ====================================

        function resetMouse() {

            mouse.active = false;

            mouse.x = -1000;

            mouse.y = -1000;

        }

        // ====================================
        // ОСНОВНАЯ АНИМАЦИЯ
        // ====================================

        function animate(time) {

            if (!canAnimate()) {

                animationId = null;

                return;

            }

            const dt = previousTime
                ? Math.min(
                    (time - previousTime) / 1000,
                    0.04
                )
                : 1 / 60;

            previousTime = time;

            if (time - mouse.lastMove > 200) {

                mouse.active = false;

            }

            ctx.clearRect(0, 0, width, height);

            updateFlakes(dt);

            updateParticles(dt);

            smoothSnowPile(dt);

            drawSnowPile();

            animationId = requestAnimationFrame(
                animate
            );

        }

        // ====================================
        // ЗАПУСК И ОСТАНОВКА АНИМАЦИИ
        // ====================================

        function syncAnimation() {

            if (canAnimate()) {

                if (animationId === null) {

                    previousTime = 0;

                    animationId = requestAnimationFrame(
                        animate
                    );

                }

            } else {

                if (animationId !== null) {

                    cancelAnimationFrame(animationId);

                    animationId = null;

                }

                resetMouse();

            }

        }

        // ====================================
        // ВИДИМОСТЬ ПЕРВОГО ЭКРАНА
        // ====================================

        const visibilityObserver = new IntersectionObserver(
            entries => {

                isVisible = entries[0].isIntersecting;

                syncAnimation();

            },
            {
                threshold: 0
            }
        );

        // ====================================
        // ИЗМЕНЕНИЕ РАЗМЕРОВ HEADER И HERO
        // ====================================

        const sizeObserver = new ResizeObserver(() => {

            resizeCanvas();

        });

        // ====================================
        // ОТСЛЕЖИВАНИЕ МОДАЛЬНОГО ОКНА
        // И БУРГЕР-МЕНЮ
        // ====================================

        const modalObserver = new MutationObserver(() => {

            syncAnimation();

        });

        modalObserver.observe(document.body, {

            attributes: true,

            attributeFilter: ['class']

        });

        // ====================================
        // СОБЫТИЯ
        // ====================================

        window.addEventListener(
            'resize',
            resizeCanvas
        );

        window.addEventListener(
            'load',
            resizeCanvas
        );

        window.addEventListener(
            'pointermove',
            handlePointerMove,
            { passive: true }
        );

        window.addEventListener(
            'pointerdown',
            handlePointerDown,
            { passive: true }
        );

        window.addEventListener(
            'pointercancel',
            resetMouse
        );

        window.addEventListener(
            'blur',
            resetMouse
        );

        window.addEventListener(
            'scroll',
            resetMouse,
            { passive: true }
        );

        document.addEventListener(
            'visibilitychange',
            syncAnimation
        );

        reducedMotion.addEventListener(
            'change',
            syncAnimation
        );

        // ====================================
        // ЗАПУСК СНЕГА
        // ====================================

        resizeCanvas();

        visibilityObserver.observe(canvas);

        sizeObserver.observe(hero);

        if (header) {

            sizeObserver.observe(header);

        }

        syncAnimation();

    }

    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            initSnow
        );

    } else {

        initSnow();

    }

})();