const phone = '212604045536';
const products = [
  {id:'sauge', fr:'Djellaba Sauge', ar:'جلابة خضراء'},
  {id:'ivoire', fr:'Djellaba Ivoire', ar:'جلابة عاجية'},
  {id:'prune', fr:'Djellaba Prune', ar:'جلابة أرجوانية'},
  {id:'petrole', fr:'Caftan Bleu Pétrole', ar:'قفطان أزرق بترولي'},
  {id:'grenat', fr:'Djellaba Grenat', ar:'جلابة عنابية'},
  {id:'saphir', fr:'Djellaba Saphir', ar:'جلابة زرقاء'},
  {id:'leopard', fr:'Djellaba Léopard', ar:'جلابة بنقشة الفهد'}
];
const slides = [products[0], products[1], products[3]];
const translations = {
  fr: {
    home:'Accueil', collection:'Collection', contact:'Contact', favorites:'Mes favoris',
    category:'Djellabas & Caftans', title:'L’élégance', subtitle:'marocaine',
    explore:'Découvrir la collection', previous:'Photo précédente', next:'Photo suivante',
    ourCollection:'Notre collection', detail:'L’art du détail', write:'Nous contacter sur WhatsApp', close:'Fermer',
    inquiry:'Demandez le prix et les tailles disponibles sur WhatsApp.',
    order:'Commander sur WhatsApp', add:'Ajouter aux favoris', remove:'Retirer des favoris',
    empty:'Touchez le cœur sur une pièce pour la retrouver ici.',
    message:name => `Bonjour Laila Beldi, je souhaite commander le modèle « ${name} ». Quel est son prix et quelles tailles sont disponibles ?`
  },
  ar: {
    home:'الرئيسية', collection:'المجموعة', contact:'تواصلي معنا', favorites:'المفضلة',
    category:'جلابات وقفاطين', title:'أناقة', subtitle:'مغربية',
    explore:'اكتشفي المجموعة', previous:'الصورة السابقة', next:'الصورة التالية',
    ourCollection:'مجموعتنا', detail:'فنّ التفاصيل', write:'تواصلي معنا عبر واتساب', close:'إغلاق',
    inquiry:'استفسري عن السعر والمقاسات المتوفرة عبر واتساب.',
    order:'اطلبي عبر واتساب', add:'أضيفي إلى المفضلة', remove:'إزالة من المفضلة',
    empty:'اضغطي على القلب بجانب القطعة لحفظها هنا.',
    message:name => `مرحباً ليلى بلدي، أود طلب موديل «${name}». ما سعره وما المقاسات المتوفرة؟`
  }
};
const icons = {
  heart:'M20.7 5.3a5.5 5.5 0 0 0-7.8 0L12 6.2l-.9-.9a5.5 5.5 0 0 0-7.8 7.8L12 21l8.7-7.9a5.5 5.5 0 0 0 0-7.8Z',
  arrow:'M3 12h18m-7-7 7 7-7 7',
  back:'M21 12H3m7-7-7 7 7 7',
  close:'M5 5l14 14M19 5 5 19',
  whatsapp:'M3 21l1.4-5A9.5 9.5 0 1 1 8 19.6L3 21ZM8 7c-2 2 1 6 3 7.5s5 2.5 6 0l-3-1.6-1.3 1a9 9 0 0 1-3-3.2l1-1.2L9.5 7Z'
};
const find = selector => document.querySelector(selector);
const detail = find('#detail');
const saved = find('#saved');
const language = find('#language');
let lang = 'fr';
let slide = 0;
let favorites = new Set();
try {
  if (localStorage.getItem('language') === 'ar') lang = 'ar';
  const ids = JSON.parse(localStorage.getItem('favorites') || '[]');
  favorites = new Set(products.filter(item => ids.includes(item.id)).map(item => item.id));
} catch {
  // Storage can be disabled in private browsing.
}

function remember(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The current page still keeps the selection in memory.
  }
}

function icon(name) {
  const direction = name === 'arrow' || name === 'back' ? 'direction' : '';
  return `<svg class="icon ${direction}" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
}
document.querySelectorAll('[data-icon]').forEach(el => {
  el.innerHTML = icon(el.dataset.icon);
});
document.querySelectorAll('.flower').forEach(el => {
  for (let angle = 0; angle < 360; angle += 45) {
    const petal = document.createElement('b');
    petal.style.setProperty('--angle', angle + 'deg');
    el.append(petal);
  }
});

function showSlide(step) {
  slide = (slide + step + slides.length) % slides.length;
  const frame = find('.frame');
  const previous = frame.lastElementChild;
  const item = slides[slide];
  const image = new Image();
  image.src = 'assets/' + item.id + '.webp';
  image.alt = item[lang];
  frame.append(image);
  previous.classList.add('out');
  setTimeout(() => previous.remove(), 900);
  find('#number').textContent = String(slide + 1).padStart(2, '0');
  find('.track').style.setProperty('--progress', slide * 100 + '%');
}
document.querySelectorAll('[data-step]').forEach(button => {
  button.onclick = () => showSlide(Number(button.dataset.step));
});

function card(item, inList = false) {
  const article = document.createElement('article');
  article.className = inList ? '' : 'card';
  article.innerHTML = `
    <button class="view">
      <span class="photo"><img src="assets/${item.id}.webp" loading="lazy" alt=""></span>
      <span>${item[lang]}</span>
    </button>
    <button class="heart" data-save="${item.id}">${icon('heart')}</button>`;
  article.querySelector('.view').onclick = () => {
    if (saved.open) saved.close();
    find('#productImage').src = 'assets/' + item.id + '.webp';
    find('#productName').textContent = item[lang];
    find('#order').href = 'https://wa.me/' + phone + '?text=' +
      encodeURIComponent(translations[lang].message(item[lang]));
    find('.save').dataset.save = item.id;
    updateHearts();
    detail.showModal();
  };
  return article;
}

function updateHearts() {
  find('#count').hidden = !favorites.size;
  find('#count').textContent = favorites.size;
  document.querySelectorAll('[data-save]').forEach(button => {
    const active = favorites.has(button.dataset.save);
    const text = translations[lang][active ? 'remove' : 'add'];
    button.setAttribute('aria-pressed', active);
    button.setAttribute('aria-label', text);
    if (button.classList.contains('save')) button.querySelector('span').textContent = text;
  });
}

function renderFavorites() {
  const list = find('#list');
  list.replaceChildren(...products.filter(item => favorites.has(item.id)).map(item => card(item, true)));
  if (!favorites.size) list.textContent = translations[lang].empty;
  updateHearts();
}

document.addEventListener('click', event => {
  const button = event.target.closest('[data-save]');
  if (!button) return;
  const id = button.dataset.save;
  if (favorites.has(id)) favorites.delete(id);
  else favorites.add(id);
  remember('favorites', JSON.stringify([...favorites]));
  renderFavorites();
});
find('#favorites').onclick = () => saved.showModal();
for (const dialog of [detail, saved]) {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  };
}

function renderLanguage() {
  const text = translations[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = 'Laila Beldi | ' + text.category;
  language.lang = lang === 'ar' ? 'fr' : 'ar';
  language.textContent = lang === 'ar' ? 'Français' : 'العربية';
  document.querySelectorAll('[data-text]').forEach(el => {
    el.textContent = text[el.dataset.text];
  });
  document.querySelectorAll('[data-label]').forEach(el => {
    el.setAttribute('aria-label', text[el.dataset.label]);
  });
  find('.frame').lastElementChild.alt = slides[slide][lang];
  find('.contact').href = 'https://wa.me/' + phone;
  find('#grid').replaceChildren(...products.slice(0, 3).map(item => card(item)));
  find('#more').replaceChildren(...products.slice(3).map(item => card(item)));
  observeCollection();
  renderFavorites();
}
language.onclick = () => {
  lang = lang === 'fr' ? 'ar' : 'fr';
  remember('language', lang);
  renderLanguage();
};
// Older browsers use a one-time reveal instead of scroll-linked animations.
const reveal = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      reveal.unobserve(entry.target);
    }
  }
});

function observeCollection() {
  if (CSS.supports('animation-timeline: view()')) return;
  reveal.disconnect();
  document.querySelectorAll('.card, .embroidery, #collection > h2').forEach(el => reveal.observe(el));
}

renderLanguage();
