/* ===== Triple x3 Coffee — scripts =====
 * EDIT HERE: your real WhatsApp number (country code, no + or spaces).
 * Also update the phone number and address in index.html.
 */
const WHATSAPP_NUMBER = '251900000000';

const IMG = (id, w = 400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

/* Menu — prices in Ethiopian Birr. Change names/prices freely. */
const MENU = [
  { en: 'Espresso',   am: 'ኤስፕሬሶ',     price: 60,  desc: 'Bold single shot of our house roast',          img: 'photo-1510591509098-f4fdc6d0ff04' },
  { en: 'Macchiato',  am: 'ማኪያቶ',      price: 70,  desc: 'Addis-style, layered espresso & milk',         img: 'photo-1485808191679-5f86510681a2' },
  { en: 'Cappuccino', am: 'ካፑቱኖ',      price: 110, desc: 'Espresso, steamed milk, velvet foam',           img: 'photo-1534778101976-62847782c213' },
  { en: 'Latte',      am: 'ላቴ',        price: 120, desc: 'Smooth and creamy, with latte art',             img: 'photo-1561882468-9110e03e0f78' },
  { en: 'Buna',       am: 'ጀበና ቡና',    price: 50,  desc: 'Traditional jebena coffee with fresh incense', img: 'photo-1447933601403-0c6688de566e' },
  { en: 'Tea',        am: 'ሻይ',        price: 40,  desc: 'Spiced Ethiopian tea with ginger & cinnamon',   img: 'photo-1544787219-7f47ccb76574' },
  { en: 'Juice',      am: 'ጁስ',        price: 120, desc: 'Fresh avocado, mango or spris (mixed)',         img: 'photo-1600271886742-f049cd451bba' },
  { en: 'Cake',       am: 'ኬክ',        price: 150, desc: 'Homemade slices, baked fresh daily',            img: 'photo-1578985545062-69928b1d9587' },
];

const GALLERY = [
  { id: 'photo-1501339847302-ac426a4a7cbb', cap: 'Our café · ካፌያችን' },
  { id: 'photo-1509042239860-f550ce710b93', cap: 'Latte art · ላቴ' },
  { id: 'photo-1442512595331-e89e73853f31', cap: 'First cup · አቦል' },
  { id: 'photo-1514432324607-a09d9b4aefdd', cap: 'Made with love · በፍቅር' },
  { id: 'photo-1497935586351-b67a49e012bf', cap: 'Fresh roast · ትኩስ ቡና' },
  { id: 'photo-1511920170033-f8396924c348', cap: 'Slow mornings · ጠዋት' },
];

const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

document.addEventListener('DOMContentLoaded', () => {
  /* Menu */
  document.getElementById('menu-grid').innerHTML = MENU.map((m) => `
    <a class="item" target="_blank" rel="noopener"
       href="${waLink(`ሰላም Triple x3! I'd like to order: ${m.en} (${m.am}) — ${m.price} Birr`)}"
       aria-label="Order ${esc(m.en)} for ${m.price} Birr on WhatsApp">
      <img loading="lazy" src="${IMG(m.img, 200)}" alt="${esc(m.en)}">
      <div><h3>${esc(m.en)} <span class="am">${esc(m.am)}</span></h3><p>${esc(m.desc)}</p></div>
      <div class="price">${m.price}<small>ብር · Birr</small></div>
    </a>`).join('') + '';
  document.getElementById('menu-grid').insertAdjacentHTML('afterend',
    '<p class="menu-note">Prices may change · ዋጋዎች ሊለወጡ ይችላሉ</p>');

  /* Gallery */
  const g = document.getElementById('g-grid');
  g.innerHTML = GALLERY.map((p, i) => `
    <button type="button" data-i="${i}" aria-label="View photo: ${esc(p.cap)}">
      <img loading="lazy" src="${IMG(p.id, i === 0 ? 700 : 600)}" alt="${esc(p.cap)}">
      <span>${esc(p.cap)}</span>
    </button>`).join('');

  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-cap');
  g.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const p = GALLERY[+b.dataset.i];
    lbImg.src = IMG(p.id, 1400);
    lbImg.alt = p.cap;
    lbCap.textContent = p.cap;
    if (lb.showModal) lb.showModal();
  });
  document.getElementById('lb-close').addEventListener('click', () => lb.close());
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });

  /* Order buttons → WhatsApp */
  const general = waLink('ሰላም Triple x3! I would like to place an order. / ማዘዝ እፈልገአለሁ።');
  document.querySelectorAll('.js-order').forEach((a) => {
    a.href = general;
    a.target = '_blank';
    a.rel = 'noopener';
  });

  /* Broken image fallback: keep the brown placeholder instead of a broken icon */
  document.querySelectorAll('img').forEach((img) => {
    if (img.complete && img.naturalWidth === 0 && img.src) img.classList.add('broken');
    img.addEventListener('error', () => img.classList.add('broken'), { once: true });
  });

  /* Mobile menu */
  const burger = document.getElementById('burger');
  const links = document.getElementById('links');
  const setMenu = (open) => {
    links.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  };
  burger.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  links.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

  /* Solid nav after scrolling past the top */
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('solid', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Open now? (Addis Ababa time, UTC+3) */
  const now = new Date(Date.now() + (3 * 60 + new Date().getTimezoneOffset()) * 60000);
  const mins = now.getHours() * 60 + now.getMinutes();
  const sunday = now.getDay() === 0;
  const [open, close] = sunday ? [7 * 60 + 30, 21 * 60] : [6 * 60 + 30, 22 * 60];
  const isOpen = mins >= open && mins < close;
  const el = document.getElementById('open-now');
  el.textContent = isOpen ? '● Open now · አሁን ክፍት ነው' : '● Closed now · አሁን ዝግ ነው';
  el.classList.add(isOpen ? 'yes' : 'no');

  document.getElementById('year').textContent = new Date().getFullYear();
});
