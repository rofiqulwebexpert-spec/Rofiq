/* Personal details live here so placeholders can be replaced in one place. */
const portfolioSettings = {
  email: 'your.email@example.com',
  whatsapp: '8801XXXXXXXXX',
  whatsappDisplay: '+880 1XXX-XXXXXX',
  social: {
    linkedin: 'https://linkedin.com',
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    github: 'https://github.com'
  }
};

// Configure the contact links from the values above.
document.querySelectorAll('[data-contact="email"]').forEach(link => {
  link.href = `mailto:${portfolioSettings.email}`;
  link.textContent = portfolioSettings.email;
});
document.querySelectorAll('[data-contact="whatsapp"]').forEach(link => {
  link.href = `https://wa.me/${portfolioSettings.whatsapp}`;
  link.textContent = portfolioSettings.whatsappDisplay;
});
document.querySelectorAll('[data-social]').forEach(link => {
  const url = portfolioSettings.social[link.dataset.social];
  if (url) link.href = url;
});

// Sticky navigation and active section state.
const nav = document.querySelector('.site-nav');
const navLinks = [...document.querySelectorAll('.nav-link')];
const sections = [...document.querySelectorAll('main section[id]')];
const updateNavigation = () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
  let current = 'home';
  sections.forEach(section => {
    if (window.scrollY + 140 >= section.offsetTop) current = section.id;
  });
  navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
};
window.addEventListener('scroll', updateNavigation, { passive: true });
updateNavigation();
document.querySelectorAll('.navbar-collapse .nav-link, .navbar-collapse .nav-cta').forEach(link => {
  link.addEventListener('click', () => {
    const menu = document.querySelector('.navbar-collapse');
    if (menu.classList.contains('show') && window.bootstrap) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});

// Scroll reveal with a no-animation fallback for older browsers.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  revealItems.forEach(item => revealObserver.observe(item));
} else revealItems.forEach(item => item.classList.add('revealed'));

// Typing headline.
const typedElement = document.querySelector('.typed-text');
const phrases = ['Web Developer', 'WordPress Expert', 'Shopify Developer', 'E-commerce Specialist'];
let phraseIndex = 0;
let characterIndex = 0;
let deleting = false;
function typePhrase() {
  const phrase = phrases[phraseIndex];
  characterIndex += deleting ? -1 : 1;
  typedElement.textContent = phrase.slice(0, characterIndex);
  let delay = deleting ? 45 : 90;
  if (!deleting && characterIndex === phrase.length) {
    deleting = true;
    delay = 1450;
  } else if (deleting && characterIndex === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 300;
  }
  window.setTimeout(typePhrase, delay);
}
if (typedElement) typePhrase();

// Filter the portfolio concepts.
const filterButtons = document.querySelectorAll('.filter-btn');
const projectItems = document.querySelectorAll('.project-item');
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.toggle('active', item === button));
  const filter = button.dataset.filter;
  projectItems.forEach(item => {
    const shouldShow = filter === 'all' || item.dataset.category === filter;
    item.classList.toggle('is-hidden', !shouldShow);
    if (shouldShow) item.classList.add('revealed');
  });
}));

// Editable testimonial examples. All wording is explicitly labeled as placeholder.
const testimonials = [
  { text: 'Replace this placeholder with a real client testimonial once you have permission to share it.', name: 'Client Name', role: 'Role · Company', initial: 'C' },
  { text: 'Add an approved quote here describing the client’s experience working with you.', name: 'Client Name', role: 'Role · Company', initial: 'C' },
  { text: 'Use a genuine review here after confirming the client is happy for you to publish it.', name: 'Client Name', role: 'Role · Company', initial: 'C' }
];
let activeTestimonial = 0;
function showTestimonial(index) {
  activeTestimonial = (index + testimonials.length) % testimonials.length;
  const testimonial = testimonials[activeTestimonial];
  document.querySelector('#quoteText').textContent = testimonial.text;
  document.querySelector('#quoteName').textContent = testimonial.name;
  document.querySelector('#quoteRole').textContent = testimonial.role;
  document.querySelector('#quoteAvatar').textContent = testimonial.initial;
  document.querySelectorAll('.quote-dot').forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === activeTestimonial));
}
document.querySelector('#testimonialPrev').addEventListener('click', () => showTestimonial(activeTestimonial - 1));
document.querySelector('#testimonialNext').addEventListener('click', () => showTestimonial(activeTestimonial + 1));
document.querySelectorAll('.quote-dot').forEach(dot => dot.addEventListener('click', () => showTestimonial(Number(dot.dataset.slide))));

// Contact form fallback opens a prefilled message in the visitor's email app.
document.querySelector('#contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const name = data.get('name').trim();
  const email = data.get('email').trim();
  const subject = data.get('subject').trim();
  const message = data.get('message').trim();
  const body = `Name: ${name}\nReply email: ${email}\n\n${message}`;
  document.querySelector('#formStatus').textContent = 'Your email app is opening with the message details.';
  window.location.href = `mailto:${encodeURIComponent(portfolioSettings.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
