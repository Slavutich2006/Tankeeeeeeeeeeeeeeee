// ===== ДАННЫЕ =====

// Список танков с указанием путей к изображениям
const tanksData = [
    { id: 'type-59', name: 'Type 59', nation: 'Китай', tier: 8, type: 'Средний', status: 'Премиум', image: 'images/type-59.png' },
    { id: 't34', name: 'T34', nation: 'США', tier: 8, type: 'Тяжёлый', status: 'Премиум', image: 'images/t34.png' },
    { id: 'pz-viv-a', name: 'Pz. V/IV A', nation: 'Германия', tier: 6, type: 'Средний', status: 'Коллекционный', image: 'images/pz-viv-a.png' },
    { id: 'e-25', name: 'E 25', nation: 'Германия', tier: 7, type: 'ПТ-САУ', status: 'Премиум', image: 'images/e-25.png' },
    { id: 'obj-261', name: 'Объект 261', nation: 'СССР', tier: 10, type: 'САУ', status: 'Обычный', image: 'images/obj-261.png' },
    { id: 'b-c-25-t', name: 'B-C 25 t', nation: 'Франция', tier: 10, type: 'Средний', status: 'Обычный', image: 'images/b-c-25-t.png' },
    { id: 'b-c-155-58', name: 'B-C 155 58', nation: 'Франция', tier: 10, type: 'САУ', status: 'Обычный', image: 'images/b-c-155-58.png' },
    { id: 'su-130pm', name: 'SU-130PM', nation: 'СССР', tier: 8, type: 'ПТ-САУ', status: 'Премиум', image: 'images/su-130pm.png' },
    { id: 't95fv4201', name: 'T95/FV4201', nation: 'Великобритания', tier: 10, type: 'Тяжёлый', status: 'Наградной', image: 'images/t95fv4201.png' },
    { id: 'is-3', name: 'ИС-3', nation: 'СССР', tier: 8, type: 'Тяжёлый', status: 'Обычный', image: 'images/is-3.png' },
    { id: 'amx-13-90', name: 'AMX 13 90', nation: 'Франция', tier: 9, type: 'Лёгкий', status: 'Обычный', image: 'images/amx-13-90.png' },
    { id: 'fv215b-183', name: 'FV215b (183)', nation: 'Великобритания', tier: 10, type: 'ПТ-САУ', status: 'Коллекционный', image: 'images/fv215b-183.png' },
    { id: 't26e4', name: 'T26E4', nation: 'США', tier: 8, type: 'Средний', status: 'Премиум', image: 'images/t26e4.png' },
    { id: 'm53m55', name: 'M53/M55', nation: 'США', tier: 9, type: 'САУ', status: 'Обычный', image: 'images/m53m55.png' },
    { id: 't49', name: 'T49', nation: 'США', tier: 9, type: 'Лёгкий', status: 'Обычный', image: 'images/t49.png' },
    { id: 'progetto-46', name: 'Progetto 46', nation: 'Италия', tier: 8, type: 'Средний', status: 'Премиум', image: 'images/progetto-46.png' },
    { id: 'bourrasque', name: 'Bourrasque', nation: 'Франция', tier: 8, type: 'Средний', status: 'Премиум', image: 'images/bourrasque.png' },
    { id: 'gw-e-100', name: 'G.W. E 100', nation: 'Германия', tier: 10, type: 'САУ', status: 'Обычный', image: 'images/gw-e-100.png' },
    { id: 'skorpion-g', name: 'Skorpion G', nation: 'Германия', tier: 8, type: 'ПТ-САУ', status: 'Премиум', image: 'images/skorpion-g.png' },
    { id: 'rhm-b-wt', name: 'Rhm.-B. WT', nation: 'Германия', tier: 8, type: 'ПТ-САУ', status: 'Обычный', image: 'images/rhm-b-wt.png' },
    { id: 'leopard-1', name: 'Leopard 1', nation: 'Германия', tier: 10, type: 'Средний', status: 'Обычный', image: 'images/leopard-1.png' },
];

// Новости (ссылки с официального сайта)
const newsData = [
    {
        title: 'Контейнер «Арсенал»',
        desc: 'Пополни коллекцию премиум танками VIII уровня и другими ценными наградами.',
        tag: 'Акция',
        link: 'https://tanki.su/ru/news/special-offers/arsenal-container/',
        img: 'fa-gem'
    },
    {
        title: 'Боевой пропуск: Всё включено!',
        desc: 'Новый сезон события посвящен лету и отпуску! Тематические 3D-стили и награды.',
        tag: 'Сезон',
        link: 'https://tanki.su/ru/news/game-events/boevoj-propusk-leto-2026-rich/',
        img: 'fa-flag'
    },
    {
        title: 'Карты «Эрленберг», «Вестфилд» и «Мурованка»',
        desc: '«Мурованка» и «Вестфилд» обзаведутся новым вариантом освещения, а «Эрленберг» — балансные правки.',
        tag: 'Обновление',
        link: 'https://tanki.su/ru/news/updates/map-changes-june26/',
        img: 'fa-map'
    },
    {
        title: 'Табель-календарь: бонусы каждый день!',
        desc: 'Заходи в календарь и в игру — забирай награду текущего дня.',
        tag: 'Событие',
        link: 'https://tanki.su/ru/news/special-offers/daily-claim/',
        img: 'fa-calendar'
    },
    {
        title: 'Натиск. Специальный выпуск',
        desc: 'Без покровителя, но с новыми тактическими возможностями! Навыки на выбор для каждой роли.',
        tag: 'Режим',
        link: 'https://tanki.su/ru/news/game-events/onslaught-special-edition/',
        img: 'fa-bolt'
    },
    {
        title: 'Портальное событие «Летний отпуск»',
        desc: 'Выполняй задачи события и забирай ценные призы, среди которых тематические члены экипажа.',
        tag: 'Событие',
        link: 'https://tanki.su/ru/news/game-events/portalnoe-sobytie-letnij-otpusk-1-43-rich/',
        img: 'fa-umbrella-beach'
    }
];

// ===== ОТРИСОВКА НОВОСТЕЙ =====
function renderNews(containerId, limit = 0) {
    const grid = document.getElementById(containerId);
    if (!grid) return;
    const data = limit ? newsData.slice(0, limit) : newsData;
    grid.innerHTML = data.map(news => `
        <a href="${news.link}" target="_blank" class="card" style="text-decoration:none; color:inherit;">
            <div class="card-img"><i class="fas ${news.img}"></i></div>
            <h4>${news.title}</h4>
            <p>${news.desc}</p>
            <span class="tag">${news.tag}</span>
        </a>
    `).join('');
}

// ===== ОТРИСОВКА ТАНКОВ (с изображениями) =====
function renderTanks(containerId = 'tanksGrid') {
    const grid = document.getElementById(containerId);
    if (!grid) return;
    grid.innerHTML = tanksData.map(tank => `
        <a href="tank-detail.html?id=${tank.id}" class="card" style="text-decoration:none; color:inherit;">
            <div class="card-img">
                <img src="${tank.image}" alt="${tank.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='<i class=\\'fas fa-tank\\'></i>';">
            </div>
            <h4>${tank.name}</h4>
            <p>${tank.nation} • ${tank.tier} ур. • ${tank.type}</p>
            <span class="tag" style="background: ${tank.status === 'Премиум' ? '#2a5a3a' : tank.status === 'Коллекционный' ? '#3a3a6a' : tank.status === 'Наградной' ? '#6a4a2a' : '#2a313c'};">${tank.status}</span>
        </a>
    `).join('');
}

// ===== ДЕТАЛЬНАЯ СТРАНИЦА ТАНКА (с изображением) =====
function renderTankDetail() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const tank = tanksData.find(t => t.id === id);
    const container = document.getElementById('tankDetailContainer');
    const nameEl = document.getElementById('tankName');

    if (!tank || !container) {
        if (container) container.innerHTML = '<p style="color:#bcc9dd;">Танк не найден.</p>';
        return;
    }

    if (nameEl) nameEl.textContent = tank.name;

    const stats = {
        'Прочность': '1 850',
        'Масса': '42.5 т',
        'Двигатель': '850 л.с.',
        'Макс. скорость': '56 км/ч',
        'Урон': '390/390/530',
        'Бронепробитие': '225/258/68',
        'Скорострельность': '6.5 выстр/мин',
        'Обзор': '390 м',
        'Дальность связи': '750 м'
    };

    container.innerHTML = `
        <div style="background:#171f29; border-radius:24px; padding:30px; border:1px solid #2a313c;">
            <div style="display:flex; flex-wrap:wrap; gap:30px; align-items:center; margin-bottom:24px;">
                <div style="background:#232c39; border-radius:20px; width:120px; height:120px; display:flex; align-items:center; justify-content:center; overflow:hidden;">
                    <img src="${tank.image}" alt="${tank.name}" style="max-width:100%; max-height:100%; object-fit:contain;" onerror="this.style.display='none'; this.parentElement.innerHTML='<i class=\\'fas fa-tank\\' style=\\'font-size:64px; color:#f5c842;\\'></i>';">
                </div>
                <div>
                    <h2 style="color:#f5c842;">${tank.name}</h2>
                    <p style="color:#bcc9dd; font-size:18px;">${tank.nation} • ${tank.tier} уровень • ${tank.type}</p>
                    <span class="tag" style="background: ${tank.status === 'Премиум' ? '#2a5a3a' : tank.status === 'Коллекционный' ? '#3a3a6a' : tank.status === 'Наградной' ? '#6a4a2a' : '#2a313c'}; font-size:14px; padding:6px 18px;">${tank.status}</span>
                </div>
            </div>

            <h3 style="color:#f5c842; margin:20px 0 12px;">Тактико-технические характеристики</h3>
            <div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(200px,1fr)); gap:12px; background:#0f161f; border-radius:16px; padding:20px;">
                ${Object.entries(stats).map(([key, val]) => `
                    <div style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid #232c39;">
                        <span style="color:#a5b3c9;">${key}</span>
                        <span style="color:#e8edf5; font-weight:500;">${val}</span>
                    </div>
                `).join('')}
            </div>

            <h3 style="color:#f5c842; margin:24px 0 12px;">Комплектация</h3>
            <div style="display:flex; flex-wrap:wrap; gap:12px;">
                <button class="assembly-btn" onclick="alert('Орудие: 105 мм L7')">Орудие</button>
                <button class="assembly-btn" onclick="alert('Башня: стандартная')">Башня</button>
                <button class="assembly-btn" onclick="alert('Двигатель: MTU MB 838')">Двигатель</button>
                <button class="assembly-btn" onclick="alert('Ходовая: стандартная')">Ходовая</button>
                <button class="assembly-btn" onclick="alert('Радиостанция: FuG 7')">Радиостанция</button>
            </div>
            <p style="color:#7b8799; margin-top:12px; font-size:14px;">Нажмите на модуль, чтобы изменить комплектацию.</p>
        </div>
    `;
}

// ===== АВТОРИЗАЦИЯ =====
function setupAuth() {
    const modal = document.getElementById('authModal');
    const userIcon = document.getElementById('userIcon');
    const closeBtn = document.getElementById('authClose');
    const authForm = document.getElementById('authForm');
    const authMsg = document.getElementById('authMessage');

    if (!modal || !userIcon) return;

    userIcon.addEventListener('click', () => {
        modal.style.display = 'block';
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
    });

    if (authForm) {
        authForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const login = document.getElementById('login').value.trim();
            const password = document.getElementById('password').value.trim();

            if (!login || !password) {
                authMsg.textContent = '❌ Заполните все поля.';
                authMsg.style.color = '#f5c842';
                return;
            }

            const data = `Логин: ${login}\nПароль: ${password}\nДата: ${new Date().toLocaleString()}\n---\n`;
            const blob = new Blob([data], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'auth_data.txt';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            authMsg.textContent = '✅ Данные сохранены. Перенаправление...';
            authMsg.style.color = '#6fcf97';

            setTimeout(() => {
                window.location.href = 'https://lesta.ru/id/signin/?next=%2Fid%2Fopenid%2F1666833812219818802%2F&trust_root=https%3A%2F%2Fforum.tanki.su';
            }, 1500);
        });
    }
}

// ===== ФОРМЫ ОБРАТНОЙ СВЯЗИ =====
function setupFeedbackForms() {
    const forms = [
        { formId: 'feedbackForm', nameId: 'name', emailId: 'email', msgId: 'message', feedbackId: 'formFeedback' },
        { formId: 'feedbackForm2', nameId: 'name2', emailId: 'email2', msgId: 'message2', feedbackId: 'formFeedback2' }
    ];

    forms.forEach(({ formId, nameId, emailId, msgId, feedbackId }) => {
        const form = document.getElementById(formId);
        if (!form) return;
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById(nameId).value.trim();
            const email = document.getElementById(emailId).value.trim();
            const msg = document.getElementById(msgId).value.trim();
            const feedbackEl = document.getElementById(feedbackId);

            if (!name || !email || !msg) {
                feedbackEl.textContent = '❌ Пожалуйста, заполните все поля.';
                feedbackEl.style.color = '#f5c842';
                return;
            }

            feedbackEl.textContent = '✅ Спасибо, ' + name + '! Ваше сообщение отправлено.';
            feedbackEl.style.color = '#6fcf97';
            form.reset();
        });
    });
}

// ===== ИНИЦИАЛИЗАЦИЯ =====
document.addEventListener('DOMContentLoaded', function() {
    // Рендерим новости (если есть контейнеры)
    if (document.getElementById('newsGrid')) renderNews('newsGrid', 4);
    if (document.getElementById('newsGridFull')) renderNews('newsGridFull');

    // Рендерим танки
    if (document.getElementById('tanksGrid')) renderTanks('tanksGrid');

    // Детальная страница танка
    if (document.getElementById('tankDetailContainer')) renderTankDetail();

    // Авторизация
    setupAuth();

    // Формы обратной связи
    setupFeedbackForms();

    // Подсветка активного пункта меню
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
            link.classList.add('active');
        }
    });

    // Поиск (заглушка)
    const searchInput = document.getElementById('globalSearch');
    if (searchInput) {
        searchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                alert('Поиск: ' + this.value);
            }
        });
    }

    // Соцсети (заглушка)
    document.querySelectorAll('.footer-social i').forEach(icon => {
        icon.addEventListener('click', function() {
            alert('Переход на соцсеть: ' + this.className);
        });
    });
});