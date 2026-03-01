const tokens = {
  colors: {
    primary: '#1E5BFF',
    secondary: '#0B1220',
    success: '#0F9D58',
    warn: '#F59E0B',
    error: '#DC2626',
    neutral: ['#FFFFFF', '#F8FAFC', '#F1F5F9', '#E2E8F0', '#94A3B8', '#475569', '#1E293B', '#0F172A']
  },
  spacing: [8, 12, 16, 24, 32, 48]
};

const products = [
  { slug: 'equgps-track-slim', name: 'eQuGPS Track Slim', category: 'trackers', subline: 'eQuGPS Track', price: 3290, tags: ['4G', 'Компактний'], shortSpecs: ['GPS+GLONASS', 'Вхід ACC', 'IP54'], stock: true, images: ['Slim Front', 'Slim Back'] },
  { slug: 'equgps-track-ac', name: 'eQuGPS Track AC', category: 'trackers', subline: 'eQuGPS Track', price: 3690, tags: ['4G', 'CAN-ready'], shortSpecs: ['Підключення OBD', 'Вбудований акселерометр', 'OTA'], stock: true, images: ['AC Front', 'AC Wiring'] },
  { slug: 'equgps-track-abc', name: 'eQuGPS Track ABC', category: 'trackers', subline: 'eQuGPS Track', price: 4190, tags: ['4G', 'Автономний'], shortSpecs: ['Резервна батарея', '2xDI/1xDO', 'SOS'], stock: true, images: ['ABC Front', 'ABC Ports'] },
  { slug: 'equgps-track-acr', name: 'eQuGPS Track ACR', category: 'trackers', subline: 'eQuGPS Track', price: 4590, tags: ['4G', 'RFID'], shortSpecs: ['RFID контроль', 'Іммобілайзер', 'IP65'], stock: false, images: ['ACR Front', 'ACR Box'] },
  { slug: 'equgps-track-abcr', name: 'eQuGPS Track ABCR', category: 'trackers', subline: 'eQuGPS Track', price: 4990, tags: ['4G', 'WiFi', 'Паливо'], shortSpecs: ['2xRS485', 'Паливні датчики', 'Геозони'], stock: true, images: ['ABCR Front', 'ABCR Diagram'] },
  { slug: 'equgps-4g-abc', name: 'eQuGPS 4G ABC', category: 'trackers', subline: '4G/WiFi', price: 4390, tags: ['4G'], shortSpecs: ['LTE Cat1', 'IP67', 'Температурний режим -30..+70'], stock: true, images: ['4G ABC Front', '4G ABC Kit'] },
  { slug: 'equgps-4g-mini', name: 'eQuGPS 4G Mini', category: 'trackers', subline: '4G/WiFi', price: 2890, tags: ['4G', 'Mini'], shortSpecs: ['Низьке споживання', 'Швидкий монтаж', '1xDI'], stock: true, images: ['4G Mini Front', '4G Mini Side'] },
  { slug: 'equgps-4g-wifi', name: 'eQuGPS 4G + WiFi', category: 'trackers', subline: '4G/WiFi', price: 5190, tags: ['4G', 'WiFi'], shortSpecs: ['Hotspot режим', 'OTA', 'Двохканальний GPS'], stock: true, images: ['4G WiFi Front', '4G WiFi UI'] },
  { slug: 'teltonika-fmc920', name: 'Teltonika FMC920', category: 'trackers', subline: 'Teltonika', price: 3590, tags: ['4G', 'Teltonika'], shortSpecs: ['Bluetooth', 'IP54', 'Eco driving'], stock: true, images: ['FMC920 Front', 'FMC920 Accessory'] },
  { slug: 'teltonika-ftc921', name: 'Teltonika FTC921', category: 'trackers', subline: 'Teltonika', price: 3890, tags: ['4G', 'CAN'], shortSpecs: ['CAN Reader', 'Crash detection', 'BLE'], stock: true, images: ['FTC921 Front', 'FTC921 Ports'] },
  { slug: 'teltonika-fmb920', name: 'Teltonika FMB920', category: 'trackers', subline: 'Teltonika', price: 3190, tags: ['2G', 'Teltonika'], shortSpecs: ['GNSS', 'Сценарії SOS', 'Компактний'], stock: false, images: ['FMB920 Front', 'FMB920 Wiring'] },
  { slug: 'equgps-qbox-4500-4g', name: 'eQuGPS Q-Box 4500mAh 4G', category: 'beacons', subline: 'Q-Box', price: 5490, tags: ['Автономний', '4G'], shortSpecs: ['До 120 днів автономності', 'IP67', 'Магнітне кріплення'], stock: true, images: ['Q-Box Front', 'Q-Box Mounted'] },
  { slug: 'equgps-qbox-lite', name: 'eQuGPS Q-Box Lite', category: 'beacons', subline: 'Q-Box', price: 4390, tags: ['Автономний'], shortSpecs: ['До 60 днів', 'Антивандальний корпус', 'LoRa-ready'], stock: true, images: ['Q-Box Lite', 'Q-Box Lite Side'] },
  { slug: 'equgps-qbox-pro', name: 'eQuGPS Q-Box Pro', category: 'beacons', subline: 'Q-Box', price: 6290, tags: ['4G', 'Паливо'], shortSpecs: ['Підключення датчика пального', 'BLE', 'До 180 днів'], stock: true, images: ['Q-Box Pro', 'Q-Box Pro Box'] },
  { slug: 'battery-pack-2200', name: 'Battery Pack 2200mAh', category: 'accessories', subline: 'Батареї', price: 690, tags: ['Аксесуар'], shortSpecs: ['Li-Ion', 'Захист від перезаряду', 'Легка заміна'], stock: true, images: ['Battery Pack', 'Battery Packaging'] },
  { slug: 'battery-pack-4500', name: 'Battery Pack 4500mAh', category: 'accessories', subline: 'Батареї', price: 990, tags: ['Аксесуар'], shortSpecs: ['Li-Ion', 'Висока щільність', 'Сумісно з Q-Box'], stock: true, images: ['Battery 4500', 'Battery 4500 Label'] },
  { slug: 'relay-kit-r2', name: 'Relay Kit R2', category: 'accessories', subline: 'Реле/клемники', price: 790, tags: ['Реле'], shortSpecs: ['12/24V', 'Клемник у комплекті', 'Захист IP65'], stock: true, images: ['Relay R2', 'Relay R2 Wiring'] },
  { slug: 'terminal-block-tb8', name: 'Terminal Block TB8', category: 'accessories', subline: 'Реле/клемники', price: 390, tags: ['Клемник'], shortSpecs: ['8 контактів', 'DIN-кріплення', 'Швидке підключення'], stock: true, images: ['TB8 Front', 'TB8 Installed'] }
];

const reviews = [
  { company: 'LogiTrans', rating: 5, text: 'Скоротили витрати пального на 18% за 3 місяці.' },
  { company: 'AgroDrive', rating: 5, text: 'Контроль спецтехніки та геозони працюють стабільно.' },
  { company: 'CityBus Group', rating: 4, text: 'Зручні звіти для диспетчерів і фінвідділу.' },
  { company: 'MetalLine', rating: 5, text: 'Швидкий монтаж у 4 містах, SLA дотримано.' },
  { company: 'PortService', rating: 4, text: 'Відмінна підтримка 24/7, оперативні реакції.' },
  { company: 'RailCargo UA', rating: 5, text: 'Надійне відстеження вагонів та контейнерів.' },
  { company: 'EnergoFleet', rating: 5, text: 'Моніторимо генератори та електротранспорт в одному кабінеті.' },
  { company: 'BuildTruck', rating: 4, text: 'Документація і гарантійні умови прозорі та зрозумілі.' }
];

const faqs = [
  'Скільки триває монтаж одного трекера?',
  'Чи можна підключити власні трекери?',
  'Які звіти доступні в платформі?',
  'Чи є API для інтеграції?',
  'Як працює гарантія на обладнання?',
  'Чи підтримуєте контроль пального?',
  'Які міста покриває монтажна команда?',
  'Чи доступна техпідтримка у вихідні?',
  'Чи є навчання для диспетчерів?',
  'Як швидко стартувати з 50+ авто?'
];

const pricingPlans = [
  { name: 'Start', users: 'до 20 обʼєктів', platform: 180, device: 120, sla: '8x5', features: ['Базова карта', 'Сповіщення', 'Щомісячні звіти'] },
  { name: 'Business', users: 'до 100 обʼєктів', platform: 260, device: 150, sla: '12x7', features: ['Геозони', 'Паливо', 'API доступ'] },
  { name: 'Fleet', users: '100+ обʼєктів', platform: 340, device: 190, sla: '24/7', features: ['Розширена аналітика', 'Персональний CSM', 'SLA 99.9%'] }
];

const pricingComponents = [
  { key: 'platform', title: 'Обслуговування на платформі', description: 'Ліцензія, хостинг, апдейти, звіти' },
  { key: 'device', title: 'Забезпечення роботи пристрою', description: 'SIM, телематика, технічний моніторинг' }
];

const state = {
  cart: JSON.parse(localStorage.getItem('equgps-cart') || '[]'),
  search: '',
  filters: { connectivity: '', brand: '', power: '', stock: false, maxPrice: 7000 },
  sort: 'popular',
  language: 'UA',
  pricingMode: 'monthly'
};

const routes = [
  '/', '/about', '/reviews', '/contacts', '/requisites', '/catalog', '/catalog/trackers', '/catalog/beacons', '/catalog/accessories',
  '/cart', '/checkout', '/solutions/gps-monitoring', '/services/installation', '/services/support',
  '/buyers/order', '/buyers/payment', '/buyers/delivery', '/buyers/warranty', '/buyers/returns', '/pricing'
];

const app = document.querySelector('#app');

const icon = {
  chevron: '▾',
  star: '★',
  map: '🗺️',
  support: '🛟',
  secure: '🛡️'
};

function saveCart() {
  localStorage.setItem('equgps-cart', JSON.stringify(state.cart));
}

function navigate(path) {
  history.pushState({}, '', path);
  render();
}

window.addEventListener('popstate', render);

document.addEventListener('click', (e) => {
  const link = e.target.closest('[data-link]');
  if (link) {
    e.preventDefault();
    navigate(link.getAttribute('href'));
  }
});

function header() {
  return `
  <header class="header" aria-label="Головна навігація">
    <div class="container nav-wrap">
      <a href="/" data-link class="logo" aria-label="На головну eQuGPS">eQuGPS</a>
      <nav>
        <ul class="nav-list">
          <li><a href="/" data-link>Головна</a></li>
          <li class="dropdown"><button aria-label="Каталог меню">Каталог ${icon.chevron}</button>
            <div class="dropdown-menu">
              <a href="/catalog" data-link>Усі товари</a>
              <a href="/catalog/trackers" data-link>GPS-Трекери</a>
              <a href="/catalog/beacons" data-link>GPS-Маяки</a>
              <a href="/catalog/accessories" data-link>Аксесуари</a>
            </div>
          </li>
          <li class="dropdown"><button aria-label="Рішення меню">Рішення ${icon.chevron}</button>
            <div class="dropdown-menu">
              <a href="/solutions/gps-monitoring" data-link>GPS-моніторинг</a>
              ${['autotransport', 'cargo', 'special', 'rail-water', 'electro-other'].map(type => `<a href="/solutions/gps-monitoring/${type}" data-link>${solutionLabel(type)}</a>`).join('')}
            </div>
          </li>
          <li><a href="/pricing" data-link>Тарифи</a></li>
          <li><a href="/contacts" data-link>Контакти</a></li>
        </ul>
      </nav>
      <div class="nav-actions">
        <button class="lang-toggle" aria-label="Перемикач мови">${state.language}</button>
        <a class="btn btn-ghost" href="/cart" data-link aria-label="Кошик">Кошик (${state.cart.reduce((s, i) => s + i.qty, 0)})</a>
      </div>
    </div>
  </header>`;
}

function footer() { return `
<footer class="footer">
  <div class="container footer-grid">
    <div><h3>eQuGPS</h3><p>GPS моніторинг + обладнання під ключ.</p></div>
    <div><h4>Навігація</h4><a href="/catalog" data-link>Каталог</a><a href="/pricing" data-link>Тарифи</a><a href="/reviews" data-link>Відгуки</a></div>
    <div><h4>Контакти</h4><p>+380 (44) 000-00-00</p><p>sales@equgps.ua</p><p>24/7 підтримка</p></div>
    <div><h4>Документи</h4><a href="/requisites" data-link>Реквізити</a><a href="#">Політика конфіденційності</a><a href="#">Публічна оферта</a></div>
  </div>
</footer>`; }

function sectionTitle(title, subtitle='') {
  return `<div class="section-title"><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ''}</div>`;
}

function productCard(product) {
  return `<article class="card" aria-label="Товар ${product.name}">
    <div class="img-placeholder">${product.images[0]}</div>
    <div class="badges">${product.tags.map(t => `<span class="badge">${t}</span>`).join('')}</div>
    <h3><a href="/product/${product.slug}" data-link>${product.name}</a></h3>
    <ul>${product.shortSpecs.map(s => `<li>${s}</li>`).join('')}</ul>
    <div class="card-bottom"><strong>${product.price.toLocaleString('uk-UA')} ₴</strong>
    <button class="btn btn-primary" data-add="${product.slug}" aria-label="Додати ${product.name} в кошик">В кошик</button></div>
  </article>`;
}

function homePage() {
  return `<main id="main">
    <section class="hero container">
      <div>
        <h1>GPS моніторинг + обладнання під ключ</h1>
        <p>Контроль транспорту, спецтехніки та активів з гарантією, SLA і підтримкою 24/7.</p>
        <div class="cta-row">
          <a href="/catalog" data-link class="btn btn-primary">Каталог</a>
          <a href="/solutions/gps-monitoring" data-link class="btn btn-secondary">Підібрати рішення</a>
        </div>
      </div>
      <div class="hero-panel">${icon.map} Платформа: карта, події, геозони, аналітика</div>
    </section>
    <section class="container">${sectionTitle('Чому eQuGPS')}
      <div class="grid-3">${['Підтримка 24/7', 'SLA 99.9%', 'Гарантія обладнання', 'Монтаж по Україні', 'Аналітика та звіти', 'Контроль витрат'].map(i => `<div class="tile">${i}</div>`).join('')}</div>
    </section>
    <section class="container">${sectionTitle('Рішення за типом транспорту')}
      <div class="grid-3">${['autotransport', 'cargo', 'special', 'rail-water', 'electro-other'].map(t => `<a href="/solutions/gps-monitoring/${t}" data-link class="tile tile-link">${solutionLabel(t)}</a>`).join('')}</div>
    </section>
    <section class="container">${sectionTitle('Популярні товари')}
      <div class="cards-grid">${products.slice(0,6).map(productCard).join('')}</div>
    </section>
    <section class="container">${sectionTitle('Тарифи')}
      <div class="grid-3">${pricingPlans.map(p => `<div class="tile"><h3>${p.name}</h3><p>${p.users}</p><p><strong>${p.platform + p.device} ₴/міс</strong></p><a href="/pricing" data-link class="text-link">Детальніше</a></div>`).join('')}</div>
    </section>
    <section class="container">${sectionTitle('Відгуки')}
      <div class="grid-3">${reviews.slice(0,5).map(r => `<blockquote class="tile"><div>${icon.star.repeat(r.rating)}</div><p>${r.text}</p><cite>${r.company}</cite></blockquote>`).join('')}</div>
    </section>
    <section class="container">${sectionTitle('FAQ')}
      <div class="accordion">${faqs.slice(0,6).map((q,i)=>`<details ${i===0?'open':''}><summary>${q}</summary><p>Надаємо консультацію та підбираємо конфігурацію під ваш автопарк.</p></details>`).join('')}</div>
    </section>
  </main>`;
}

function getPath() { return location.pathname.replace(/\/$/, '') || '/'; }

function solutionLabel(type){
  return ({
    'autotransport':'Автотранспорт','cargo':'Вантажний транспорт','special':'Спецтехніка та с/г','rail-water':'Залізничний та водний','electro-other':'Електротранспорт/генератори/інше'
  })[type] || 'Рішення';
}

function filterProducts(category) {
  return products
    .filter(p => !category || p.category === category)
    .filter(p => p.name.toLowerCase().includes(state.search.toLowerCase()))
    .filter(p => !state.filters.connectivity || p.tags.join(' ').toLowerCase().includes(state.filters.connectivity.toLowerCase()))
    .filter(p => !state.filters.brand || p.name.toLowerCase().includes(state.filters.brand.toLowerCase()))
    .filter(p => !state.filters.power || p.shortSpecs.join(' ').toLowerCase().includes(state.filters.power.toLowerCase()))
    .filter(p => !state.filters.stock || p.stock)
    .filter(p => p.price <= state.filters.maxPrice)
    .sort((a,b)=> state.sort==='price' ? a.price-b.price : state.sort==='new' ? b.slug.localeCompare(a.slug) : 0);
}

function breadcrumbs(items){
  return `<nav class="breadcrumbs" aria-label="breadcrumb">${items.map((i,idx)=> idx===items.length-1 ? `<span>${i.label}</span>` : `<a href="${i.path}" data-link>${i.label}</a>`).join(' / ')}</nav>`;
}

function catalogPage(category='') {
  const list = filterProducts(category);
  return `<main id="main" class="container">
  ${breadcrumbs([{label:'Головна', path:'/'},{label:'Каталог', path:'/catalog'},{label: category || 'Усі товари'}])}
  <h1>${category ? `Категорія: ${category}` : 'Каталог обладнання'}</h1>
  <div class="toolbar">
    <input aria-label="Пошук товарів" placeholder="Пошук по товарах" value="${state.search}" data-control="search" />
    <select aria-label="Сортування" data-control="sort"><option value="popular">Популярні</option><option value="price">Ціна</option><option value="new">Нові</option></select>
  </div>
  <div class="catalog-layout">
    <aside class="filters">
      <h3>Фільтри</h3>
      <label>Звʼязок<select data-control="connectivity"><option value="">Будь-який</option><option>4G</option><option>WiFi</option></select></label>
      <label>Бренд<select data-control="brand"><option value="">Будь-який</option><option>eQuGPS</option><option>Teltonika</option></select></label>
      <label>Живлення<select data-control="power"><option value="">Будь-яке</option><option>батарея</option><option>ACC</option></select></label>
      <label><input type="checkbox" data-control="stock" ${state.filters.stock ? 'checked':''} /> Лише в наявності</label>
      <label>Ціна до: <input type="range" min="500" max="7000" step="100" value="${state.filters.maxPrice}" data-control="price" /><span>${state.filters.maxPrice} ₴</span></label>
    </aside>
    <section><div class="cards-grid">${list.map(productCard).join('') || '<p>Нічого не знайдено.</p>'}</div></section>
  </div>
  </main>`;
}

function productPage(slug){
  const p = products.find(item => item.slug === slug);
  if (!p) return `<main class="container"><h1>Товар не знайдено</h1></main>`;
  return `<main id="main" class="container">
  ${breadcrumbs([{label:'Головна', path:'/'},{label:'Каталог', path:'/catalog'},{label:p.name}])}
  <section class="product-layout"><div class="gallery">${p.images.map(i => `<div class="img-placeholder">${i}</div>`).join('')}</div>
  <div><h1>${p.name}</h1><p>${p.price} ₴</p><p>${p.stock ? 'В наявності' : 'Під замовлення'}</p><p>Доставка 1-3 дні • Гарантія 24 міс</p>
  <button class="btn btn-primary" data-add="${p.slug}">В кошик</button>
  <button class="btn btn-secondary" data-modal="install">Замовити монтаж</button></div></section>
  <section class="tabs" aria-label="Вкладки товару">
    <button class="tab active">Характеристики</button><button class="tab">Опис</button><button class="tab">Сумісність</button><button class="tab">Документи</button>
    <div class="tile"><ul>${p.shortSpecs.map(s => `<li>${s}</li>`).join('')}</ul></div>
  </section>
  <section><h2>Схожі товари</h2><div class="cards-grid">${products.filter(x => x.category === p.category && x.slug !== p.slug).slice(0,3).map(productCard).join('')}</div></section>
  </main>`;
}

function cartPage(){
  const items = state.cart.map(i => ({...i, product: products.find(p => p.slug === i.slug)})).filter(i=>i.product);
  const total = items.reduce((s, i) => s + i.product.price * i.qty, 0);
  return `<main id="main" class="container"><h1>Кошик</h1>
  ${items.length ? `<table class="table"><thead><tr><th>Товар</th><th>К-сть</th><th>Ціна</th><th></th></tr></thead><tbody>
  ${items.map(i=>`<tr><td>${i.product.name}</td><td><input type="number" min="1" value="${i.qty}" data-qty="${i.slug}" aria-label="Кількість ${i.product.name}"/></td><td>${i.product.price*i.qty} ₴</td><td><button class="btn btn-ghost" data-remove="${i.slug}">Видалити</button></td></tr>`).join('')}
  </tbody></table>
  <div class="summary"><input placeholder="Промокод" aria-label="Промокод" /><p>Разом: <strong>${total} ₴</strong></p><a href="/checkout" data-link class="btn btn-primary">Оформити</a></div>` : '<p>Кошик порожній.</p>'}
  </main>`;
}

function checkoutPage(){
  return `<main id="main" class="container"><h1>Оформлення</h1>
  <div class="steps"><span class="active">1. Контакти</span><span>2. Доставка</span><span>3. Оплата</span></div>
  <form class="form" id="checkout-form">
    <label>Компанія<input required aria-label="Компанія" name="company"/></label>
    <label>Телефон<input required pattern="[0-9+ ]{10,}" aria-label="Телефон" name="phone"/></label>
    <label>Email<input required type="email" aria-label="Email" name="email"/></label>
    <label>Місто<select required aria-label="Місто" name="city"><option value="">Оберіть</option><option>Київ</option><option>Львів</option></select></label>
    <label>Оплата<select required aria-label="Метод оплати" name="payment"><option value="">Оберіть</option><option>Безготівкова</option><option>Післяплата</option></select></label>
    <button class="btn btn-primary" type="submit">Підтвердити</button>
  </form>
  </main>`;
}

function pricingPage(){
  return `<main id="main" class="container"><h1>Умови і тарифи</h1>
  <div class="toggle-wrap"><label><input type="radio" name="billing" ${state.pricingMode==='monthly'?'checked':''}/> Помісячно</label><label><input type="radio" name="billing"/> Річно</label></div>
  <div class="grid-3">${pricingPlans.map(p=>`<div class="card"><h3>${p.name}</h3><p>${p.users}</p><p>SLA: ${p.sla}</p><p>${pricingComponents[0].title}: ${p.platform} ₴</p><p>${pricingComponents[1].title}: ${p.device} ₴</p><p><strong>Разом: ${p.platform+p.device} ₴/міс</strong></p><button class="btn btn-primary" data-modal="pricing">Підключити</button></div>`).join('')}</div>
  <section><h2>2 складові оплати</h2><div class="grid-2">${pricingComponents.map(c=>`<div class="tile"><h3>${c.title}</h3><p>${c.description}</p></div>`).join('')}</div></section>
  </main>`;
}

function solutionPage(type=''){
  return `<main id="main" class="container"><h1>GPS моніторинг ${type ? '— ' + solutionLabel(type) : ''}</h1>
  <p>Платформа обʼєднує карту, події, звіти, геозони та контроль пального.</p>
  <div class="grid-3">${['Карта автопарку', 'Події в реальному часі', 'Звіти KPI', 'Геозони', 'Паливо', 'Контроль простоїв'].map(m=>`<div class="tile">${m}</div>`).join('')}</div>
  <div class="img-wide">Плейсхолдер скріншоту платформи</div>
  <div class="cta-row"><button class="btn btn-secondary" data-modal="demo">Подивитись демо</button><button class="btn btn-primary" data-modal="consult">Отримати консультацію</button></div>
  </main>`;
}

function staticPage(title, intro){
  return `<main id="main" class="container"><h1>${title}</h1><p>${intro}</p>
  <div class="content-with-sidebar"><aside><h3>Покупцям</h3><a href="/buyers/order" data-link>Порядок замовлення</a><a href="/buyers/payment" data-link>Оплата</a><a href="/buyers/delivery" data-link>Доставка</a><a href="/buyers/warranty" data-link>Гарантія та сервіс</a><a href="/buyers/returns" data-link>Повернення</a></aside>
  <section class="tile"><p>Контентний блок з релевантними секціями, таблицями та FAQ.</p></section></div></main>`;
}

function contactsPage(){
  return `<main id="main" class="container"><h1>Контакти</h1><div class="grid-2"><div class="img-wide">Карта-плейсхолдер</div><form class="form"><label>Імʼя<input required aria-label="Ім'я"/></label><label>Телефон<input required aria-label="Телефон"/></label><label>Повідомлення<textarea aria-label="Повідомлення"></textarea></label><button class="btn btn-primary">Надіслати</button></form></div></main>`;
}

function requisitesPage(){
  return `<main id="main" class="container"><h1>Реквізити</h1><table class="table"><tbody><tr><td>Назва</td><td>ТОВ "eQuGPS"</td></tr><tr><td>ЄДРПОУ</td><td>00000000</td></tr><tr><td>IBAN</td><td>UA00 0000 0000 0000 0000 0000 000</td></tr><tr><td>Банк</td><td>АТ "Банк"</td></tr></tbody></table></main>`;
}

function servicesPage(type){
  if (type === 'installation') return `<main id="main" class="container"><h1>Монтаж GPS трекерів</h1><div class="grid-3">${['Basic','Pro','Enterprise'].map(p=>`<div class="tile"><h3>${p}</h3><p>Пакет послуг</p><p>SLA та покриття по містах</p></div>`).join('')}</div><ol><li>Аудит</li><li>План</li><li>Монтаж</li><li>Тест</li><li>Запуск</li></ol></main>`;
  return `<main id="main" class="container"><h1>Техпідтримка 24/7</h1><p>Канали: телефон, email, месенджери, тікет-система.</p><form class="form"><label>Тема<input required/></label><label>Опис<textarea required></textarea></label><button class="btn btn-primary">Створити тікет</button></form><div class="accordion">${faqs.slice(0,4).map(q=>`<details><summary>${q}</summary><p>Відповідь служби підтримки.</p></details>`).join('')}</div></main>`;
}

function renderModal() {
  return `<dialog id="global-modal"><div id="modal-content"></div><button class="btn btn-ghost" data-close-modal>Закрити</button></dialog>`;
}

function routeView(path) {
  if (path.startsWith('/product/')) return productPage(path.split('/').pop());
  if (path.startsWith('/solutions/gps-monitoring/')) return solutionPage(path.split('/').pop());
  switch (path) {
    case '/': return homePage();
    case '/catalog': return catalogPage('');
    case '/catalog/trackers': return catalogPage('trackers');
    case '/catalog/beacons': return catalogPage('beacons');
    case '/catalog/accessories': return catalogPage('accessories');
    case '/about': return staticPage('Про компанію', 'eQuGPS — інтегратор GPS-рішень для бізнесу.');
    case '/reviews': return `<main id="main" class="container"><h1>Відгуки</h1><div class="grid-3">${reviews.map(r=>`<blockquote class="tile"><div>${icon.star.repeat(r.rating)}</div><p>${r.text}</p><cite>${r.company}</cite></blockquote>`).join('')}</div></main>`;
    case '/contacts': return contactsPage();
    case '/requisites': return requisitesPage();
    case '/cart': return cartPage();
    case '/checkout': return checkoutPage();
    case '/solutions/gps-monitoring': return solutionPage();
    case '/services/installation': return servicesPage('installation');
    case '/services/support': return servicesPage('support');
    case '/pricing': return pricingPage();
    case '/buyers/order': return staticPage('Порядок замовлення', 'Від заявки до запуску за 3 кроки.');
    case '/buyers/payment': return staticPage('Оплата', 'Безготівкова оплата для B2B клієнтів.');
    case '/buyers/delivery': return staticPage('Доставка', 'Доставка по Україні перевізниками.');
    case '/buyers/warranty': return staticPage('Гарантія та сервіс', 'Гарантія 12–24 місяці на обладнання.');
    case '/buyers/returns': return staticPage('Повернення', 'Умови повернення згідно законодавства України.');
    default: return `<main class="container"><h1>404</h1><a href="/" data-link>Повернутись на головну</a></main>`;
  }
}

function bindEvents() {
  app.querySelectorAll('[data-add]').forEach(btn => btn.addEventListener('click', () => {
    const slug = btn.dataset.add;
    const found = state.cart.find(i => i.slug === slug);
    if (found) found.qty += 1; else state.cart.push({ slug, qty: 1 });
    saveCart();
    renderToast('Товар додано в кошик');
    render();
  }));

  app.querySelectorAll('[data-qty]').forEach(input => input.addEventListener('change', () => {
    const found = state.cart.find(i => i.slug === input.dataset.qty);
    if (found) found.qty = Math.max(1, Number(input.value));
    saveCart();
    render();
  }));

  app.querySelectorAll('[data-remove]').forEach(btn => btn.addEventListener('click', () => {
    state.cart = state.cart.filter(i => i.slug !== btn.dataset.remove);
    saveCart();
    render();
  }));

  const controls = {
    search: (v) => state.search = v,
    sort: (v) => state.sort = v,
    connectivity: (v) => state.filters.connectivity = v,
    brand: (v) => state.filters.brand = v,
    power: (v) => state.filters.power = v,
    stock: (_,el) => state.filters.stock = el.checked,
    price: (v) => state.filters.maxPrice = Number(v)
  };

  app.querySelectorAll('[data-control]').forEach(ctrl => {
    ctrl.addEventListener(ctrl.type === 'checkbox' ? 'change' : 'input', () => {
      controls[ctrl.dataset.control]?.(ctrl.value, ctrl);
      render();
    });
  });

  app.querySelector('.lang-toggle')?.addEventListener('click', () => {
    state.language = state.language === 'UA' ? 'EN' : 'UA';
    renderToast('UI перемикач мови активовано');
    render();
  });

  app.querySelectorAll('[data-modal]').forEach(btn => btn.addEventListener('click', () => {
    const modal = document.querySelector('#global-modal');
    const content = document.querySelector('#modal-content');
    content.innerHTML = '<h3>Форма заявки</h3><p>Залиште контакти — менеджер звʼяжеться з вами.</p><form class="form"><label>Імʼя<input required /></label><label>Телефон<input required /></label><button class="btn btn-primary">Відправити</button></form>';
    modal.showModal();
  }));

  document.querySelector('[data-close-modal]')?.addEventListener('click', () => document.querySelector('#global-modal').close());

  const form = app.querySelector('#checkout-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) return renderToast('Перевірте обовʼязкові поля', true);
      state.cart = [];
      saveCart();
      app.querySelector('main').innerHTML = '<h1>Замовлення успішно оформлено</h1><p>Дякуємо! Менеджер звʼяжеться з вами найближчим часом.</p><a href="/" data-link class="btn btn-primary">На головну</a>';
      renderToast('Успішно!');
    });
  }
}

function renderToast(text, isError = false){
  const el = document.createElement('div');
  el.className = `toast ${isError ? 'toast-error': ''}`;
  el.setAttribute('role', 'status');
  el.textContent = text;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2200);
}

function render() {
  const path = getPath();
  app.innerHTML = `${header()}${routeView(path)}${footer()}${renderModal()}`;
  bindEvents();
}

if (!routes.includes(getPath()) && !getPath().startsWith('/product/') && !getPath().startsWith('/solutions/gps-monitoring/')) {
  history.replaceState({}, '', '/');
}

window.__equgps = { tokens, products, reviews, faqs, pricingPlans, pricingComponents };
render();
