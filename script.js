// ANWAR HUB — Vanilla JavaScript interactions
const menuToggle = document.querySelector('#menuToggle');
const navLinks = document.querySelector('#navLinks');
const productSearch = document.querySelector('#productSearch');
const filterButtons = document.querySelectorAll('.filter-tab');
const productCards = document.querySelectorAll('.product-card');
const emptyState = document.querySelector('#emptyState');
const toast = document.querySelector('#toast');

// Replace this number with your official WhatsApp number, including country code.
// Example Somalia: 252XXXXXXXXX (digits only; do not include + or spaces).
const WHATSAPP_NUMBER = '252XXXXXXXXX';

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove('show'), 2800);
}

function openWhatsApp(message) {
  if (WHATSAPP_NUMBER === '252XXXXXXXXX') {
    showToast('Add your WhatsApp number in js/script.js to enable ordering.');
    return;
  }
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
  if (window.lucide) lucide.createIcons();
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.innerHTML = '<i data-lucide="menu"></i>';
    if (window.lucide) lucide.createIcons();
  });
});

function applyFilters() {
  const activeFilter = document.querySelector('.filter-tab.active')?.dataset.filter || 'all';
  const searchTerm = productSearch.value.trim().toLowerCase();
  let visibleCount = 0;

  productCards.forEach(card => {
    const matchesCategory = activeFilter === 'all' || card.dataset.category === activeFilter;
    const matchesSearch = card.dataset.name.includes(searchTerm) ||
      card.querySelector('h3').textContent.toLowerCase().includes(searchTerm);
    const visible = matchesCategory && matchesSearch;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  emptyState.hidden = visibleCount !== 0;
}

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    applyFilters();
  });
});

productSearch.addEventListener('input', applyFilters);

document.querySelectorAll('[data-category-link]').forEach(link => {
  link.addEventListener('click', () => {
    const category = link.dataset.categoryLink;
    const matchingTab = document.querySelector(`.filter-tab[data-filter="${category}"]`);
    if (matchingTab) {
      filterButtons.forEach(item => item.classList.remove('active'));
      matchingTab.classList.add('active');
      applyFilters();
    }
  });
});

document.querySelectorAll('.order-button').forEach(button => {
  button.addEventListener('click', () => {
    const productName = button.dataset.product;
    openWhatsApp(`Hello ANWAR HUB, I am interested in: ${productName}. Please share the details and price.`);
  });
});

document.querySelector('#contactCta').addEventListener('click', event => {
  event.preventDefault();
  openWhatsApp('Hello ANWAR HUB, I would like to know more about your products and services.');
});

document.querySelector('#footerContact').addEventListener('click', event => {
  event.preventDefault();
  openWhatsApp('Hello ANWAR HUB, I need assistance.');
});

document.querySelector('#searchFocus').addEventListener('click', () => {
  document.querySelector('#products').scrollIntoView({ behavior: 'smooth' });
  window.setTimeout(() => productSearch.focus(), 450);
});

document.querySelector('#year').textContent = new Date().getFullYear();

if (window.lucide) lucide.createIcons();
