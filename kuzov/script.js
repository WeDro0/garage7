/* ==========================================================================
   КОНФИГУРАЦИЯ САЙТА — все контакты, цены и настройки Telegram в одном месте
   ========================================================================== */

const TELEGRAM_BOT_TOKEN = ''; // Вставьте токен бота от @BotFather
const TELEGRAM_CHAT_ID = '';   // Вставьте ID чата или канала

const SITE_CONFIG = {
  brandName: 'Мастерская кузовного ремонта',
  district: 'СЗАО · Строгино',
  addressFull: 'г. Москва, ул. Твардовского, 8, корпус 4, этаж 6 (СЗАО, Строгино)',
  addressShort: 'ул. Твардовского, 8к4 · эт. 6',
  phoneDisplay: '+7 (903) 203-15-67',
  phoneRaw: '79032031567',
  phoneHref: 'tel:+79032031567',
  whatsapp: 'https://wa.me/79032031567',
  telegram: 'https://t.me/+79032031567',
  yandexReviewsUrl: 'https://yandex.ru/maps/?text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D1%83%D0%BB.%20%D0%A2%D0%B2%D0%B0%D1%80%D0%B4%D0%BE%D0%B2%D1%81%D0%BA%D0%BE%D0%B3%D0%BE%2C%208%2C%20%D0%BA%D0%BE%D1%80%D0%BF%D1%83%D1%81%204',
  yandexRouteUrl: 'https://yandex.ru/maps/?rtext=~55.7985%2C37.3976&rtt=auto',
  ratingDisplay: '4.7 ★ (18 оценок)',
  award: 'Хорошее место 2026',
  workHours: 'Ежедневно 09:00–21:00',
  workStatus: 'Открыто до 21:00',
  serviceCategories: [
    'Кузовной ремонт',
    'Покраска',
    'Пороги и днище',
    'Бамперы, капот, крылья',
    'Сварка и переварка',
    'Антикор',
    'Диагностика и осмотр'
  ],
  catalog: [
    {
      id: 'dent-pull',
      category: 'Кузовной ремонт',
      title: 'Рихтовка',
      priceFrom: 3000,
      isFrom: true,
      minDays: 1,
      maxDays: 2,
      days: 'от 1 дня',
      shortDesc: 'Вытяжка и устранение вмятин элементов кузова с сохранением заводской геометрии.'
    },
    {
      id: 'body-panel-repair',
      category: 'Кузовной ремонт',
      title: 'Ремонт крыла / двери / крыши / стоек / арок / днища / боковины',
      priceFrom: 4500,
      isFrom: true,
      minDays: 1,
      maxDays: 3,
      days: 'от 1–2 дней',
      shortDesc: 'Восстановление кузовных панелей и силовых элементов по заводским зазорам.'
    },
    {
      id: 'paint-element',
      category: 'Покраска',
      title: 'Покраска одного элемента',
      priceFrom: 12000,
      isFrom: true,
      minDays: 1,
      maxDays: 2,
      days: 'от 1–2 дней',
      shortDesc: 'Подбор оттенка, подготовка, покраска в специализированной камере и сушка.'
    },
    {
      id: 'paint-full',
      category: 'Покраска',
      title: 'Полная покраска автомобиля',
      priceFrom: 60000,
      isFrom: true,
      minDays: 5,
      maxDays: 8,
      days: 'от 5 дней',
      shortDesc: 'Комплексная подготовка и полный окрас кузова с применением качественных лаков и грунтов.'
    },
    {
      id: 'sill-replace',
      category: 'Пороги и днище',
      title: 'Замена порогов',
      priceFrom: 4000,
      isFrom: true,
      minDays: 1,
      maxDays: 2,
      days: 'от 1–2 дней',
      shortDesc: 'Демонтаж корродированных порогов, вварка новых элементов и обработка швов.'
    },
    {
      id: 'floor-repair',
      category: 'Пороги и днище',
      title: 'Ремонт днища и усиление коробов',
      priceFrom: 4500,
      isFrom: true,
      minDays: 1,
      maxDays: 3,
      days: 'от 1–2 дней',
      shortDesc: 'Восстановление прогнивших участков днища, поддомкратников и внутренних усилителей.'
    },
    {
      id: 'bumper-repair',
      category: 'Бамперы, капот, крылья',
      title: 'Ремонт бампера',
      priceFrom: 3500,
      isFrom: true,
      minDays: 1,
      maxDays: 1,
      days: 'от 1 дня',
      shortDesc: 'Пайка трещин, восстановление креплений и геометрии пластиковых бамперов.'
    },
    {
      id: 'hood-replace',
      category: 'Бамперы, капот, крылья',
      title: 'Замена капота',
      priceFrom: 1000,
      isFrom: false,
      minDays: 1,
      maxDays: 1,
      days: '1 день',
      shortDesc: 'Снятие, установка нового капота и точная регулировка зазоров.'
    },
    {
      id: 'hood-partial',
      category: 'Бамперы, капот, крылья',
      title: 'Частичная замена капота',
      priceFrom: 1000,
      isFrom: false,
      minDays: 1,
      maxDays: 1,
      days: '1 день',
      shortDesc: 'Локальный ремонт и восстановление повреждённой части капота.'
    },
    {
      id: 'welding-body',
      category: 'Сварка и переварка',
      title: 'Сварочные работы по кузову',
      priceFrom: 2500,
      isFrom: true,
      minDays: 1,
      maxDays: 2,
      days: 'от 1 дня',
      shortDesc: 'Аргоновая и полуавтоматическая сварка элементов кузова, арок и креплений.'
    },
    {
      id: 'windshield-panel-weld',
      category: 'Сварка и переварка',
      title: 'Переварка планки под лобовым стеклом',
      priceFrom: 6000,
      isFrom: true,
      minDays: 1,
      maxDays: 2,
      days: '1–2 дня',
      shortDesc: 'Удаление очагов коррозии рамки лобового стекла, переварка и герметизация.'
    },
    {
      id: 'anticor-sills',
      category: 'Антикор',
      title: 'Антикоррозийная обработка порогов',
      priceFrom: 999,
      isFrom: false,
      minDays: 1,
      maxDays: 1,
      days: '1 день',
      shortDesc: 'Зачистка и нанесение защитного антикоррозийного состава на пороги.'
    },
    {
      id: 'anticor-cavities',
      category: 'Антикор',
      title: 'Обработка скрытых полостей порогов',
      priceFrom: 1000,
      isFrom: false,
      minDays: 1,
      maxDays: 1,
      days: '1 день',
      shortDesc: 'Консервация внутренних полостей проникающими антикор-составами.'
    },
    {
      id: 'anticor-protect',
      category: 'Антикор',
      title: 'Защита порогов от коррозии',
      priceFrom: 999,
      isFrom: false,
      minDays: 1,
      maxDays: 1,
      days: '1 день',
      shortDesc: 'Антигравийное и защитное покрытие наружной зоны порогов.'
    },
    {
      id: 'diag-complex',
      category: 'Диагностика и осмотр',
      title: 'Диагностика авто / комплексное восстановление автомобиля',
      priceFrom: 1000,
      isFrom: false,
      minDays: 1,
      maxDays: 1,
      days: 'в день обращения',
      shortDesc: 'Дефектовка, замер геометрии, расчёт сметы и подбор вариантов по запчастям.'
    }
  ]
};

// Единый источник для калькулятора и каталога
SITE_CONFIG.calculatorItems = SITE_CONFIG.catalog;

const selectedCalcIds = new Set();
let activeServiceCategory = 'Все';
let serviceSearchQuery = '';
let activeCalcCategory = 'Все';

function formatServicePrice(item) {
  const num = item.priceFrom.toLocaleString('ru-RU');
  return item.isFrom ? `от ${num} ₽` : `${num} ₽`;
}

/* ==========================================================================
   ИНИЦИАЛИЗАЦИЯ КОНФИГА В DOM
   ========================================================================== */

function hydrateSiteConfig() {
  document.querySelectorAll('[data-config]').forEach((el) => {
    const key = el.getAttribute('data-config');
    if (SITE_CONFIG[key]) {
      el.textContent = SITE_CONFIG[key];
    }
  });

  document.querySelectorAll('[data-config-href]').forEach((el) => {
    const key = el.getAttribute('data-config-href');
    if (SITE_CONFIG[key]) {
      el.setAttribute('href', SITE_CONFIG[key]);
    }
  });

  const serviceSelect = document.getElementById('clientService');
  if (serviceSelect) {
    SITE_CONFIG.catalog.forEach((srv) => {
      const option = document.createElement('option');
      const priceLabel = formatServicePrice(srv);
      option.value = `${srv.title} (${priceLabel})`;
      option.textContent = `${srv.title} — ${priceLabel}`;
      serviceSelect.appendChild(option);
    });
  }
}

/* ==========================================================================
   ШАПКА ПРИ СКРОЛЛЕ
   ========================================================================== */

function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ==========================================================================
   ПАРАЛЛАКС ФОНОВОЙ СЕТКИ И ЛИНИЙ В HERO
   ========================================================================== */

function initHeroParallax() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  if (prefersReduced || isTouch) return;

  const layers = Array.from(document.querySelectorAll('[data-parallax]'));
  if (!layers.length) return;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let scrollOffset = 0;

  window.addEventListener(
    'mousemove',
    (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetX = nx * 26;
      targetY = ny * 20;
    },
    { passive: true }
  );

  window.addEventListener(
    'scroll',
    () => {
      scrollOffset = Math.min(window.scrollY, 800) * 0.14;
    },
    { passive: true }
  );

  function tick() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;

    layers.forEach((layer) => {
      const speed = parseFloat(layer.getAttribute('data-parallax')) || 0.2;
      const x = (currentX * speed).toFixed(2);
      const y = (currentY * speed + scrollOffset * speed).toFixed(2);
      layer.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

/* ==========================================================================
   МАСКА ТЕЛЕФОНА И БАЗОВАЯ ОБРАБОТКА ФОРМЫ (ЭТАП 1)
   ========================================================================== */

function initPhoneMask() {
  const phoneInput = document.getElementById('clientPhone');
  if (!phoneInput) return;

  phoneInput.addEventListener('input', () => {
    let digits = phoneInput.value.replace(/\D/g, '');
    if (digits.startsWith('8')) {
      digits = '7' + digits.slice(1);
    } else if (digits.length > 0 && !digits.startsWith('7')) {
      digits = '7' + digits;
    }
    digits = digits.slice(0, 11);

    let formatted = '';
    if (digits.length > 0) formatted = '+7';
    if (digits.length > 1) formatted += ' (' + digits.slice(1, 4);
    if (digits.length >= 4) formatted += ') ' + digits.slice(4, 7);
    if (digits.length >= 7) formatted += '-' + digits.slice(7, 9);
    if (digits.length >= 9) formatted += '-' + digits.slice(9, 11);

    phoneInput.value = formatted;
  });
}

function initQuickBookingForm() {
  const form = document.getElementById('bookingForm');
  const statusEl = document.getElementById('formStatus');
  if (!form || !statusEl) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('clientName');
    const phoneInput = document.getElementById('clientPhone');
    const serviceInput = document.getElementById('clientService');
    const submitBtn = document.getElementById('bookingSubmitBtn');

    nameInput.classList.remove('is-error');
    phoneInput.classList.remove('is-error');
    statusEl.textContent = '';

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const digits = phone.replace(/\D/g, '');

    if (name.length < 2) {
      nameInput.classList.add('is-error');
      statusEl.textContent = 'Укажите ваше имя.';
      nameInput.focus();
      return;
    }

    if (digits.length < 11) {
      phoneInput.classList.add('is-error');
      statusEl.textContent = 'Введите корректный номер телефона.';
      phoneInput.focus();
      return;
    }

    const syncedItems = getSelectedCalculatorItems();
    const messageLines = [
      `Новая заявка — ${SITE_CONFIG.brandName}`,
      `Имя: ${name}`,
      `Телефон: ${phone}`
    ];

    if (syncedItems.length) {
      const totalSum = syncedItems.reduce((acc, item) => acc + item.priceFrom, 0);
      messageLines.push(
        `Выбранные услуги (${syncedItems.length}): ${syncedItems.map((i) => i.title).join('; ')}`,
        `Ориентир по смете: от ${totalSum.toLocaleString('ru-RU')} ₽`
      );
    } else {
      messageLines.push('Услуга: Осмотр и оценка ремонта');
    }

    const messageText = messageLines.join('\n');

    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправляем...';

    const waLink = `${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(messageText)}`;

    try {
      if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID) {
        const res = await fetch(
          `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              chat_id: TELEGRAM_CHAT_ID,
              text: messageText
            })
          }
        );
        if (!res.ok) throw new Error('Telegram API error');
      }

      statusEl.innerHTML = `Заявка принята. Мастер свяжется с вами в ближайшее время. <a href="${waLink}" target="_blank" rel="noopener noreferrer">Отправить фото в WhatsApp →</a>`;
      form.reset();
      clearAllCalcItems();
    } catch (err) {
      statusEl.innerHTML = `Не удалось отправить автоматически. <a href="${waLink}" target="_blank" rel="noopener noreferrer">Отправить заявку в WhatsApp →</a>`;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Отправить заявку';
    }
  });
}

/* ==========================================================================
   ПОВТОРЯЮЩИЕСЯ SCROLL-REVEAL АНИМАЦИИ, ТРИ РАМКИ И СЧЁТЧИКИ
   (срабатывают каждый раз при входе в область видимости и сбрасываются при выходе)
   ========================================================================== */

let revealObserver = null;
const frameSettleTimers = new WeakMap();
const counterRafIds = new WeakMap();

function observeRevealElements(root = document) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = root.querySelectorAll('[data-reveal]');

  if (prefersReduced || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else {
            entry.target.classList.remove('is-visible');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -16px 0px' }
    );
  }

  targets.forEach((el) => revealObserver.observe(el));
}

function initScrollReveals() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const frameEls = document.querySelectorAll('[data-frame-reveal]');

  observeRevealElements(document);

  if (!frameEls.length) return;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    frameEls.forEach((el) => el.classList.add('is-visible', 'is-settled'));
    return;
  }

  // Наблюдаем каждую рамку отдельно — корректно работает и на десктопе (3 в ряд), и на мобильном тач-скролле
  const framesObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const card = entry.target;
        const prevTimer = frameSettleTimers.get(card);
        if (prevTimer) {
          window.clearTimeout(prevTimer);
          frameSettleTimers.delete(card);
        }

        if (entry.isIntersecting) {
          card.classList.add('is-visible');
          const staggerSec = parseFloat(card.style.getPropertyValue('--stagger')) || 0;
          const settleDelay = Math.round(780 + staggerSec * 1000);
          const timerId = window.setTimeout(() => {
            if (card.classList.contains('is-visible')) {
              card.classList.add('is-settled');
            }
            frameSettleTimers.delete(card);
          }, settleDelay);
          frameSettleTimers.set(card, timerId);
        } else {
          card.classList.remove('is-visible', 'is-settled');
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -16px 0px' }
  );

  frameEls.forEach((card) => framesObserver.observe(card));
}

function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const formatNum = (val) => val.toLocaleString('ru-RU');

  const stopCounter = (el) => {
    const rafId = counterRafIds.get(el);
    if (rafId) {
      cancelAnimationFrame(rafId);
      counterRafIds.delete(el);
    }
  };

  const resetCounter = (el) => {
    stopCounter(el);
    const suffix = el.getAttribute('data-suffix') || '';
    el.textContent = '0' + suffix;
  };

  const animateCounter = (el) => {
    stopCounter(el);
    const target = parseInt(el.getAttribute('data-counter'), 10) || 0;
    const suffix = el.getAttribute('data-suffix') || '';

    if (prefersReduced) {
      el.textContent = formatNum(target) + suffix;
      return;
    }

    const duration = target > 100 ? 1100 : 800;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = formatNum(current) + suffix;
      if (progress < 1) {
        const id = requestAnimationFrame(update);
        counterRafIds.set(el, id);
      } else {
        counterRafIds.delete(el);
      }
    }

    const id = requestAnimationFrame(update);
    counterRafIds.set(el, id);
  };

  if (!('IntersectionObserver' in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
        } else {
          resetCounter(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  counters.forEach((el) => counterObserver.observe(el));
}

function initFrameServiceLinks() {
  document.querySelectorAll('[data-select-service]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetName = link.getAttribute('data-select-service');
      if (!targetName) return;
      const match = SITE_CONFIG.catalog.find((item) =>
        item.title.toLowerCase().includes(targetName.toLowerCase())
      );
      if (match && !selectedCalcIds.has(match.id)) {
        toggleCalcItem(match.id);
      }
    });
  });
}

/* ==========================================================================
   5. БЛОК «УСЛУГИ» И 6. КАЛЬКУЛЯТОР «СМЕТА РЕМОНТА»
   ========================================================================== */

function getSelectedCalculatorItems() {
  return SITE_CONFIG.calculatorItems.filter((item) => selectedCalcIds.has(item.id));
}

function pluralizeServices(count) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return 'услуга';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'услуги';
  return 'услуг';
}

function estimateDaysRange(items) {
  if (!items.length) return '—';
  const minSum = items.reduce((acc, i) => acc + i.minDays, 0);
  const maxSum = items.reduce((acc, i) => acc + i.maxDays, 0);
  // Учитываем параллельность части работ, чтобы срок оставался реалистичным
  const minD = Math.max(1, Math.ceil(minSum * 0.65));
  const maxD = Math.max(minD, Math.ceil(maxSum * 0.7));
  if (minD === maxD) {
    return `${minD} ${minD === 1 ? 'день' : minD < 5 ? 'дня' : 'дней'}`;
  }
  return `${minD}–${maxD} ${maxD < 5 ? 'дня' : 'дней'}`;
}

function renderServicesTabs() {
  const container = document.getElementById('servicesTabs');
  if (!container) return;

  const tabs = ['Все', ...SITE_CONFIG.serviceCategories];
  container.innerHTML = '';

  tabs.forEach((cat) => {
    const count =
      cat === 'Все'
        ? SITE_CONFIG.catalog.length
        : SITE_CONFIG.catalog.filter((item) => item.category === cat).length;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `service-tab ${cat === activeServiceCategory && !serviceSearchQuery ? 'is-active' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(cat === activeServiceCategory && !serviceSearchQuery));
    btn.innerHTML = `<span>${cat === 'Все' ? 'Все услуги' : cat}</span><span class="service-tab-count">${count}</span>`;

    btn.addEventListener('click', () => {
      activeServiceCategory = cat;
      if (serviceSearchQuery) {
        serviceSearchQuery = '';
        const input = document.getElementById('serviceSearchInput');
        const clearBtn = document.getElementById('serviceSearchClear');
        if (input) input.value = '';
        if (clearBtn) clearBtn.hidden = true;
      }
      renderServicesTabs();
      renderServicesGrid();
    });

    container.appendChild(btn);
  });
}

function renderServicesGrid() {
  const grid = document.getElementById('servicesGrid');
  const metaBar = document.getElementById('servicesMetaBar');
  if (!grid) return;

  const query = serviceSearchQuery.trim().toLowerCase();
  const items = SITE_CONFIG.catalog.filter((srv) => {
    if (query) {
      return (
        srv.title.toLowerCase().includes(query) ||
        srv.category.toLowerCase().includes(query) ||
        srv.shortDesc.toLowerCase().includes(query)
      );
    }
    return activeServiceCategory === 'Все' || srv.category === activeServiceCategory;
  });

  if (metaBar) {
    if (query) {
      metaBar.textContent = `Поиск «${serviceSearchQuery.trim()}» · Найдено: ${items.length}`;
    } else {
      const label = activeServiceCategory === 'Все' ? 'Все категории' : activeServiceCategory;
      metaBar.textContent = `${label} · Позиций: ${items.length}`;
    }
  }

  grid.innerHTML = '';

  if (!items.length) {
    grid.innerHTML = `
      <div class="services-empty">
        По запросу «${serviceSearchQuery.trim()}» ничего не найдено. Попробуйте другой запрос или выберите категорию выше.
      </div>
    `;
    return;
  }

  items.forEach((srv, idx) => {
    const isAdded = selectedCalcIds.has(srv.id);
    const tile = document.createElement('article');
    tile.className = 'service-tile';
    tile.setAttribute('data-reveal', '');
    tile.style.setProperty('--reveal-delay', `${(idx % 3) * 0.06}s`);

    tile.innerHTML = `
      <div>
        <div class="service-tile-top">
          <span class="service-cat">${srv.category}</span>
          <span class="service-days">${srv.days}</span>
        </div>
        <h3 class="service-tile-title">${srv.title}</h3>
        <p class="service-tile-desc">${srv.shortDesc}</p>
      </div>
      <div class="service-tile-foot">
        <span class="service-price">${formatServicePrice(srv)}</span>
        <button type="button" class="service-add-btn ${isAdded ? 'is-added' : ''}" data-add-service="${srv.id}">
          ${isAdded ? 'В смете ✓' : '+ В смету'}
        </button>
      </div>
    `;

    grid.appendChild(tile);
  });

  grid.querySelectorAll('[data-add-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const calcId = btn.getAttribute('data-add-service');
      if (!calcId) return;
      toggleCalcItem(calcId);
    });
  });

  observeRevealElements(grid);
}

function initServicesSearch() {
  const input = document.getElementById('serviceSearchInput');
  const clearBtn = document.getElementById('serviceSearchClear');
  if (!input) return;

  input.addEventListener('input', () => {
    serviceSearchQuery = input.value;
    if (clearBtn) clearBtn.hidden = !serviceSearchQuery.trim();
    renderServicesTabs();
    renderServicesGrid();
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      serviceSearchQuery = '';
      input.value = '';
      clearBtn.hidden = true;
      renderServicesTabs();
      renderServicesGrid();
      input.focus();
    });
  }
}

function renderCalcCategories() {
  const container = document.getElementById('calcCategories');
  if (!container) return;

  const categories = ['Все', ...new Set(SITE_CONFIG.calculatorItems.map((i) => i.category))];
  container.innerHTML = '';

  categories.forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `calc-tab ${cat === activeCalcCategory ? 'is-active' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(cat === activeCalcCategory));
    btn.textContent = cat;
    btn.addEventListener('click', () => {
      activeCalcCategory = cat;
      renderCalcCategories();
      renderCalcItems();
    });
    container.appendChild(btn);
  });
}

function renderCalcItems() {
  const container = document.getElementById('calcItems');
  if (!container) return;

  const filtered =
    activeCalcCategory === 'Все'
      ? SITE_CONFIG.calculatorItems
      : SITE_CONFIG.calculatorItems.filter((i) => i.category === activeCalcCategory);

  container.innerHTML = '';

  filtered.forEach((item) => {
    const isSelected = selectedCalcIds.has(item.id);
    const row = document.createElement('div');
    row.className = `calc-item ${isSelected ? 'is-selected' : ''}`;
    row.setAttribute('role', 'checkbox');
    row.setAttribute('aria-checked', String(isSelected));
    row.setAttribute('tabindex', '0');

    const dayLabel =
      item.minDays === item.maxDays
        ? `${item.minDays} ${item.minDays === 1 ? 'день' : 'дня'}`
        : `${item.minDays}–${item.maxDays} дня`;

    row.innerHTML = `
      <div class="calc-item-info">
        <span class="calc-item-cat">${item.category}</span>
        <span class="calc-item-title">${item.title}</span>
        <span class="calc-item-meta">Ориентировочный срок: ${dayLabel}</span>
      </div>
      <div class="calc-item-right">
        <span class="calc-item-price">${formatServicePrice(item)}</span>
        <span class="calc-toggle" aria-hidden="true">${isSelected ? '✓' : '+'}</span>
      </div>
    `;

    const handleToggle = () => toggleCalcItem(item.id);
    row.addEventListener('click', handleToggle);
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleToggle();
      }
    });

    container.appendChild(row);
  });
}

function updateCalcSummaryAndSync() {
  const items = getSelectedCalculatorItems();
  const count = items.length;
  const total = items.reduce((acc, i) => acc + i.priceFrom, 0);
  const days = estimateDaysRange(items);
  const formattedTotal = `от ${total.toLocaleString('ru-RU')} ₽`;

  const metaEl = document.getElementById('calcSummaryMeta');
  const accLineEl = document.getElementById('calcAccordionLine');
  const countEl = document.getElementById('calcCountVal');
  const daysEl = document.getElementById('calcDaysVal');
  const totalEl = document.getElementById('calcTotalVal');
  const listEl = document.getElementById('calcSelectedList');
  const clearBtn = document.getElementById('calcClearBtn');

  if (metaEl) {
    metaEl.textContent = `Выбрано: ${count} ${pluralizeServices(count)} · Срок: ${days} · Итого: ${formattedTotal}`;
  }
  if (accLineEl) {
    accLineEl.textContent = `Выбрано: ${count} ${pluralizeServices(count)} · Итого: ${formattedTotal}`;
  }
  if (countEl) countEl.textContent = String(count);
  if (daysEl) daysEl.textContent = days;
  if (totalEl) totalEl.textContent = formattedTotal;
  if (clearBtn) clearBtn.hidden = count === 0;

  if (listEl) {
    if (!count) {
      listEl.innerHTML =
        '<p class="calc-empty">Выберите одну или несколько работ слева, чтобы рассчитать предварительную стоимость.</p>';
    } else {
      listEl.innerHTML = '';
      items.forEach((item) => {
        const row = document.createElement('div');
        row.className = 'calc-selected-row';
        row.innerHTML = `
          <span class="calc-selected-name">${item.title}</span>
          <span class="calc-selected-right">
            <span class="calc-selected-price">${formatServicePrice(item)}</span>
            <button type="button" class="calc-remove-btn" aria-label="Удалить ${item.title}">×</button>
          </span>
        `;
        row.querySelector('.calc-remove-btn').addEventListener('click', () => toggleCalcItem(item.id));
        listEl.appendChild(row);
      });
    }
  }

  // Липкая панель на мобильных
  const mobileBar = document.getElementById('mobileCalcBar');
  const mobileMeta = document.getElementById('mobileCalcMeta');
  const mobileTotal = document.getElementById('mobileCalcTotal');
  if (mobileBar && mobileMeta && mobileTotal) {
    mobileBar.hidden = count === 0;
    document.body.classList.toggle('has-mobile-calc', count > 0);
    mobileMeta.textContent = `Выбрано: ${count} ${pluralizeServices(count)} · Срок: ${days}`;
    mobileTotal.textContent = `Итого: ${formattedTotal}`;
  }

  // Синхронизация с компактным мульти-селектором в форме быстрой записи
  renderServicePickerUI(items, formattedTotal);

  // Обновляем состояние кнопок на плитках услуг без пересборки DOM
  document.querySelectorAll('[data-add-service]').forEach((btn) => {
    const id = btn.getAttribute('data-add-service');
    const added = selectedCalcIds.has(id);
    btn.classList.toggle('is-added', added);
    btn.textContent = added ? 'В смете ✓' : '+ В смету';
  });
}

/* ==========================================================================
   СВЯЗЬ ПОЛЯ УСЛУГ В ФОРМЕ БЫСТРОЙ ЗАПИСИ С БЛОКОМ СМЕТЫ
   ========================================================================== */

function openAndScrollToCalculator() {
  setCalcSectionOpen(true);
  flashCalcSummary();
  const calcSection = document.getElementById('calculator');
  if (calcSection) {
    calcSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function renderServicePickerUI(items, formattedTotal) {
  const picker = document.getElementById('servicePicker');
  const labelEl = document.getElementById('servicePickerLabel');
  const chipsEl = document.getElementById('servicePickerChips');
  const count = items.length;

  if (picker) picker.classList.toggle('has-selection', count > 0);

  if (labelEl) {
    labelEl.textContent =
      count > 0
        ? `Выбрано: ${count} ${pluralizeServices(count)} · ${formattedTotal}`
        : 'Выбрать услуги в смете';
  }

  if (chipsEl) {
    chipsEl.innerHTML = '';
    if (!count) {
      chipsEl.hidden = true;
    } else {
      chipsEl.hidden = false;
      const maxVisibleChips = 2;
      items.slice(0, maxVisibleChips).forEach((item) => {
        const chip = document.createElement('span');
        chip.className = 'picker-chip';
        chip.innerHTML = `
          <span class="picker-chip-text" title="${item.title}">${item.title}</span>
          <button type="button" class="picker-chip-remove" aria-label="Убрать ${item.title}">×</button>
        `;
        chip.querySelector('.picker-chip-remove').addEventListener('click', () => {
          toggleCalcItem(item.id);
        });
        chipsEl.appendChild(chip);
      });

      if (count > maxVisibleChips) {
        const moreBtn = document.createElement('button');
        moreBtn.type = 'button';
        moreBtn.className = 'picker-chip-more';
        moreBtn.textContent = `+ ещё ${count - maxVisibleChips}`;
        moreBtn.addEventListener('click', openAndScrollToCalculator);
        chipsEl.appendChild(moreBtn);
      }
    }
  }
}

function initServicePicker() {
  const trigger = document.getElementById('servicePickerTrigger');
  if (!trigger) return;
  trigger.addEventListener('click', openAndScrollToCalculator);
}

let calcHighlightTimer = null;

function flashCalcSummary() {
  const shell = document.getElementById('calcShell');
  if (!shell) return;
  shell.classList.add('is-updated');
  if (calcHighlightTimer) window.clearTimeout(calcHighlightTimer);
  calcHighlightTimer = window.setTimeout(() => {
    shell.classList.remove('is-updated');
  }, 480);
}

function setCalcSectionOpen(open) {
  const shell = document.getElementById('calcShell');
  const trigger = document.getElementById('calcAccordionTrigger');
  const panel = document.getElementById('calcShellPanel');
  const actionLabel = document.getElementById('calcAccordionActionLabel');
  if (!shell || !trigger || !panel) return;

  shell.classList.toggle('is-open', open);
  trigger.setAttribute('aria-expanded', String(open));
  panel.setAttribute('aria-hidden', String(!open));
  if (actionLabel) {
    actionLabel.textContent = open ? 'Свернуть' : 'Открыть смету';
  }
}

function toggleCalcItem(id) {
  if (selectedCalcIds.has(id)) {
    selectedCalcIds.delete(id);
  } else {
    selectedCalcIds.add(id);
  }
  renderCalcItems();
  updateCalcSummaryAndSync();
  flashCalcSummary();
}

function clearAllCalcItems() {
  selectedCalcIds.clear();
  renderCalcItems();
  updateCalcSummaryAndSync();
}

function scrollToBookingWithEstimate() {
  const booking = document.getElementById('quick-booking');
  if (booking) {
    booking.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  const nameInput = document.getElementById('clientName');
  if (nameInput) {
    window.setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
  }
}

function initCalcAccordion() {
  const shell = document.getElementById('calcShell');
  const trigger = document.getElementById('calcAccordionTrigger');
  if (!shell || !trigger) return;

  trigger.addEventListener('click', () => {
    setCalcSectionOpen(!shell.classList.contains('is-open'));
  });
}

function initCalculator() {
  renderServicesTabs();
  renderServicesGrid();
  initServicesSearch();
  renderCalcCategories();
  renderCalcItems();
  initCalcAccordion();
  initServicePicker();
  updateCalcSummaryAndSync();

  const bookBtn = document.getElementById('calcBookBtn');
  const mobileBookBtn = document.getElementById('mobileCalcBookBtn');
  const clearBtn = document.getElementById('calcClearBtn');
  const formClearBtn = document.getElementById('clearSyncedBtn');

  if (bookBtn) bookBtn.addEventListener('click', scrollToBookingWithEstimate);
  if (mobileBookBtn) mobileBookBtn.addEventListener('click', scrollToBookingWithEstimate);
  if (clearBtn) clearBtn.addEventListener('click', clearAllCalcItems);
  if (formClearBtn) formClearBtn.addEventListener('click', clearAllCalcItems);
}

/* ==========================================================================
   ЗАПУСК
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  hydrateSiteConfig();
  initCalculator();
  initHeaderScroll();
  initHeroParallax();
  initScrollReveals();
  initCounters();
  initFrameServiceLinks();
  initPhoneMask();
  initQuickBookingForm();
});
