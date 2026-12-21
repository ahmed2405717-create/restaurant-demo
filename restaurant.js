const MENU = [
  { id: 1, cat: 'burger', name: 'برجر لحم مزدوج', desc: 'لحم بلدي ٢٠٠ جم، شيدر، صوص خاص، عيش بريوش', price: 145, icon: '🍔', img: 'beefburger.webp', alt: 'برجر لحم مزدوج بالجبنة' },
  { id: 2, cat: 'burger', name: 'برجر فراخ كرسبي', desc: 'صدور فراخ مقرمشة، مايونيز ثوم، خس وطماطم', price: 110, icon: '🍗', img: 'chickenburger.webp', alt: 'برجر فراخ مقرمش' },
  { id: 3, cat: 'burger', name: 'برجر نباتي', desc: 'قرص فول وحمص، جبنة نباتية، صوص طحينة', price: 95, icon: '🥬', img: 'veggieburger.webp', alt: 'برجر نباتي' },
  { id: 4, cat: 'shawarma', name: 'شاورما فراخ', desc: 'عيش صاج، بطاطس، مخلل، صوص ثوم', price: 85, icon: '🌯', img: 'shawarmachick.webp', alt: 'شاورما فراخ' },
  { id: 5, cat: 'shawarma', name: 'شاورما لحم', desc: 'لحم متبل، طحينة، بصل وبقدونس', price: 105, icon: '🥙', img: 'shawarmameat.webp', alt: 'شاورما لحم' },
  { id: 6, cat: 'shawarma', name: 'صحن شاورما كبير', desc: 'شاورما مع عيش وسلطة وبطاطس، يكفي اتنين', price: 190, icon: '🍽️', img: 'platter.webp', alt: 'صحن شاورما' },
  { id: 7, cat: 'side', name: 'بطاطس بالجبنة', desc: 'بطاطس مقرمشة مع صوص شيدر ساخن', price: 55, icon: '🍟', img: 'fries.webp', alt: 'بطاطس بالجبنة' },
  { id: 8, cat: 'side', name: 'أصابع موتزاريلا', desc: '٦ قطع مع صوص مارينارا', price: 65, icon: '🧀', img: 'mozz.webp', alt: 'أصابع موتزاريلا' },
  { id: 9, cat: 'drink', name: 'ليمون بالنعناع', desc: 'طازة، من غير سكر مضاف', price: 35, icon: '🍋', img: 'lemonade.webp', alt: 'ليمون بالنعناع' },
  { id: 10, cat: 'drink', name: 'بيبسي', desc: 'علبة ٣٣٠ مل', price: 20, icon: '🥤', img: 'cola.webp', alt: 'كوب كولا بالتلج' },
  { id: 11, cat: 'drink', name: 'شاي مثلج خوخ', desc: 'كوب ٤٠٠ مل', price: 40, icon: '🧊', img: 'icedtea.webp', alt: 'شاي مثلج' },
  { id: 12, cat: 'side', name: 'سلطة كول سلو', desc: 'كرنب وجزر وصوص كريمي', price: 30, icon: '🥗', img: 'slaw.webp', alt: 'سلطة كول سلو' }
];

const PHONE = '201010205071';
const ICONS = {
  burger: '<svg viewBox="0 0 40 40" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M8 16c0-5 5-8 12-8s12 3 12 8"/><path d="M8 21h24"/><path d="M9 26h22c0 4-5 6-11 6S9 30 9 26z"/></svg>',
  shawarma: '<svg viewBox="0 0 40 40" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 30 28 10c2-2.5 5-2 6 .5s.5 5-2 7L14 32c-2.5 2-5 1.5-6-1s1.5-3 4-1z"/><path d="M18 14l4 5M22 10l4 5"/></svg>',
  side: '<svg viewBox="0 0 40 40" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M14 18v-8M20 18v-9M26 18v-7"/><path d="M11 18h18l-2 14a3 3 0 0 1-3 2.5H16A3 3 0 0 1 13 32z"/></svg>',
  drink: '<svg viewBox="0 0 40 40" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M13 12h14l-1.5 19a3 3 0 0 1-3 2.7h-5a3 3 0 0 1-3-2.7z"/><path d="M14 20h12M24 12l4-6"/></svg>'
};
const menuEl = document.getElementById('menu');
const tabsEl = document.getElementById('tabs');
const barEl = document.getElementById('bar');
const countEl = document.getElementById('count');
const totalEl = document.getElementById('total');
const sendEl = document.getElementById('send');

const cart = new Map();
const ar = (n) => n.toLocaleString('ar-EG');
let activeCat = 'all';

function render() {
  const items = MENU.filter((i) => activeCat === 'all' || i.cat === activeCat);
  menuEl.innerHTML = items.map((i) => `
    <article class="item">
      <img class="thumb" src="${i.img}" alt="${i.alt}" width="76" height="76" loading="lazy" decoding="async">
      <div>
        <h3>${i.name}</h3>
        <p>${i.desc}</p>
      </div>
      <div class="item-side">
        <span class="price">${ar(i.price)} ج</span>
        <button class="add ${cart.has(i.id) ? 'added' : ''}" data-id="${i.id}">
          ${cart.has(i.id) ? 'في الطلب ✓' : 'أضف'}
        </button>
      </div>
    </article>`).join('');
}

function updateBar() {
  let qty = 0, total = 0;
  cart.forEach((n, id) => {
    const item = MENU.find((m) => m.id === id);
    qty += n; total += n * item.price;
  });
  barEl.hidden = qty === 0;
  countEl.textContent = ar(qty) + ' صنف';
  totalEl.textContent = ar(total) + ' ج';

  const lines = [...cart.entries()].map(([id, n]) => {
    const item = MENU.find((m) => m.id === id);
    return `${n} × ${item.name}`;
  });
  const msg = `طلب من منيو أبو حمزة:\n${lines.join('\n')}\nالإجمالي: ${total} ج`;
  sendEl.href = `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
}

menuEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.add');
  if (!btn) return;
  const id = Number(btn.dataset.id);
  cart.set(id, (cart.get(id) || 0) + 1);
  btn.classList.add('added');
  btn.textContent = 'في الطلب ✓';
  updateBar();
});

tabsEl.addEventListener('click', (e) => {
  const tab = e.target.closest('.tab');
  if (!tab) return;
  activeCat = tab.dataset.cat;
  tabsEl.querySelectorAll('.tab').forEach((t) => t.classList.toggle('is-on', t === tab));
  render();
  updateBar();
});

render();
updateBar();
