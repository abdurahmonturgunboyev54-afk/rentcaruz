/* =========================================================
   RENTCAR — PREMIUM CAR RENTAL & LEARNING PLATFORM
   LocalStorage boshqaruvi, Avtomobillar katalogi, Demo ijara,
   Learning Center (8 fan x 100 test), Statistika va Profil
   ========================================================= */

const RC_STORAGE_KEY = 'rentcar_platform_state_v1';

const RC_AVATARS = [
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Sanjar&backgroundColor=b6e3f4',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Malika&backgroundColor=c0aede',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Davron&backgroundColor=d1d4f9',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Kamola&backgroundColor=ffd5dc',
  'https://api.dicebear.com/9.x/bottts/svg?seed=RentCar&backgroundColor=b6e3f4',
  'https://api.dicebear.com/9.x/notionists/svg?seed=Driver&backgroundColor=c0aede'
];

const DEMO_CARS = [
  {
    id: 'car-1',
    brand: 'Mercedes-Benz',
    model: 'E-Class EQE Sedan',
    year: 2025,
    dailyRate: 145,
    engine: '3.0L Turbo / Hybrid',
    gearbox: '9G-Tronic Avtomat',
    fuel: '6.8 L / 100 km',
    seats: '5 o‘rin',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80',
    desc: 'Biznes safarlar va shahar ichidagi qulay harakatlanish uchun premium klass sedan.'
  },
  {
    id: 'car-2',
    brand: 'BMW',
    model: 'X5 xDrive40i',
    year: 2025,
    dailyRate: 165,
    engine: '3.0L TwinPower Turbo',
    gearbox: '8-pog‘onali Steptronic',
    fuel: '8.4 L / 100 km',
    seats: '5 o‘rin',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80',
    desc: 'Keng salon, yuqori dinamika va zamonaviy xavfsizlik tizimlariga ega hashamatli krossover.'
  },
  {
    id: 'car-3',
    brand: 'Tesla',
    model: 'Model Y Long Range',
    year: 2026,
    dailyRate: 130,
    engine: 'Dual Motor Electric',
    gearbox: 'Avtomat (1-speed)',
    fuel: '0 L (Elektromobil)',
    seats: '5 o‘rin',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1000&q=80',
    desc: 'Sokin yurish, ilg‘or autopilot yordamchilari va ekologik toza elektr krossover.'
  },
  {
    id: 'car-4',
    brand: 'Porsche',
    model: 'Cayenne Coupé',
    year: 2025,
    dailyRate: 210,
    engine: '3.0L V6 Turbo',
    gearbox: '8-speed Tiptronic S',
    fuel: '9.6 L / 100 km',
    seats: '4+1 o‘rin',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80',
    desc: 'Sport xarakteri va yuqori darajadagi qulaylikni uyg‘unlashtirgan premium SUV.'
  },
  {
    id: 'car-5',
    brand: 'Audi',
    model: 'A6 Avant Quattro',
    year: 2024,
    dailyRate: 120,
    engine: '2.0L TFSI Quattro',
    gearbox: '7-pog‘onali S tronic',
    fuel: '6.5 L / 100 km',
    seats: '5 o‘rin',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=80',
    desc: 'Uzoq safarlar va oilaviy sayohatlar uchun barqaror va keng universal model.'
  },
  {
    id: 'car-6',
    brand: 'Hyundai',
    model: 'Palisade Calligraphy',
    year: 2025,
    dailyRate: 95,
    engine: '3.8L GDI V6',
    gearbox: '8-pog‘onali Avtomat',
    fuel: '9.2 L / 100 km',
    seats: '7 o‘rin',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1000&q=80',
    desc: 'Katta oila yoki guruh sayohatlari uchun 7 o‘rindiqli qulay va ishonchli avtomobil.'
  }
];

const LEARNING_SUBJECTS = [
  { id: 'math', name: 'Matematika', icon: '📐', desc: 'Algebra, arifmetika, tenglamalar va mantiqiy hisoblar' },
  { id: 'english', name: 'Ingliz tili', icon: '🇬🇧', desc: 'Grammar, Vocabulary, zamonlar va iboralar' },
  { id: 'korean', name: 'Koreys tili', icon: '🇰🇷', desc: 'Hangul, asosiy so‘zlar va TOPIK mashqlari' },
  { id: 'informatics', name: 'Informatika', icon: '💻', desc: 'Algoritmlar, dasturlash, tarmoq va axborot' },
  { id: 'physics', name: 'Fizika', icon: '⚛️', desc: 'Mexanika, elektr, tezlik va energiya' },
  { id: 'chemistry', name: 'Kimyo', icon: '🧪', desc: 'Elementlar, formulalar va kimyoviy reaksiyalar' },
  { id: 'history', name: 'Tarix', icon: '🏛️', desc: 'O‘zbekiston va jahon tarixi voqealari' },
  { id: 'geography', name: 'Geografiya', icon: '🌍', desc: 'Materiklar, okeanlar, davlatlar va iqlim' }
];

// =========================================================
// 8 FAN UCHUN 100 TADAN = 800 TA TEST
// =========================================================
const LC_QUESTION_BANKS = {};

function create100SubjectTests(subId) {
  const arr = [];
  for (let i = 1; i <= 100; i++) {
    if (subId === 'math') {
      const x = i * 4 + 3;
      const y = i * 2 + 6;
      const ans = x + y;
      arr.push({
        id: i,
        q: `${i}-test: ${x} + ${y} yig‘indisini toping.`,
        options: [`${ans}`, `${ans + 5}`, `${ans - 2}`, `${ans + 9}`],
        ans: 0,
        exp: `${x} + ${y} = ${ans}.`
      });
    } else if (subId === 'english') {
      const bank = [
        { q: `Choose the correct word: We ___ a car for our trip. (#${i})`, options: ['rented', 'renting', 'rents', 'rentedly'], ans: 0, exp: 'Past action takes past simple verb "rented".' },
        { q: `Synonym of "Journey" (#${i}):`, options: ['Trip', 'Bill', 'Engine', 'Wheel'], ans: 0, exp: '"Journey" means a trip or travel from one place to another.' },
        { q: `Select the right article: She drove ___ electric car. (#${i})`, options: ['an', 'a', 'the', 'none'], ans: 0, exp: '"Electric" starts with a vowel sound, so "an" is used.' }
      ];
      arr.push({ id: i, ...bank[(i - 1) % bank.length] });
    } else if (subId === 'korean') {
      const bank = [
        { q: `"자동차" (jadongcha) so‘zining ma’nosi nima? (#${i})`, options: ['Avtomobil', 'Kitob', 'Uy', 'Suv'], ans: 0, exp: '"자동차" — avtomobil.' },
        { q: `Koreys tilida "Xayr / Sog‘ bo‘ling" (ketayotganda) qaysi? (#${i})`, options: ['안녕히 계세요', '감사합니다', '네', '죄송합니다'], ans: 0, exp: '"안녕히 계세요" — xayr (qoluvchiga aytiladi).' },
        { q: `"운전" (unjeon) nimani anglatadi? (#${i})`, options: ['Haydash', 'O‘qish', 'Yozish', 'Uxlash'], ans: 0, exp: '"운전" — avtomobil boshqarish / haydash.' }
      ];
      arr.push({ id: i, ...bank[(i - 1) % bank.length] });
    } else if (subId === 'informatics') {
      const bank = [
        { q: `HTML5’da sahifa uslublarini bog‘lash tegi qaysi? (#${i})`, options: ['<link rel="stylesheet" href="style.css">', '<style-link>', '<css>', '<script src="style.css">'], ans: 0, exp: 'CSS fayli <link rel="stylesheet" href="..."> orqali ulanadi.' },
        { q: `Brauzerda ma’lumotlarni doimiy saqlash obyekti qaysi? (#${i})`, options: ['localStorage', 'alert()', 'console.clear()', 'navigator.vibrate()'], ans: 0, exp: 'localStorage ma’lumotlarni sahifa yangilanganda ham saqlaydi.' },
        { q: `1 Megabayt (MB) necha Kilobaytga (KB) teng? (#${i})`, options: ['1024 KB', '100 KB', '10 KB', '64 KB'], ans: 0, exp: '1 MB = 1024 KB.' }
      ];
      arr.push({ id: i, ...bank[(i - 1) % bank.length] });
    } else if (subId === 'physics') {
      const v = (i % 20) + 10;
      const t = (i % 5) + 2;
      const s = v * t;
      arr.push({
        id: i,
        q: `${i}-test: Avtomobil ${v} m/s tezlik bilan ${t} sekundda qancha masofa bosadi?`,
        options: [`${s} m`, `${s + v} m`, `${v + t} m`, `${Math.max(1, s - 5)} m`],
        ans: 0,
        exp: `Masofa s = v · t = ${v} · ${t} = ${s} m.`
      });
    } else if (subId === 'chemistry') {
      const bank = [
        { q: `Uglerodning kimyoviy belgisi qaysi? (#${i})`, options: ['C', 'Ca', 'Cu', 'Cl'], ans: 0, exp: 'Uglerod — C.' },
        { q: `Vodorodning atom raqami nechaga teng? (#${i})`, options: ['1', '2', '6', '8'], ans: 0, exp: 'Vodorod (H) davriy jadvaldagi 1-element.' },
        { q: `Kislota va ishqor o‘rtasidagi reaksiya qanday ataladi? (#${i})`, options: ['Neytrallanish', 'Sublimatsiya', 'Bug‘lanish', 'Kristallanish'], ans: 0, exp: 'Kislota va asos reaksiyasi neytrallanish reaksiyasidir.' }
      ];
      arr.push({ id: i, ...bank[(i - 1) % bank.length] });
    } else if (subId === 'history') {
      const bank = [
        { q: `Samarqand shahri qaysi davlat tarkibida joylashgan? (#${i})`, options: ['O‘zbekiston', 'Yaponiya', 'Kanada', 'Norvegiya'], ans: 0, exp: 'Samarqand — O‘zbekistonning qadimiy shaharlaridan biri.' },
        { q: `Al-Xorazmiy qaysi fan rivojiga ulkan hissa qo‘shgan? (#${i})`, options: ['Matematika va algebra', 'Dengiz navigatsiyasi', 'Tibbiyot anatomiyasi', 'Aviatsiya'], ans: 0, exp: 'Muhammad al-Xorazmiy algebra fani asoschilaridan biridir.' },
        { q: `Xiva shahri qaysi viloyatda joylashgan? (#${i})`, options: ['Xorazm viloyati', 'Farg‘ona viloyati', 'Navoiy viloyati', 'Surxondaryo viloyati'], ans: 0, exp: 'Xiva Xorazm viloyatida joylashgan.' }
      ];
      arr.push({ id: i, ...bank[(i - 1) % bank.length] });
    } else {
      const bank = [
        { q: `Yer sharidagi eng katta okean qaysi? (#${i})`, options: ['Tinch okeani', 'Hind okeani', 'Atlantika okeani', 'Shimoliy Muz okeani'], ans: 0, exp: 'Tinch okeani maydoni jihatidan eng kattadir.' },
        { q: `O‘zbekiston qaysi materikda joylashgan? (#${i})`, options: ['Osiyo', 'Afrika', 'Janubiy Amerika', 'Avstraliya'], ans: 0, exp: 'O‘zbekiston Markaziy Osiyoda joylashgan.' },
        { q: `Eng katta materik qaysi? (#${i})`, options: ['Yevrosiyo', 'Afrika', 'Shimoliy Amerika', 'Antarktida'], ans: 0, exp: 'Yevrosiyo eng katta materik hisoblanadi.' }
      ];
      arr.push({ id: i, ...bank[(i - 1) % bank.length] });
    }
  }
  return arr;
}

LEARNING_SUBJECTS.forEach(s => {
  LC_QUESTION_BANKS[s.id] = create100SubjectTests(s.id);
});

// =========================================================
// LOCALSTORAGE STATE
// =========================================================
function getTodayStr() {
  return new Date().toISOString().split('T')[0];
}

function getInitialState() {
  return {
    registered: false,
    theme: 'light',
    user: {
      firstName: '',
      lastName: '',
      age: '',
      phone: '',
      avatar: RC_AVATARS[0]
    },
    xp: 0,
    rentals: [],
    lcAnswers: {}, // { math: { 1: { picked: 0, ok: true } } }
    tasksLog: {
      [getTodayStr()]: 0
    }
  };
}

let rcState = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(RC_STORAGE_KEY);
    if (!raw) return getInitialState();
    return { ...getInitialState(), ...JSON.parse(raw) };
  } catch {
    return getInitialState();
  }
}

function saveState() {
  localStorage.setItem(RC_STORAGE_KEY, JSON.stringify(rcState));
}

function logCompletedTask(n = 1) {
  const k = getTodayStr();
  rcState.tasksLog[k] = (rcState.tasksLog[k] || 0) + n;
}

function getLevelMeta(xp) {
  const level = Math.floor(xp / 200) + 1;
  const remXp = xp % 200;
  const pct = Math.min(100, Math.round((remXp / 200) * 100));
  let title = 'Boshlang‘ich';
  let emoji = '🌱';
  if (level >= 8) {
    title = 'VIP Haydovchi va Bilimdon';
    emoji = '👑';
  } else if (level >= 4) {
    title = 'Tajribali Foydalanuvchi';
    emoji = '🚀';
  } else if (level >= 2) {
    title = 'Faol A’zo';
    emoji = '🎓';
  }
  return { level, remXp, pct, title, emoji };
}

function pushToast(msg) {
  const box = document.getElementById('rc-toast-box');
  const div = document.createElement('div');
  div.className = 'rc-toast';
  div.textContent = msg;
  box.appendChild(div);
  setTimeout(() => div.remove(), 2800);
}

// =========================================================
// THEME & ONBOARDING
// =========================================================
let pendingTheme = 'light';

function applyTheme(theme) {
  rcState.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.getElementById('rc-theme-icon');
  const label = document.getElementById('rc-theme-label');
  if (icon && label) {
    if (theme === 'dark') {
      icon.textContent = '☀️';
      label.textContent = 'Kunduzgi rejim';
    } else {
      icon.textContent = '🌙';
      label.textContent = 'Tungi rejim';
    }
  }
  saveState();
}

function initAuth() {
  const overlay = document.getElementById('auth-overlay');
  const app = document.getElementById('rc-app');

  if (rcState.registered) {
    overlay.classList.add('hidden');
    app.classList.remove('hidden');
    applyTheme(rcState.theme);
    renderEverything();
    return;
  }

  overlay.classList.remove('hidden');
  app.classList.add('hidden');

  document.getElementById('auth-register-form').addEventListener('submit', (e) => {
    e.preventDefault();
    rcState.user.firstName = document.getElementById('auth-first-name').value.trim();
    rcState.user.lastName = document.getElementById('auth-last-name').value.trim();
    rcState.user.age = document.getElementById('auth-age').value.trim();
    rcState.user.phone = document.getElementById('auth-phone').value.trim();

    document.getElementById('auth-step-form').classList.add('hidden');
    document.getElementById('auth-step-theme').classList.remove('hidden');
  });

  document.querySelectorAll('.theme-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.theme-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      pendingTheme = opt.getAttribute('data-pick-theme');
      applyTheme(pendingTheme);
    });
  });

  document.getElementById('auth-complete-btn').addEventListener('click', () => {
    rcState.registered = true;
    applyTheme(pendingTheme);
    saveState();
    overlay.classList.add('hidden');
    app.classList.remove('hidden');
    renderEverything();
    pushToast(`Xush kelibsiz, ${rcState.user.firstName}! RENTCAR ishga tushdi.`);
  });
}

// =========================================================
// NAVIGATION & GLOBAL RENDER
// =========================================================
function navigateTo(panelName) {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(`panel-${panelName}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('.menu-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-nav') === panelName);
  });

  document.getElementById('rc-sidebar').classList.remove('open');

  if (panelName === 'dashboard') renderCatalog();
  if (panelName === 'rental') renderRentalSection();
  if (panelName === 'learning') renderLearningSubjects();
  if (panelName === 'stats') renderStatistics();
  if (panelName === 'profile') renderProfileSection();
}

function renderEverything() {
  renderTopAndSidebar();
  renderBrandFilterOptions();
  renderCatalog();
  renderRentalSection();
  renderLearningSubjects();
  renderStatistics();
  renderProfileSection();
}

function renderTopAndSidebar() {
  const lvl = getLevelMeta(rcState.xp);
  const first = rcState.user.firstName || 'Foydalanuvchi';
  document.getElementById('hdr-greeting').textContent = `Salom, ${first}! 👋`;
  document.getElementById('hdr-xp').textContent = `${rcState.xp} XP`;
  document.getElementById('hdr-level').textContent = `${lvl.emoji} Level ${lvl.level}`;
  document.getElementById('hdr-avatar-img').src = rcState.user.avatar;

  document.getElementById('sb-level-badge').textContent = `Level ${lvl.level}`;
  document.getElementById('sb-xp-val').textContent = `${rcState.xp} XP`;
  document.getElementById('sb-xp-fill').style.width = `${lvl.pct}%`;
}

// =========================================================
// ASOSIY DASHBOARD: KATALOG, QIDIRUV, FILTR, SARALASH, TAFSILOT
// =========================================================
function renderBrandFilterOptions() {
  const select = document.getElementById('car-brand-filter');
  const brands = [...new Set(DEMO_CARS.map(c => c.brand))];
  select.innerHTML = `<option value="all">Barcha brendlar</option>`;
  brands.forEach(b => {
    const opt = document.createElement('option');
    opt.value = b;
    opt.textContent = b;
    select.appendChild(opt);
  });
}

function renderCatalog() {
  const q = (document.getElementById('car-search').value || '').trim().toLowerCase();
  const brand = document.getElementById('car-brand-filter').value;
  const sortBy = document.getElementById('car-sort-select').value;

  let list = DEMO_CARS.filter(car => {
    const brandMatch = brand === 'all' || car.brand === brand;
    const textMatch =
      !q ||
      car.model.toLowerCase().includes(q) ||
      car.brand.toLowerCase().includes(q) ||
      car.engine.toLowerCase().includes(q) ||
      car.gearbox.toLowerCase().includes(q);
    return brandMatch && textMatch;
  });

  if (sortBy === 'price-asc') list.sort((a, b) => a.dailyRate - b.dailyRate);
  if (sortBy === 'price-desc') list.sort((a, b) => b.dailyRate - a.dailyRate);
  if (sortBy === 'year-desc') list.sort((a, b) => b.year - a.year);

  document.getElementById('cars-count-badge').textContent = `${list.length} ta avtomobil`;
  const grid = document.getElementById('cars-catalog-grid');
  grid.innerHTML = '';

  if (list.length === 0) {
    grid.innerHTML = `<div class="card"><p class="muted">Qidiruv bo‘yicha avtomobil topilmadi.</p></div>`;
    return;
  }

  list.forEach(car => {
    const card = document.createElement('div');
    card.className = 'car-card';
    card.innerHTML = `
      <div class="car-img-wrap">
        <img src="${car.image}" alt="${car.brand} ${car.model}" />
      </div>
      <div class="car-body">
        <div>
          <div class="car-head-row">
            <span class="tag-pill">${car.brand} • ${car.year}</span>
            <span class="car-daily-price">$${car.dailyRate} / kun</span>
          </div>
          <h4 style="margin-top: 10px; font-size: 1.12rem;">${car.model}</h4>
          <p class="muted" style="margin-top: 4px;">${car.engine}</p>
          <div class="car-specs-line" style="margin-top: 10px;">
            <span>⚙️ ${car.gearbox}</span>
            <span>⛽ ${car.fuel}</span>
            <span>💺 ${car.seats}</span>
          </div>
        </div>
        <div class="car-card-actions">
          <button class="btn btn-outline" style="flex: 1;" data-detail-car="${car.id}">Tafsilotlar</button>
          <button class="btn btn-primary" style="flex: 1;" data-rent-car="${car.id}">Ijara olish</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

let modalCurrentCarId = null;

function openCarDetailsModal(carId) {
  const car = DEMO_CARS.find(c => c.id === carId);
  if (!car) return;
  modalCurrentCarId = car.id;

  document.getElementById('cd-brand-tag').textContent = car.brand;
  document.getElementById('cd-title').textContent = car.model;
  document.getElementById('cd-subtitle').textContent = `${car.year}-yil • Kunlik $${car.dailyRate}`;
  document.getElementById('cd-image').src = car.image;
  document.getElementById('cd-year').textContent = `${car.year}-yil`;
  document.getElementById('cd-price').textContent = `$${car.dailyRate} / kun`;
  document.getElementById('cd-engine').textContent = car.engine;
  document.getElementById('cd-gearbox').textContent = car.gearbox;
  document.getElementById('cd-fuel').textContent = car.fuel;
  document.getElementById('cd-seats').textContent = car.seats;
  document.getElementById('cd-desc').textContent = car.desc;

  document.getElementById('car-detail-modal').classList.remove('hidden');
}

// =========================================================
// IJARA TIZIMI (KUNLIK NARX, KUNLAR, JAMI NARX, TARIX)
// =========================================================
function renderRentalSection(preselectCarId = null) {
  const sel = document.getElementById('rental-car-select');
  const prevVal = preselectCarId || sel.value || DEMO_CARS[0].id;

  sel.innerHTML = '';
  DEMO_CARS.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = `${c.brand} ${c.model} (${c.year}) — $${c.dailyRate}/kun`;
    if (c.id === prevVal) opt.selected = true;
    sel.appendChild(opt);
  });

  const startInp = document.getElementById('rental-start-date');
  const endInp = document.getElementById('rental-end-date');
  const today = getTodayStr();
  startInp.min = today;
  if (!startInp.value) startInp.value = today;

  const tomorrowDate = new Date();
  tomorrowDate.setDate(tomorrowDate.getDate() + 2);
  const tomorrowStr = tomorrowDate.toISOString().split('T')[0];
  endInp.min = startInp.value;
  if (!endInp.value) endInp.value = tomorrowStr;

  recalculateRentalTotal();
  renderRentalHistory();
}

function recalculateRentalTotal() {
  const carId = document.getElementById('rental-car-select').value;
  const car = DEMO_CARS.find(c => c.id === carId) || DEMO_CARS[0];
  const startVal = document.getElementById('rental-start-date').value;
  const endVal = document.getElementById('rental-end-date').value;

  document.getElementById('rental-end-date').min = startVal || getTodayStr();

  let days = 1;
  if (startVal && endVal) {
    const sDate = new Date(startVal);
    const eDate = new Date(endVal);
    const diffMs = eDate - sDate;
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    days = diffDays > 0 ? diffDays : 1;
  }

  const total = days * car.dailyRate;

  document.getElementById('calc-daily-rate').textContent = `$${car.dailyRate} / kun`;
  document.getElementById('calc-days-count').textContent = `${days} kun`;
  document.getElementById('calc-total-price').textContent = `$${total}`;

  document.getElementById('rental-car-preview').innerHTML = `
    <img src="${car.image}" alt="${car.model}" />
    <span class="tag-pill">${car.brand} • ${car.year}</span>
    <h3 style="margin-top: 8px;">${car.model}</h3>
    <p class="muted" style="margin: 6px 0 12px;">${car.desc}</p>
    <div class="car-specs-line">
      <span>⚙️ ${car.gearbox}</span>
      <span>⛽ ${car.fuel}</span>
      <span>💵 $${car.dailyRate}/kun</span>
    </div>
  `;

  return { car, startVal, endVal, days, total };
}

function renderRentalHistory() {
  const tbody = document.getElementById('rental-history-tbody');
  document.getElementById('rental-history-count').textContent = `${rcState.rentals.length} ta buyurtma`;
  tbody.innerHTML = '';

  if (rcState.rentals.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8" style="text-align: center; padding: 22px;" class="muted">
          Hozircha ijara buyurtmalari mavjud emas. Yuqoridagi forma orqali demo buyurtma yarating.
        </td>
      </tr>
    `;
    return;
  }

  rcState.rentals.forEach(r => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>#${r.code}</strong></td>
      <td><strong>${r.carName}</strong></td>
      <td>${r.startDate}</td>
      <td>${r.endDate}</td>
      <td>${r.days} kun</td>
      <td>$${r.dailyRate}</td>
      <td><strong>$${r.totalPrice}</strong> (Demo)</td>
      <td><span class="active-rental-badge">${r.status}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

// =========================================================
// TA'LIM MARKAZI (8 FAN x 100 TEST)
// =========================================================
let activeLcSub = 'math';
let activeLcIdx = 0;
let activeLcPick = null;
let activeLcFilter = 'all';

function renderLearningSubjects() {
  const grid = document.getElementById('lc-subjects-grid');
  grid.innerHTML = '';

  LEARNING_SUBJECTS.forEach(sub => {
    const map = rcState.lcAnswers[sub.id] || {};
    const done = Object.keys(map).length;
    const okCnt = Object.values(map).filter(x => x.ok).length;

    const tile = document.createElement('div');
    tile.className = 'subject-tile';
    tile.innerHTML = `
      <div>
        <div class="car-head-row">
          <span class="emoji-lg">${sub.icon}</span>
          <span class="tag-pill">100 ta test</span>
        </div>
        <h4 style="margin-top: 10px;">${sub.name}</h4>
        <p class="muted">${sub.desc}</p>
      </div>
      <div>
        <div class="xp-card-top">
          <span class="muted">Bajarildi: <strong>${done}/100</strong></span>
          <span class="muted">To‘g‘ri: <strong>${okCnt}</strong></span>
        </div>
        <div class="xp-meter">
          <div class="xp-meter-fill" style="width: ${done}%"></div>
        </div>
      </div>
    `;
    tile.addEventListener('click', () => openLearningQuiz(sub.id));
    grid.appendChild(tile);
  });
}

function openLearningQuiz(subId) {
  activeLcSub = subId;
  activeLcIdx = 0;
  activeLcPick = null;
  activeLcFilter = 'all';

  document.querySelectorAll('[data-lc-filter]').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lc-filter') === 'all');
  });

  document.getElementById('lc-subjects-section').classList.add('hidden');
  document.getElementById('lc-quiz-section').classList.remove('hidden');
  renderLearningQuiz();
}

function renderLearningQuiz() {
  const sub = LEARNING_SUBJECTS.find(s => s.id === activeLcSub);
  const questions = LC_QUESTION_BANKS[activeLcSub];
  const map = rcState.lcAnswers[activeLcSub] || {};
  const doneCount = Object.keys(map).length;

  document.getElementById('lc-sub-icon').textContent = sub.icon;
  document.getElementById('lc-sub-name').textContent = sub.name;
  document.getElementById('lc-sub-progress').textContent = `${doneCount} / 100 test bajarildi`;

  const numGrid = document.getElementById('lc-number-grid');
  numGrid.innerHTML = '';

  questions.forEach((q, idx) => {
    const item = map[q.id];
    if (activeLcFilter === 'solved' && !item) return;
    if (activeLcFilter === 'unsolved' && item) return;

    const btn = document.createElement('button');
    btn.className = 'q-num-btn';
    btn.textContent = q.id;
    if (idx === activeLcIdx) btn.classList.add('current-q');
    if (item) btn.classList.add(item.ok ? 'solved-ok' : 'solved-bad');

    btn.addEventListener('click', () => {
      activeLcIdx = idx;
      activeLcPick = null;
      renderLearningQuiz();
    });
    numGrid.appendChild(btn);
  });

  const q = questions[activeLcIdx];
  const prevAns = map[q.id];
  const letters = ['A', 'B', 'C', 'D'];

  document.getElementById('lc-q-badge').textContent = `Test #${q.id} / 100`;
  document.getElementById('lc-q-prompt').textContent = q.q;
  document.getElementById('lc-q-status').textContent = prevAns
    ? (prevAns.ok ? 'To‘g‘ri (+25 XP)' : 'Xato javob')
    : 'Javob kutilmoqda';

  const choicesEl = document.getElementById('lc-q-choices');
  choicesEl.innerHTML = '';

  q.options.forEach((optText, i) => {
    const row = document.createElement('div');
    row.className = 'choice-row';
    if (prevAns) {
      if (i === q.ans) row.classList.add('correct-opt');
      else if (i === prevAns.picked && !prevAns.ok) row.classList.add('wrong-opt');
    } else if (activeLcPick === i) {
      row.classList.add('picked');
    }

    row.innerHTML = `<span class="choice-letter">${letters[i]}</span><span>${optText}</span>`;
    row.addEventListener('click', () => {
      if (prevAns) return;
      activeLcPick = i;
      renderLearningQuiz();
    });
    choicesEl.appendChild(row);
  });

  const noteEl = document.getElementById('lc-q-note');
  if (prevAns) {
    noteEl.classList.remove('hidden', 'ok', 'err');
    if (prevAns.ok) {
      noteEl.classList.add('ok');
      noteEl.textContent = `✅ To‘g‘ri javob (+25 XP)! Izoh: ${q.exp}`;
    } else {
      noteEl.classList.add('err');
      noteEl.textContent = `❌ Noto‘g‘ri. To‘g‘ri javob: ${letters[q.ans]}. Izoh: ${q.exp}`;
    }
  } else {
    noteEl.classList.add('hidden');
  }

  const verifyBtn = document.getElementById('lc-verify-btn');
  verifyBtn.disabled = Boolean(prevAns);
  verifyBtn.style.opacity = prevAns ? '0.55' : '1';
}

function verifyLearningChoice() {
  const q = LC_QUESTION_BANKS[activeLcSub][activeLcIdx];
  if (!rcState.lcAnswers[activeLcSub]) rcState.lcAnswers[activeLcSub] = {};
  if (rcState.lcAnswers[activeLcSub][q.id]) return;

  if (activeLcPick === null) {
    pushToast('4 ta variantdan birini tanlang!');
    return;
  }

  const ok = activeLcPick === q.ans;
  rcState.lcAnswers[activeLcSub][q.id] = { picked: activeLcPick, ok };
  logCompletedTask(1);

  if (ok) {
    rcState.xp += 25;
    pushToast('🎉 To‘g‘ri javob! +25 XP qo‘shildi');
  } else {
    pushToast('Javob tekshirildi');
  }

  saveState();
  renderTopAndSidebar();
  renderLearningSubjects();
  renderLearningQuiz();
}

// =========================================================
// STATISTIKA VA PROFIL
// =========================================================
function computeTestAccuracy() {
  let total = 0;
  let right = 0;
  Object.values(rcState.lcAnswers).forEach(subMap => {
    Object.values(subMap).forEach(entry => {
      total++;
      if (entry.ok) right++;
    });
  });
  return { total, right, pct: total > 0 ? Math.round((right / total) * 100) : 0 };
}

function renderStatistics() {
  const daily = rcState.tasksLog[getTodayStr()] || 0;
  const { total, pct } = computeTestAccuracy();
  const weekly = Math.max(1, Math.floor(total / 5)) + rcState.rentals.length;

  document.getElementById('st-daily-count').textContent = daily;
  document.getElementById('st-weekly-count').textContent = weekly;
  document.getElementById('st-test-score').textContent = `${pct}%`;
  document.getElementById('st-xp-total').textContent = `${rcState.xp} XP`;

  const chart = document.getElementById('rc-weekly-chart');
  chart.innerHTML = '';
  const days = ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'];
  const series = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split('T')[0];
    const val = rcState.tasksLog[key] || (i === 0 ? 0 : ((i * 2) % 6) + 1);
    series.push({ day: days[d.getDay()], val });
  }

  const maxVal = Math.max(...series.map(s => s.val), 8);
  series.forEach(item => {
    const h = Math.max(10, Math.round((item.val / maxVal) * 150));
    const col = document.createElement('div');
    col.className = 'bar-item';
    col.innerHTML = `
      <span class="muted" style="font-size:0.78rem;font-weight:700;">${item.val}</span>
      <div class="bar-col-fill" style="height:${h}px"></div>
      <span class="muted" style="font-size:0.78rem;">${item.day}</span>
    `;
    chart.appendChild(col);
  });

  const lvl = getLevelMeta(rcState.xp);
  document.getElementById('st-lvl-emoji').textContent = lvl.emoji;
  document.getElementById('st-lvl-title').textContent = `Level ${lvl.level} — ${lvl.title}`;
  document.getElementById('st-lvl-rem').textContent = `Keyingi levelga ${200 - lvl.remXp} XP qoldi`;
  document.getElementById('st-lvl-fill').style.width = `${lvl.pct}%`;

  const barsBox = document.getElementById('st-edu-bars');
  barsBox.innerHTML = '';
  LEARNING_SUBJECTS.forEach(s => {
    const cnt = Object.keys(rcState.lcAnswers[s.id] || {}).length;
    const row = document.createElement('div');
    row.innerHTML = `
      <div class="xp-card-top" style="margin-bottom:4px;">
        <span>${s.icon} ${s.name}</span>
        <strong>${cnt}/100</strong>
      </div>
      <div class="xp-meter"><div class="xp-meter-fill" style="width:${cnt}%"></div></div>
    `;
    barsBox.appendChild(row);
  });
}

function renderProfileSection() {
  const full = `${rcState.user.firstName} ${rcState.user.lastName}`.trim() || 'Foydalanuvchi';
  document.getElementById('prof-avatar-preview').src = rcState.user.avatar;
  document.getElementById('prof-fullname-display').textContent = full;
  document.getElementById('prof-contact-display').textContent = `${rcState.user.phone} • ${rcState.user.age} yosh`;

  const lvl = getLevelMeta(rcState.xp);
  document.getElementById('prof-level-heading').textContent = `Level ${lvl.level} — ${lvl.title}`;
  document.getElementById('prof-xp-fraction').textContent = `${lvl.remXp} / 200 XP`;
  document.getElementById('prof-xp-bar').style.width = `${lvl.pct}%`;

  document.getElementById('prof-fname').value = rcState.user.firstName;
  document.getElementById('prof-lname').value = rcState.user.lastName;
  document.getElementById('prof-age-input').value = rcState.user.age;
  document.getElementById('prof-phone-input').value = rcState.user.phone;

  const grid = document.getElementById('prof-avatars-grid');
  grid.innerHTML = '';
  RC_AVATARS.forEach(url => {
    const div = document.createElement('div');
    div.className = `av-choice ${rcState.user.avatar === url ? 'selected' : ''}`;
    div.innerHTML = `<img src="${url}" alt="Avatar" />`;
    div.addEventListener('click', () => {
      rcState.user.avatar = url;
      saveState();
      renderTopAndSidebar();
      renderProfileSection();
      pushToast('Avatar tanlandi!');
    });
    grid.appendChild(div);
  });
}

// =========================================================
// EVENT LISTENERS
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  initAuth();

  document.querySelectorAll('.menu-btn').forEach(btn => {
    btn.addEventListener('click', () => navigateTo(btn.getAttribute('data-nav')));
  });

  document.querySelectorAll('[data-goto]').forEach(el => {
    el.addEventListener('click', () => navigateTo(el.getAttribute('data-goto')));
  });

  document.getElementById('sidebar-open-btn').addEventListener('click', () => {
    document.getElementById('rc-sidebar').classList.add('open');
  });
  document.getElementById('sidebar-close-btn').addEventListener('click', () => {
    document.getElementById('rc-sidebar').classList.remove('open');
  });

  document.getElementById('rc-theme-toggle').addEventListener('click', () => {
    applyTheme(rcState.theme === 'light' ? 'dark' : 'light');
    pushToast('Rejim o‘zgartirildi');
  });

  // Catalog search, filter & sort
  document.getElementById('car-search').addEventListener('input', renderCatalog);
  document.getElementById('car-brand-filter').addEventListener('change', renderCatalog);
  document.getElementById('car-sort-select').addEventListener('change', renderCatalog);

  // Delegated car actions
  document.body.addEventListener('click', (e) => {
    const detBtn = e.target.closest('[data-detail-car]');
    if (detBtn) {
      openCarDetailsModal(detBtn.getAttribute('data-detail-car'));
    }

    const rentBtn = e.target.closest('[data-rent-car]');
    if (rentBtn) {
      const carId = rentBtn.getAttribute('data-rent-car');
      navigateTo('rental');
      renderRentalSection(carId);
    }
  });

  // Car detail modal buttons
  document.getElementById('cd-close-btn').addEventListener('click', () => {
    document.getElementById('car-detail-modal').classList.add('hidden');
  });
  document.getElementById('cd-cancel-btn').addEventListener('click', () => {
    document.getElementById('car-detail-modal').classList.add('hidden');
  });
  document.getElementById('cd-rent-now-btn').addEventListener('click', () => {
    const id = modalCurrentCarId;
    document.getElementById('car-detail-modal').classList.add('hidden');
    navigateTo('rental');
    renderRentalSection(id);
  });

  // Rental calculation & submit
  document.getElementById('rental-car-select').addEventListener('change', recalculateRentalTotal);
  document.getElementById('rental-start-date').addEventListener('change', recalculateRentalTotal);
  document.getElementById('rental-end-date').addEventListener('change', recalculateRentalTotal);

  document.getElementById('rental-order-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const { car, startVal, endVal, days, total } = recalculateRentalTotal();

    const booking = {
      code: `RC-${Math.floor(1000 + Math.random() * 9000)}`,
      carName: `${car.brand} ${car.model}`,
      startDate: startVal,
      endDate: endVal,
      days,
      dailyRate: car.dailyRate,
      totalPrice: total,
      status: 'Tasdiqlangan (Demo)'
    };

    rcState.rentals.unshift(booking);
    rcState.xp += 45;
    logCompletedTask(1);
    saveState();

    renderTopAndSidebar();
    renderRentalHistory();
    pushToast(`🚗 "${booking.carName}" ijaraga rasmiylashtirildi! +45 XP`);
  });

  // Learning Center quiz controls
  document.getElementById('lc-back-btn').addEventListener('click', () => {
    document.getElementById('lc-quiz-section').classList.add('hidden');
    document.getElementById('lc-subjects-section').classList.remove('hidden');
    renderLearningSubjects();
  });

  document.getElementById('lc-verify-btn').addEventListener('click', verifyLearningChoice);
  document.getElementById('lc-prev-btn').addEventListener('click', () => {
    if (activeLcIdx > 0) {
      activeLcIdx--;
      activeLcPick = null;
      renderLearningQuiz();
    }
  });
  document.getElementById('lc-next-btn').addEventListener('click', () => {
    if (activeLcIdx < 99) {
      activeLcIdx++;
      activeLcPick = null;
      renderLearningQuiz();
    }
  });

  document.querySelectorAll('[data-lc-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-lc-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeLcFilter = btn.getAttribute('data-lc-filter');
      renderLearningQuiz();
    });
  });

  // Profile edit & gallery upload
  document.getElementById('prof-edit-form').addEventListener('submit', (e) => {
    e.preventDefault();
    rcState.user.firstName = document.getElementById('prof-fname').value.trim();
    rcState.user.lastName = document.getElementById('prof-lname').value.trim();
    rcState.user.age = document.getElementById('prof-age-input').value.trim();
    rcState.user.phone = document.getElementById('prof-phone-input').value.trim();

    saveState();
    renderEverything();
    pushToast('✅ Profil ma’lumotlari saqlandi');
  });

  document.getElementById('prof-gallery-input').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      rcState.user.avatar = reader.result;
      saveState();
      renderTopAndSidebar();
      renderProfileSection();
      pushToast('📷 Galereyadan rasm yuklandi');
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('prof-reset-btn').addEventListener('click', () => {
    localStorage.removeItem(RC_STORAGE_KEY);
    location.reload();
  });
});
