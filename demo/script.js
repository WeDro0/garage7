/* ==========================================================================
   НАСТРОЙКИ TELEGRAM-БОТА ДЛЯ ПРИЁМА ЗАЯВОК
   Оставьте пустыми для демо-режима (форма покажет аккуратное сообщение об успехе).
   Чтобы подключить реальную отправку:
   1. Создайте бота через @BotFather и вставьте токен в BOT_TOKEN.
   2. Узнайте ID чата/группы (например, через @userinfobot) и вставьте в CHAT_ID.
   ========================================================================== */
const BOT_TOKEN = '';
const CHAT_ID = '';

/* ==========================================================================
   ЕДИНЫЙ КОНФИГ ШАБЛОНА — МЕНЯЙТЕ ДАННЫЕ КЛИЕНТА ТОЛЬКО ЗДЕСЬ
   Все тексты, контакты, услуги, смета, преимущества и отзывы подставятся сами.
   ========================================================================== */
const CONFIG = {
  // Название сервиса (из первых букв автоматически сгенерируется логотип-бейдж)
  name: 'APEX AUTO LAB',
  // Короткая подпись под названием в шапке и футере
  tagline: 'Диагностика · ТО · Ремонт',
  // Подзаголовок в первом экране (Hero)
  heroSubtitle:
    'Компьютерная диагностика, регламентное ТО, тормозная система, шиномонтаж и кузовной ремонт. Фиксируем смету и сроки до начала работ.',

  // Контакты
  phone: '+7 (495) 215-48-90',
  phoneRaw: '+74952154890', // Формат для ссылки tel:
  address: 'г. Москва, ул. Инженерная, 14, стр. 2',
  hours: 'Ежедневно 09:00–21:00',

  // Рейтинг и ссылки на внешние площадки
  rating: '4.9',
  reviewsCount: '248',
  yandexMapsUrl: 'https://yandex.ru/maps/',
  whatsappUrl: 'https://wa.me/74952154890',
  telegramUrl: 'https://t.me/apexautolab_demo',

  // Бегущая строка под Hero
  marqueeItems: [
    'Смета до начала работ',
    'Компьютерная диагностика OBD-II',
    'Гарантия до 12 месяцев',
    'Фотоотчёт в мессенджер',
    'Оригинальные запчасти и аналоги',
    'Онлайн-запись без очередей',
    'Сезонный шиномонтаж и хранение',
    'Кузовной ремонт в камере'
  ],

  // 6 основных направлений (отображаются в Bento-сетке и как табы в смете)
  // Поле icon: 'to' | 'diag' | 'brakes' | 'tires' | 'body' | 'engine'
  services: [
    {
      id: 'to',
      code: '01 // MAINTENANCE',
      category: 'ТО',
      title: 'Плановое ТО и замена жидкостей',
      description:
        'Замена моторного масла, фильтров, свечей и технических жидкостей строго по регламенту производителя.',
      priceFrom: 2500,
      durationMin: 45,
      icon: 'to',
      dark: true,
      items: [
        { id: 'to-oil', name: 'Замена масла ДВС и масляного фильтра', price: 2500, durationMin: 40 },
        { id: 'to-filters', name: 'Замена воздушного и салонного фильтров', price: 1200, durationMin: 20 },
        { id: 'to-full', name: 'Комплексное ТО (масло + 3 фильтра + осмотр 48 точек)', price: 4900, durationMin: 75 },
        { id: 'to-atf', name: 'Аппаратная замена масла в АКПП / вариаторе', price: 6500, durationMin: 90 }
      ]
    },
    {
      id: 'diag',
      code: '02 // DIAGNOSTICS',
      category: 'Диагностика',
      title: 'Компьютерная диагностика',
      description:
        'Глубокое сканирование ЭБУ, проверка датчиков, осциллография и поиск скрытых неисправностей.',
      priceFrom: 1500,
      durationMin: 30,
      icon: 'diag',
      dark: false,
      items: [
        { id: 'diag-obd', name: 'Чтение и расшифровка ошибок всех блоков (OBD-II)', price: 1500, durationMin: 25 },
        { id: 'diag-susp', name: 'Диагностика ходовой части и рулевого на подъёмнике', price: 1200, durationMin: 30 },
        { id: 'diag-buy', name: 'Предпродажная комплексная проверка авто', price: 4500, durationMin: 90 }
      ]
    },
    {
      id: 'brakes',
      code: '03 // BRAKE SYSTEM',
      category: 'Тормоза',
      title: 'Тормозная система',
      description:
        'Замена колодок и дисков, обслуживание суппортов, прокачка тормозной жидкости под давлением.',
      priceFrom: 2200,
      durationMin: 50,
      icon: 'brakes',
      dark: false,
      items: [
        { id: 'brakes-pads', name: 'Замена передних или задних тормозных колодок', price: 2200, durationMin: 45 },
        { id: 'brakes-discs', name: 'Замена тормозных дисков и колодок (ось)', price: 4200, durationMin: 75 },
        { id: 'brakes-fluid', name: 'Замена тормозной жидкости с прокачкой ABS', price: 2400, durationMin: 40 }
      ]
    },
    {
      id: 'tires',
      code: '04 // TIRE SERVICE',
      category: 'Шиномонтаж',
      title: 'Шиномонтаж и балансировка',
      description:
        'Сезонная переобувка до R22, точная 3D-балансировка, ремонт проколов и программирование датчиков TPMS.',
      priceFrom: 2800,
      durationMin: 40,
      icon: 'tires',
      dark: false,
      items: [
        { id: 'tires-r16', name: 'Комплексный шиномонтаж R15–R17 (4 колеса)', price: 2800, durationMin: 40 },
        { id: 'tires-r20', name: 'Комплексный шиномонтаж R18–R22 / RunFlat', price: 4400, durationMin: 50 },
        { id: 'tires-tpms', name: 'Диагностика и привязка датчиков давления TPMS', price: 1500, durationMin: 25 }
      ]
    },
    {
      id: 'body',
      code: '05 // BODY & PAINT',
      category: 'Кузов',
      title: 'Кузовной ремонт и покраска',
      description:
        'Локальная покраска в камере, компьютерный подбор цвета, удаление вмятин без покраски (PDR).',
      priceFrom: 6500,
      durationMin: 180,
      icon: 'body',
      dark: false,
      items: [
        { id: 'body-pdr', name: 'Удаление вмятины без покраски (PDR)', price: 6500, durationMin: 90 },
        { id: 'body-paint', name: 'Покраска одного элемента с подбором цвета', price: 11500, durationMin: 240 },
        { id: 'body-polish', name: 'Восстановительная полировка кузова', price: 14000, durationMin: 300 }
      ]
    },
    {
      id: 'engine',
      code: '06 // POWERTRAIN',
      category: 'Двигатель',
      title: 'Ремонт двигателя и узлов ГРМ',
      description:
        'Эндоскопия цилиндров, замена цепи/ремня ГРМ, устранение течей, ремонт турбин и систем охлаждения.',
      priceFrom: 3500,
      durationMin: 120,
      icon: 'engine',
      dark: true,
      items: [
        { id: 'engine-endo', name: 'Видеоэндоскопия цилиндров и замер компрессии', price: 3500, durationMin: 60 },
        { id: 'engine-grm', name: 'Замена комплекта ремня / цепи ГРМ', price: 12500, durationMin: 240 },
        { id: 'engine-cool', name: 'Промывка радиаторов и замена антифриза', price: 4800, durationMin: 90 }
      ]
    }
  ],

  // 4 преимущества с анимированными счётчиками
  advantages: [
    {
      num: '01',
      counter: 12,
      suffix: ' мес',
      title: 'Официальная гарантия',
      text: 'Закрепляем гарантию на работы и установленные запчасти в заказ-наряде.'
    },
    {
      num: '02',
      counter: 100,
      suffix: '%',
      title: 'Прозрачная смета',
      text: 'Никаких «сюрпризов» при выдаче: любая дополнительная работа согласуется с вами.'
    },
    {
      num: '03',
      counter: 48,
      suffix: ' точек',
      title: 'Чек-лист осмотра',
      text: 'Проверяем ключевые узлы безопасности и присылаем фотоотчёт в WhatsApp или Telegram.'
    },
    {
      num: '04',
      counter: 15,
      suffix: ' мин',
      title: 'Приёмка без ожидания',
      text: 'Работаем по точному времени записи — подъёмник и мастер ждут вас к назначенному часу.'
    }
  ],

  // 3 отзыва клиентов
  reviews: [
    {
      name: 'Дмитрий К.',
      car: 'Audi Q5 · Плановое ТО и тормоза',
      date: '14 ноября',
      rating: 5,
      text: 'Записался через калькулятор на сайте — итоговая сумма в заказ-наряде совпала до рубля. Показали старые колодки, прислали фото состояния подвески в Telegram. Очень чистый бокс и вежливые мастера.'
    },
    {
      name: 'Елена М.',
      car: 'Mazda CX-5 · Диагностика и шиномонтаж',
      date: '29 октября',
      rating: 5,
      text: 'Приехала с плавающей ошибкой Check Engine, которую не могли найти в двух других сервисах. Здесь за 40 минут нашли подсос воздуха и сразу устранили. Переобули машину без царапин на дисках.'
    },
    {
      name: 'Артём В.',
      car: 'BMW 320i · Замена цепи ГРМ',
      date: '11 октября',
      rating: 5,
      text: 'Делал замену ГРМ и замену масла в АКПП. Всё сделали в обещанный срок, старые запчасти сложили в багажник, выдали гарантийный лист. По уровню подхода — как у официального дилера, но адекватнее по цене.'
    }
  ]
};

/* ==========================================================================
   SVG-ИКОНКИ ДЛЯ КАРТОЧЕК УСЛУГ
   ========================================================================== */
const SERVICE_ICONS = {
  to: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-3-3 2.3-2.3Z"/></svg>',
  diag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="3"/><path d="M7 11h2.5l1.5-3 2 6 1.5-3H17"/><path d="M8 21h8"/></svg>',
  brakes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg>',
  tires: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 7.5V3M15.9 14.25l3.9 2.25M8.1 14.25l-3.9 2.25"/></svg>',
  body: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14l2-5.5A2 2 0 0 1 6.9 7h10.2A2 2 0 0 1 19 8.5L21 14"/><rect x="2" y="14" width="20" height="5" rx="2"/><circle cx="6.5" cy="16.5" r="1"/><circle cx="17.5" cy="16.5" r="1"/></svg>',
  engine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10H7z"/><path d="M10 4h4M12 4v3M4 10v4M4 12h3M20 10v4M17 12h3M9 17v2h6v-2"/></svg>'
};

/* ==========================================================================
   СОСТОЯНИЕ ПРИЛОЖЕНИЯ
   ========================================================================== */
const state = {
  activeCategoryId: CONFIG.services[0]?.id || '',
  selectedIds: new Set(),
  isAccordionOpen: false
};

// Плоский справочник всех позиций сметы для быстрого поиска
const ALL_ESTIMATE_ITEMS = new Map();
CONFIG.services.forEach((service) => {
  service.items.forEach((item) => {
    ALL_ESTIMATE_ITEMS.set(item.id, {
      ...item,
      categoryId: service.id,
      categoryName: service.category
    });
  });
});

/* ==========================================================================
   ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
   ========================================================================== */
function formatPrice(value) {
  return new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
}

function formatDuration(totalMin) {
  if (!totalMin) return '0 мин';
  const hours = Math.floor(totalMin / 60);
  const mins = totalMin % 60;
  if (hours === 0) return `${mins} мин`;
  if (mins === 0) return `${hours} ч`;
  return `${hours} ч ${mins} мин`;
}

function getInitials(text) {
  const words = String(text || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return (words[0] || 'AS').slice(0, 2).toUpperCase();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getSelectedSummary() {
  let total = 0;
  let durationMin = 0;
  const items = [];

  state.selectedIds.forEach((id) => {
    const item = ALL_ESTIMATE_ITEMS.get(id);
    if (item) {
      total += item.price;
      durationMin += item.durationMin;
      items.push(item);
    }
  });

  return {
    count: items.length,
    total,
    durationMin,
    items
  };
}

/* ==========================================================================
   1. ПОДСТАНОВКА ДАННЫХ ИЗ CONFIG В DOM
   ========================================================================== */
function applyConfig() {
  // Заголовок вкладки
  document.title = `${CONFIG.name} — ${CONFIG.tagline}`;

  // Монограмма логотипа (генерируется из названия)
  const initials = getInitials(CONFIG.name);
  ['header-logo-badge', 'footer-logo-badge', 'map-pin-badge'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = initials;
  });

  // Текстовые привязки data-bind
  document.querySelectorAll('[data-bind]').forEach((el) => {
    const key = el.getAttribute('data-bind');
    if (key && CONFIG[key] !== undefined) {
      el.textContent = CONFIG[key];
    }
  });

  // Телефоны data-bind-phone
  document.querySelectorAll('[data-bind-phone]').forEach((el) => {
    el.textContent = CONFIG.phone;
    el.setAttribute('href', `tel:${CONFIG.phoneRaw}`);
  });

  // Внешние ссылки (Яндекс.Карты, WhatsApp, Telegram)
  const yandexReviews = document.getElementById('yandex-reviews-link');
  const mapYandex = document.getElementById('map-yandex-link');
  const waLink = document.getElementById('contact-whatsapp');
  const tgLink = document.getElementById('contact-telegram');

  if (yandexReviews) yandexReviews.href = CONFIG.yandexMapsUrl;
  if (mapYandex) mapYandex.href = CONFIG.yandexMapsUrl;
  if (waLink) waLink.href = CONFIG.whatsappUrl;
  if (tgLink) tgLink.href = CONFIG.telegramUrl;

  // Текущий год в футере
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

/* ==========================================================================
   2. РЕНДЕР СЕКЦИЙ ИЗ CONFIG
   ========================================================================== */
function renderMarquee() {
  const track = document.getElementById('marquee-track');
  if (!track) return;

  const groupMarkup = CONFIG.marqueeItems
    .map(
      (text) => `
      <span class="marquee-item">
        <span class="marquee-dot" aria-hidden="true"></span>
        <span>${escapeHtml(text)}</span>
      </span>`
    )
    .join('');

  // Дублируем группу для бесшовной бесконечной прокрутки
  track.innerHTML = `
    <div class="marquee-group">${groupMarkup}</div>
    <div class="marquee-group" aria-hidden="true">${groupMarkup}</div>
  `;
}

function renderServicesBento() {
  const container = document.getElementById('services-bento');
  if (!container) return;

  container.innerHTML = CONFIG.services
    .map((service, index) => {
      const iconSvg = SERVICE_ICONS[service.icon] || SERVICE_ICONS.to;
      const darkClass = service.dark ? ' is-dark' : '';
      return `
        <article
          class="service-card${darkClass}"
          data-service-id="${escapeHtml(service.id)}"
          data-tilt
          data-reveal
          data-delay="${(index % 3) * 80}"
          tabindex="0"
          role="button"
          aria-pressed="false"
        >
          <div class="service-top">
            <div class="service-head-row">
              <span class="service-icon-box" aria-hidden="true">${iconSvg}</span>
              <span class="service-code">${escapeHtml(service.code)}</span>
            </div>
            <div>
              <h3 class="service-title">${escapeHtml(service.title)}</h3>
              <p class="service-desc">${escapeHtml(service.description)}</p>
            </div>
          </div>

          <div class="service-bottom">
            <div class="service-price-wrap">
              <span class="service-price">от ${formatPrice(service.priceFrom)}</span>
              <span class="service-meta-time">~ ${formatDuration(service.durationMin)}</span>
            </div>
            <span class="service-select-btn" data-service-btn>+ В смету</span>
          </div>
        </article>
      `;
    })
    .join('');

  // Клик и клавиатура по карточкам услуг
  container.querySelectorAll('.service-card').forEach((card) => {
    const toggleCategory = () => {
      const serviceId = card.getAttribute('data-service-id');
      const service = CONFIG.services.find((s) => s.id === serviceId);
      if (!service || !service.items.length) return;

      const selectedInCategory = service.items.filter((i) => state.selectedIds.has(i.id));
      if (selectedInCategory.length > 0) {
        // Снимаем выбранные позиции этой категории
        selectedInCategory.forEach((i) => state.selectedIds.delete(i.id));
      } else {
        // Добавляем базовую позицию категории и переключаем таб в смете на неё
        state.selectedIds.add(service.items[0].id);
        state.activeCategoryId = service.id;
      }

      syncAllViews();
    };

    card.addEventListener('click', toggleCategory);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleCategory();
      }
    });
  });
}

function renderEstimateTabs() {
  const tabsEl = document.getElementById('estimate-tabs');
  if (!tabsEl) return;

  tabsEl.innerHTML = CONFIG.services
    .map((service) => {
      const isActive = service.id === state.activeCategoryId;
      const countInCat = service.items.filter((i) => state.selectedIds.has(i.id)).length;
      const badge = countInCat > 0 ? ` (${countInCat})` : '';
      return `
        <button
          type="button"
          class="estimate-tab${isActive ? ' is-active' : ''}"
          role="tab"
          aria-selected="${isActive}"
          data-tab-id="${escapeHtml(service.id)}"
        >
          ${escapeHtml(service.category)}${badge}
        </button>
      `;
    })
    .join('');

  tabsEl.querySelectorAll('.estimate-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCategoryId = btn.getAttribute('data-tab-id');
      renderEstimateTabs();
      renderEstimateList();
    });
  });
}

function renderEstimateList() {
  const listEl = document.getElementById('estimate-list');
  if (!listEl) return;

  const currentService = CONFIG.services.find((s) => s.id === state.activeCategoryId);
  if (!currentService) return;

  listEl.innerHTML = currentService.items
    .map((item) => {
      const isChecked = state.selectedIds.has(item.id);
      return `
        <div
          class="estimate-item${isChecked ? ' is-checked' : ''}"
          data-item-id="${escapeHtml(item.id)}"
          role="checkbox"
          aria-checked="${isChecked}"
          tabindex="0"
        >
          <div class="estimate-item-info">
            <span class="estimate-item-name">${escapeHtml(item.name)}</span>
            <span class="estimate-item-meta">${escapeHtml(currentService.category)} · ~ ${formatDuration(item.durationMin)}</span>
          </div>
          <div class="estimate-item-right">
            <span class="estimate-item-price">от ${formatPrice(item.price)}</span>
            <span class="estimate-check-btn" aria-hidden="true">${isChecked ? '✓' : '+'}</span>
          </div>
        </div>
      `;
    })
    .join('');

  listEl.querySelectorAll('.estimate-item').forEach((row) => {
    const toggleItem = () => {
      const id = row.getAttribute('data-item-id');
      if (state.selectedIds.has(id)) {
        state.selectedIds.delete(id);
      } else {
        state.selectedIds.add(id);
      }
      syncAllViews();
    };

    row.addEventListener('click', toggleItem);
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleItem();
      }
    });
  });
}

function renderAdvantages() {
  const grid = document.getElementById('advantages-grid');
  if (!grid) return;

  grid.innerHTML = CONFIG.advantages
    .map(
      (adv, idx) => `
      <article class="bento-card advantage-card" data-reveal data-delay="${idx * 80}">
        <div class="advantage-top">
          <span class="advantage-num">${escapeHtml(adv.num)}</span>
        </div>
        <div class="advantage-metric">
          <span data-counter="${adv.counter}">${adv.counter}</span><span>${escapeHtml(adv.suffix)}</span>
        </div>
        <div>
          <h3 class="advantage-title">${escapeHtml(adv.title)}</h3>
          <p class="advantage-text">${escapeHtml(adv.text)}</p>
        </div>
      </article>
    `
    )
    .join('');
}

function renderReviews() {
  const grid = document.getElementById('reviews-grid');
  if (!grid) return;

  grid.innerHTML = CONFIG.reviews
    .map((rev, idx) => {
      const stars = '★'.repeat(rev.rating) + '☆'.repeat(Math.max(0, 5 - rev.rating));
      return `
        <article class="bento-card review-card" data-reveal data-delay="${idx * 90}">
          <div>
            <div class="review-head">
              <span class="review-stars" aria-label="Оценка ${rev.rating} из 5">${stars}</span>
              <span class="review-date">${escapeHtml(rev.date)}</span>
            </div>
            <p class="review-text" style="margin-top: 14px;">«${escapeHtml(rev.text)}»</p>
          </div>
          <div class="review-author">
            <span class="review-avatar" aria-hidden="true">${getInitials(rev.name)}</span>
            <div>
              <span class="review-author-name">${escapeHtml(rev.name)}</span>
              <span class="review-author-car">${escapeHtml(rev.car)}</span>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

/* ==========================================================================
   3. СИНХРОНИЗАЦИЯ СОСТОЯНИЯ: BENTO <-> СМЕТА <-> ФОРМА ЗАПИСИ
   ========================================================================== */
function syncAllViews() {
  const summary = getSelectedSummary();

  // 1) Обновляем карточки в Bento-сетке услуг
  document.querySelectorAll('.service-card').forEach((card) => {
    const serviceId = card.getAttribute('data-service-id');
    const service = CONFIG.services.find((s) => s.id === serviceId);
    if (!service) return;

    const countInCat = service.items.filter((i) => state.selectedIds.has(i.id)).length;
    const isSelected = countInCat > 0;
    card.classList.toggle('is-selected', isSelected);
    card.setAttribute('aria-pressed', String(isSelected));

    const btnLabel = card.querySelector('[data-service-btn]');
    if (btnLabel) {
      btnLabel.textContent = isSelected ? `В смете (${countInCat}) ✓` : '+ В смету';
    }
  });

  // 2) Обновляем шапку аккордеона сметы
  const accCount = document.getElementById('acc-count');
  const accTotal = document.getElementById('acc-total');
  if (accCount) accCount.textContent = String(summary.count);
  if (accTotal) accTotal.textContent = `от ${formatPrice(summary.total)}`;

  // 3) Обновляем табы и список сметы
  renderEstimateTabs();
  renderEstimateList();

  // 4) Обновляем сводку сметы (справа/снизу)
  const summaryCount = document.getElementById('summary-count');
  const summaryTime = document.getElementById('summary-time');
  const summaryTotal = document.getElementById('summary-total');
  const clearBtn = document.getElementById('estimate-clear-btn');
  const summaryList = document.getElementById('summary-selected-list');

  if (summaryCount) summaryCount.textContent = String(summary.count);
  if (summaryTime) summaryTime.textContent = formatDuration(summary.durationMin);
  if (summaryTotal) summaryTotal.textContent = `от ${formatPrice(summary.total)}`;
  if (clearBtn) clearBtn.hidden = summary.count === 0;

  if (summaryList) {
    if (summary.count === 0) {
      summaryList.innerHTML =
        '<p class="summary-empty">Выберите нужные работы слева — мы сразу посчитаем ориентировочную стоимость и время.</p>';
    } else {
      summaryList.innerHTML = summary.items
        .map(
          (item) => `
          <div class="summary-mini-item">
            <span>${escapeHtml(item.name)}</span>
            <button type="button" data-remove-id="${escapeHtml(item.id)}" aria-label="Удалить услугу">×</button>
          </div>
        `
        )
        .join('');

      summaryList.querySelectorAll('[data-remove-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.selectedIds.delete(btn.getAttribute('data-remove-id'));
          syncAllViews();
        });
      });
    }
  }

  // 5) Обновляем чипы и итог в форме быстрой записи
  const triggerText = document.getElementById('picker-trigger-text');
  const triggerBadge = document.getElementById('picker-trigger-badge');
  const chipsContainer = document.getElementById('form-selected-chips');
  const miniBox = document.getElementById('form-estimate-mini');
  const miniTotal = document.getElementById('form-estimate-total');

  if (triggerText) {
    triggerText.textContent =
      summary.count > 0 ? `Выбрано услуг: ${summary.count}` : 'Выбрать услуги из сметы';
    triggerText.classList.toggle('has-items', summary.count > 0);
  }
  if (triggerBadge) {
    triggerBadge.textContent = summary.count > 0 ? 'Изменить' : '+ Смета';
  }

  if (chipsContainer) {
    chipsContainer.hidden = summary.count === 0;
    chipsContainer.innerHTML = summary.items
      .map(
        (item) => `
        <span class="service-chip">
          <span>${escapeHtml(item.name)}</span>
          <button type="button" class="chip-remove" data-chip-remove="${escapeHtml(item.id)}" aria-label="Убрать из заявки">×</button>
        </span>
      `
      )
      .join('');

    chipsContainer.querySelectorAll('[data-chip-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedIds.delete(btn.getAttribute('data-chip-remove'));
        syncAllViews();
      });
    });
  }

  if (miniBox && miniTotal) {
    miniBox.hidden = summary.count === 0;
    miniTotal.textContent = `от ${formatPrice(summary.total)}`;
  }
}

/* ==========================================================================
   4. АККОРДЕОН СМЕТЫ И ПЛАВНЫЕ ПЕРЕХОДЫ
   ========================================================================== */
function setAccordionOpen(open) {
  const accordion = document.getElementById('estimate-accordion');
  const toggleBtn = document.getElementById('estimate-toggle');
  const panel = document.getElementById('estimate-panel');
  const hint = document.getElementById('acc-hint');
  if (!accordion || !toggleBtn || !panel) return;

  state.isAccordionOpen = open;
  accordion.classList.toggle('is-open', open);
  toggleBtn.setAttribute('aria-expanded', String(open));
  panel.setAttribute('aria-hidden', String(!open));
  if (hint) hint.textContent = open ? 'Свернуть' : 'Раскрыть';
}

function scrollToBookingForm() {
  const card = document.getElementById('booking-form');
  if (!card) return;

  card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  card.classList.add('is-highlighted');
  setTimeout(() => card.classList.remove('is-highlighted'), 1600);

  const nameInput = document.getElementById('input-name');
  const phoneInput = document.getElementById('input-phone');
  setTimeout(() => {
    if (nameInput && !nameInput.value.trim()) {
      nameInput.focus({ preventScroll: true });
    } else if (phoneInput) {
      phoneInput.focus({ preventScroll: true });
    }
  }, 450);
}

function initEstimateControls() {
  const toggleBtn = document.getElementById('estimate-toggle');
  const openTrigger = document.getElementById('open-estimate-trigger');
  const clearBtn = document.getElementById('estimate-clear-btn');
  const bookBtn = document.getElementById('estimate-book-btn');

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      setAccordionOpen(!state.isAccordionOpen);
    });
  }

  // Клик по «Выбрать услуги» в форме записи -> скролл к смете + раскрытие
  if (openTrigger) {
    openTrigger.addEventListener('click', () => {
      setAccordionOpen(true);
      const section = document.getElementById('estimate');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      state.selectedIds.clear();
      syncAllViews();
    });
  }

  if (bookBtn) {
    bookBtn.addEventListener('click', () => {
      scrollToBookingForm();
    });
  }

  // Все кнопки «Записаться» с data-scroll-booking
  document.querySelectorAll('[data-scroll-booking]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      closeMobileMenu();
      scrollToBookingForm();
    });
  });
}

/* ==========================================================================
   5. МОБИЛЬНОЕ МЕНЮ
   ========================================================================== */
function closeMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (!btn || !drawer) return;
  btn.setAttribute('aria-expanded', 'false');
  drawer.hidden = true;
}

function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (!btn || !drawer) return;

  btn.addEventListener('click', () => {
    const isExpanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!isExpanded));
    drawer.hidden = isExpanded;
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
  });
}

/* ==========================================================================
   6. ПОВТОРЯЮЩИЕСЯ СКРОЛЛ-АНИМАЦИИ + СЧЁТЧИКИ (IntersectionObserver)
   ========================================================================== */
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-counter'), 10);
  if (Number.isNaN(target)) return;

  if (el._rafId) cancelAnimationFrame(el._rafId);

  const duration = 900;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = String(Math.round(eased * target));
    if (progress < 1) {
      el._rafId = requestAnimationFrame(tick);
    } else {
      el.textContent = String(target);
      el._rafId = null;
    }
  }

  el._rafId = requestAnimationFrame(tick);
}

function initScrollAnimations() {
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (!revealEls.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const el = entry.target;
        const delay = parseInt(el.getAttribute('data-delay') || '0', 10);

        if (entry.isIntersecting) {
          el.style.transitionDelay = `${delay}ms`;
          el.classList.add('is-visible');

          // Запускаем счётчики внутри появившегося блока
          el.querySelectorAll('[data-counter]').forEach((counterEl) => {
            animateCounter(counterEl);
          });
        } else {
          // Сбрасываем состояние при выходе из зоны видимости, чтобы анимация повторялась
          el.style.transitionDelay = '0ms';
          el.classList.remove('is-visible');

          el.querySelectorAll('[data-counter]').forEach((counterEl) => {
            if (counterEl._rafId) cancelAnimationFrame(counterEl._rafId);
            counterEl.textContent = '0';
          });
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -4% 0px'
    }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   7. 3D-TILT КАРТОЧЕК И МАГНИТНЫЕ КНОПКИ (ТОЛЬКО ДЛЯ МЫШИ/ПК)
   ========================================================================== */
function initPointerEffects() {
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!isFinePointer || prefersReduced) return;

  // 3D-наклон и блик на карточках услуг
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = x / rect.width;
      const py = y / rect.height;

      const rotateY = (px - 0.5) * 9;
      const rotateX = (0.5 - py) * 9;

      card.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
      card.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
      card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
    });

    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });

  // Магнитный эффект для главных CTA-кнопок
  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const offsetX = (e.clientX - rect.left - rect.width / 2) * 0.22;
      const offsetY = (e.clientY - rect.top - rect.height / 2) * 0.28;
      btn.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
    });

    btn.addEventListener('pointerleave', () => {
      btn.style.transform = 'translate3d(0, 0, 0)';
    });
  });
}

/* ==========================================================================
   8. ФОРМА ЗАПИСИ: ВАЛИДАЦИЯ И ОТПРАВКА В TELEGRAM
   ========================================================================== */
async function sendToTelegram(messageText) {
  const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text: messageText,
      parse_mode: 'HTML'
    })
  });

  if (!response.ok) {
    throw new Error(`Telegram API error: ${response.status}`);
  }
  return response.json();
}

function initBookingForm() {
  const form = document.getElementById('quick-booking-form');
  if (!form) return;

  const nameInput = document.getElementById('input-name');
  const phoneInput = document.getElementById('input-phone');
  const commentInput = document.getElementById('input-comment');
  const nameError = document.getElementById('error-name');
  const phoneError = document.getElementById('error-phone');
  const statusBox = document.getElementById('form-status');
  const submitBtn = document.getElementById('booking-submit-btn');

  function clearErrors() {
    nameInput.classList.remove('is-invalid');
    phoneInput.classList.remove('is-invalid');
    nameError.textContent = '';
    phoneError.textContent = '';
  }

  nameInput.addEventListener('input', () => {
    nameInput.classList.remove('is-invalid');
    nameError.textContent = '';
  });

  phoneInput.addEventListener('input', () => {
    phoneInput.classList.remove('is-invalid');
    phoneError.textContent = '';
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();
    statusBox.hidden = true;
    statusBox.className = 'form-status';

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const comment = commentInput.value.trim();
    const phoneDigits = phone.replace(/\D/g, '');

    let hasError = false;

    if (name.length < 2) {
      nameInput.classList.add('is-invalid');
      nameError.textContent = 'Укажите ваше имя (минимум 2 символа)';
      hasError = true;
    }

    if (phoneDigits.length < 10) {
      phoneInput.classList.add('is-invalid');
      phoneError.textContent = 'Введите корректный номер телефона';
      hasError = true;
    }

    if (hasError) return;

    const summary = getSelectedSummary();
    const servicesLines = summary.items.length
      ? summary.items.map((item) => `• ${item.name} (от ${formatPrice(item.price)})`).join('\n')
      : '• Не выбраны (требуется консультация)';

    const messageText = [
      `<b>Новая заявка — ${escapeHtml(CONFIG.name)}</b>`,
      `<b>Имя:</b> ${escapeHtml(name)}`,
      `<b>Телефон:</b> ${escapeHtml(phone)}`,
      comment ? `<b>Комментарий:</b> ${escapeHtml(comment)}` : null,
      `<b>Услуги:</b>\n${servicesLines}`,
      summary.count > 0 ? `<b>Предварительная смета:</b> от ${formatPrice(summary.total)}` : null
    ]
      .filter(Boolean)
      .join('\n');

    const labelEl = submitBtn.querySelector('.btn-label');
    submitBtn.disabled = true;
    if (labelEl) labelEl.textContent = 'Отправляем...';

    try {
      if (BOT_TOKEN && CHAT_ID) {
        await sendToTelegram(messageText);
      } else {
        // Демо-режим без настроенного бота: короткая пауза для естественного отклика
        await new Promise((resolve) => setTimeout(resolve, 450));
      }

      statusBox.hidden = false;
      statusBox.classList.add('is-success');
      statusBox.textContent =
        summary.count > 0
          ? `Заявка принята, ${name}! Выбрано услуг: ${summary.count} (от ${formatPrice(summary.total)}). Мастер-приёмщик свяжется с вами в течение 5 минут.`
          : `Заявка принята, ${name}! Мастер-приёмщик перезвонит по номеру ${phone} в течение 5 минут.`;

      form.reset();
      state.selectedIds.clear();
      syncAllViews();
    } catch (err) {
      statusBox.hidden = false;
      statusBox.classList.add('is-error');
      statusBox.textContent = `Не удалось отправить заявку автоматически. Пожалуйста, позвоните нам по номеру ${CONFIG.phone}.`;
    } finally {
      submitBtn.disabled = false;
      if (labelEl) labelEl.textContent = 'Отправить заявку';
    }
  });
}

/* ==========================================================================
   9. ПЛАВАЮЩИЕ НЕОНОВО-ЦИАНОВЫЕ ЛИНИИ НА ФОНЕ (CANVAS 2D)
   ========================================================================== */
function initBackgroundLines() {
  const canvas = document.getElementById('bg-lines-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let isMobile = false;
  let rafId = null;

  // 8 длинных изогнутых волокон (по 4 слева и справа, с пересечениями под острым углом)
  const RIBBONS = [
    // Левая сторона
    { side: 'L', sx: -0.04, sy: 0.04, c1x: 0.24, c1y: 0.26, c2x: 0.05, c2y: 0.68, ex: 0.28, ey: 1.06, width: 2.1, alpha: 0.34, color: '#67e8f9', speed: 0.00038, phase: 0.0, amp: 0.045 },
    { side: 'L', sx: 0.08, sy: -0.05, c1x: -0.02, c1y: 0.36, c2x: 0.30, c2y: 0.56, ex: 0.04, ey: 1.05, width: 1.7, alpha: 0.26, color: '#5eead4', speed: 0.00031, phase: 1.6, amp: 0.052 },
    { side: 'L', sx: -0.05, sy: 0.32, c1x: 0.20, c1y: 0.44, c2x: 0.14, c2y: 0.80, ex: -0.03, ey: 1.08, width: 2.3, alpha: 0.22, color: '#22d3ee', speed: 0.00042, phase: 3.1, amp: 0.04 },
    { side: 'L', sx: 0.16, sy: -0.04, c1x: 0.06, c1y: 0.28, c2x: 0.26, c2y: 0.72, ex: 0.14, ey: 1.06, width: 1.5, alpha: 0.20, color: '#67e8f9', speed: 0.00028, phase: 4.5, amp: 0.038 },
    // Правая сторона
    { side: 'R', sx: 1.04, sy: 0.02, c1x: 0.76, c1y: 0.28, c2x: 0.94, c2y: 0.66, ex: 0.72, ey: 1.06, width: 2.2, alpha: 0.34, color: '#67e8f9', speed: 0.00036, phase: 0.8, amp: 0.046 },
    { side: 'R', sx: 0.91, sy: -0.05, c1x: 1.02, c1y: 0.34, c2x: 0.68, c2y: 0.58, ex: 0.95, ey: 1.05, width: 1.7, alpha: 0.26, color: '#5eead4', speed: 0.00032, phase: 2.4, amp: 0.05 },
    { side: 'R', sx: 1.05, sy: 0.28, c1x: 0.79, c1y: 0.46, c2x: 0.86, c2y: 0.82, ex: 1.03, ey: 1.08, width: 2.4, alpha: 0.22, color: '#22d3ee', speed: 0.00040, phase: 3.9, amp: 0.042 },
    { side: 'R', sx: 0.84, sy: -0.04, c1x: 0.94, c1y: 0.30, c2x: 0.74, c2y: 0.74, ex: 0.86, ey: 1.06, width: 1.5, alpha: 0.20, color: '#5eead4', speed: 0.00027, phase: 5.2, amp: 0.036 }
  ];

  // На мобильных оставляем 4 ключевые линии (по 2 с каждого края) для стабильных 60 FPS
  const MOBILE_INDICES = [0, 1, 4, 5];

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    isMobile = width <= 768;
    dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (prefersReduced) drawFrame(0);
  }

  function drawFrame(time) {
    ctx.clearRect(0, 0, width, height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const activeList = isMobile
      ? MOBILE_INDICES.map((i) => RIBBONS[i])
      : RIBBONS;

    for (let i = 0; i < activeList.length; i += 1) {
      const r = activeList[i];
      const t = time * r.speed + r.phase;
      const sway1 = Math.sin(t) * r.amp * width;
      const sway2 = Math.cos(t * 0.85 + 1.1) * r.amp * width;
      const driftY = Math.sin(t * 0.65) * 0.03 * height;

      const sx = r.sx * width;
      const sy = r.sy * height;
      const c1x = r.c1x * width + sway1;
      const c1y = r.c1y * height + driftY;
      const c2x = r.c2x * width + sway2;
      const c2y = r.c2y * height - driftY;
      const ex = r.ex * width + sway1 * 0.35;
      const ey = r.ey * height;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.bezierCurveTo(c1x, c1y, c2x, c2y, ex, ey);
      ctx.strokeStyle = r.color;
      ctx.globalAlpha = isMobile ? r.alpha * 0.82 : r.alpha;
      ctx.lineWidth = r.width;
      ctx.shadowColor = r.color;
      ctx.shadowBlur = isMobile ? 6 : 12;
      ctx.stroke();
      ctx.restore();
    }
  }

  function animate(now) {
    if (!document.hidden) {
      drawFrame(now);
    }
    rafId = requestAnimationFrame(animate);
  }

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 120);
  });

  document.addEventListener('visibilitychange', () => {
    if (prefersReduced) return;
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      rafId = requestAnimationFrame(animate);
    }
  });

  resize();
  if (!prefersReduced) {
    rafId = requestAnimationFrame(animate);
  }
}

/* ==========================================================================
   ИНИЦИАЛИЗАЦИЯ ПРИЛОЖЕНИЯ
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  applyConfig();
  renderMarquee();
  renderServicesBento();
  renderAdvantages();
  renderReviews();
  syncAllViews();

  initEstimateControls();
  initMobileMenu();
  initScrollAnimations();
  initPointerEffects();
  initBookingForm();
  initBackgroundLines();
});
