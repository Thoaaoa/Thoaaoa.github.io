// Navigation: shadow on scroll + mobile menu
const nav = document.querySelector('nav');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 40), {passive: true});
const burger = document.querySelector('.burger');
if (burger) burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});

// Highlight the current page in the menu
const here = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('nav ul a').forEach(a => {
  if (a.getAttribute('href') === here) a.classList.add('active');
});

// Coming from a project card (engineering.html#garmin): open its details
if (location.hash) {
  const target = document.querySelector(location.hash + ' details');
  if (target) target.open = true;
}
document.querySelectorAll('details summary').forEach(s => s.addEventListener('click', () => {
  const d = s.parentElement;
  setTimeout(() => { s.textContent = d.open ? 'Show less' : 'Read more'; }, 0);
}));

// Gentle fade-in of blocks when they scroll into view
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
}), {threshold: 0.12});
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 2) * 110 + 'ms';
  io.observe(el);
});
