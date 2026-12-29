const phone = '212604045536';
const products = [
  {id:'azur', category:'djellaba', photo:'(5)', fr:'Djellaba Azur', ar:'جلابة زرقاء مطرزة'},
  {id:'ivoire', category:'djellaba', fr:'Djellaba Ivoire', ar:'جلابة عاجية'},
  {id:'rubis', category:'caftan', photo:'(6)', fr:'Caftan Rubis', ar:'قفطان ياقوتي'},
  {id:'sauge', category:'djellaba', fr:'Djellaba Sauge', ar:'جلابة خضراء'},
  {id:'corail', category:'gandoura', photo:'(1)', fr:'Gandoura Corail', ar:'كندورة مرجانية'},
  {id:'nacre', category:'djellaba', photo:'(2)', fr:'Djellaba Nacre', ar:'جلابة لؤلؤية',
    colors:[
      {photo:'(2)', fr:'Rose poudré', ar:'وردي فاتح', shade:'#d9b5b1'},
      {photo:'(3)', fr:'Champagne', ar:'بيج ذهبي', shade:'#d7c5a8'}
    ]},
  {id:'jasmin', category:'djellaba', photo:'37', fr:'Djellaba Jasmin', ar:'جلابة الياسمين'},
  {id:'petrole', category:'caftan', fr:'Caftan Bleu Pétrole', ar:'قفطان أزرق بترولي'},
  {id:'prune', category:'djellaba', fr:'Djellaba Prune', ar:'جلابة أرجوانية'},
  {id:'fuchsia', category:'gandoura', photo:'(7)', fr:'Gandoura Fuchsia', ar:'كندورة فوشيا'},
  {id:'marine', category:'djellaba', photo:'(4)', fr:'Djellaba Marine', ar:'جلابة كحلية'},
  {id:'taupe', category:'caftan', photo:'36', fr:'Caftan Taupe', ar:'قفطان بني رمادي'},
  {id:'grenat', category:'djellaba', fr:'Djellaba Grenat', ar:'جلابة عنابية'},
  {id:'saphir', category:'djellaba', fr:'Djellaba Saphir', ar:'جلابة زرقاء'},
  {id:'leopard', category:'djellaba', fr:'Djellaba Léopard', ar:'جلابة بنقشة الفهد'}
];

function photoUrl(item) {
  if (!item.photo) return 'assets/' + item.id + '.webp';
  const suffix = item.photo.startsWith('(') ? '36 ' + item.photo : item.photo;
  return 'assets/WhatsApp Image 2026-12-29 at 15.49.' + suffix + '.jpeg';
}

const translations = {
  fr: {
    home:'Accueil', collection:'Collection', contact:'Contact', favorites:'Mes favoris',
    city:'Agadir, Maroc', title:'L’élégance', subtitle:'marocaine',
    explore:'Découvrir la collection', look:'Voir le modèle', zoom:'Agrandir la photo',
    all:'Voir tout', djellaba:'Djellabas', caftan:'Caftans', gandoura:'Gandouras', colors:'Couleurs',
    ourCollection:'Notre collection', embroidery:'L’art du détail', caftanFeature:'Le caftan',
    write:'Nous contacter sur WhatsApp', close:'Fermer',
    inquiry:'Demandez le prix et les tailles disponibles sur WhatsApp.',
    order:'Commander sur WhatsApp', add:'Ajouter aux favoris', remove:'Retirer des favoris',
    empty:'Touchez le cœur sur une pièce pour la retrouver ici.',
    message:name => `Bonjour Laila Beldi, je souhaite commander le modèle « ${name} ». Quel est son prix et quelles tailles sont disponibles ?`
  },
  ar: {
    home:'الرئيسية', collection:'المجموعة', contact:'تواصلي معنا', favorites:'المفضلة',
    city:'أكادير، المغرب', title:'أناقة', subtitle:'مغربية',
    explore:'اكتشفي المجموعة', look:'شاهدي الموديل', zoom:'تكبير الصورة',
    all:'عرض الكل', djellaba:'جلابات', caftan:'قفاطين', gandoura:'كندورات', colors:'الألوان',
    ourCollection:'مجموعتنا', embroidery:'فنّ التفاصيل', caftanFeature:'القفطان',
    write:'تواصلي معنا عبر واتساب', close:'إغلاق',
    inquiry:'استفسري عن السعر والمقاسات المتوفرة عبر واتساب.',
    order:'اطلبي عبر واتساب', add:'أضيفي إلى المفضلة', remove:'إزالة من المفضلة',
    empty:'اضغطي على القلب بجانب القطعة لحفظها هنا.',
    message:name => `مرحباً ليلى بلدي، أود طلب موديل «${name}». ما سعره وما المقاسات المتوفرة؟`
  }
};
const icons = {
  heart:'M20.7 5.3a5.5 5.5 0 0 0-7.8 0L12 6.2l-.9-.9a5.5 5.5 0 0 0-7.8 7.8L12 21l8.7-7.9a5.5 5.5 0 0 0 0-7.8Z',
  plus:'M12 4v16M4 12h16',
  zoom:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  arrow:'M3 12h18m-7-7 7 7-7 7',
  close:'M5 5l14 14M19 5 5 19',
  whatsapp:'M3 21l1.4-5A9.5 9.5 0 1 1 8 19.6L3 21ZM8 7c-2 2 1 6 3 7.5s5 2.5 6 0l-3-1.6-1.3 1a9 9 0 0 1-3-3.2l1-1.2L9.5 7Z'
};
const find = selector => document.querySelector(selector);
const detail = find('#detail');
const saved = find('#saved');
const language = find('#language');
let lang = 'fr';
let category = 'all';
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
  const direction = name === 'arrow' ? 'direction' : '';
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

function openProduct(item) {
  if (saved.open) saved.close();
  const colors = find('#colors');
  const image = find('#productImage');
  find('#productCategory').textContent = translations[lang][item.category];
  find('#productName').textContent = item[lang];
  find('.save').dataset.save = item.id;
  colors.replaceChildren();
  colors.hidden = !item.colors;

  function selectColor(color) {
    const name = color ? item[lang] + ' – ' + color[lang] : item[lang];
    image.src = photoUrl(color || item);
    image.alt = name;
    find('#order').href = 'https://wa.me/' + phone + '?text=' +
      encodeURIComponent(translations[lang].message(name));
    for (const button of colors.children) {
      button.setAttribute('aria-pressed', button.textContent === color[lang]);
    }
  }

  for (const color of item.colors || []) {
    const button = document.createElement('button');
    button.textContent = color[lang];
    button.style.setProperty('--shade', color.shade);
    button.onclick = () => selectColor(color);
    colors.append(button);
  }
  selectColor(item.colors?.[0]);
  updateHearts();
  detail.showModal();
  detail.scrollTop = 0;
}

document.querySelectorAll('[data-product]').forEach(button => {
  button.onclick = () => openProduct(products.find(item => item.id === button.dataset.product));
});
const enlarged = find('#enlarged');
find('#zoom').onclick = () => {
  const image = find('#productImage');
  const preview = enlarged.querySelector('img');
  preview.src = image.src;
  preview.alt = image.alt;
  enlarged.showModal();
};

function card(item, inList = false) {
  const article = document.createElement('article');
  article.className = inList ? '' : 'card';
  article.innerHTML = `
    <button class="view">
      <span class="photo"><img src="${photoUrl(item)}" loading="lazy" alt=""></span>
      <span>${item[lang]}</span>
    </button>
    <button class="heart" data-save="${item.id}">${icon('heart')}</button>`;
  article.querySelector('.view').onclick = () => openProduct(item);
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
for (const dialog of [detail, saved, enlarged]) {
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
  document.title = 'Laila Beldi | ' + text.city;
  language.lang = lang === 'ar' ? 'fr' : 'ar';
  language.textContent = lang === 'ar' ? 'Français' : 'العربية';
  document.querySelectorAll('[data-text]').forEach(el => {
    el.textContent = text[el.dataset.text];
  });
  document.querySelectorAll('[data-label]').forEach(el => {
    el.setAttribute('aria-label', text[el.dataset.label]);
  });
  find('.contact').href = 'https://wa.me/' + phone;
  renderCollection();
  renderFavorites();
}
language.onclick = () => {
  lang = lang === 'fr' ? 'ar' : 'fr';
  remember('language', lang);
  renderLanguage();
};
const filters = document.querySelectorAll('[data-category]');
const reveal = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add('visible');
    reveal.unobserve(entry.target);
  }
}, {rootMargin:'0px 0px -5% 0px'});

function renderCollection() {
  const all = category === 'all';
  const items = all ? products : products.filter(item => item.category === category);
  for (const button of filters) {
    button.setAttribute('aria-pressed', button.dataset.category === category);
  }
  find('.editorial').hidden = !all;
  find('#grid').replaceChildren(...items.slice(0, all ? 6 : items.length).map(item => card(item)));
  find('#more').replaceChildren(...(all ? items.slice(6) : []).map(item => card(item)));
  reveal.disconnect();
  document.querySelectorAll('.card, .feature').forEach(el => reveal.observe(el));
  updateHearts();
}

for (const button of filters) {
  button.onclick = () => {
    if (category === button.dataset.category) return;
    category = button.dataset.category;
    renderCollection();
    if (find('.filters').getBoundingClientRect().top <= 1) {
      find('#grid').scrollIntoView({block:'start'});
    }
  };
}

renderLanguage();
