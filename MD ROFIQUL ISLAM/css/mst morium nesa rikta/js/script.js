// Update these values with the real contact details and profile URLs.
const profile = {
  email: 'hello@example.com',
  whatsapp: '8801000000000',
  facebook: '#',
  linkedin: '#',
  instagram: '#',
  youtube: '#'
};
document.querySelectorAll('[data-edit]').forEach((link) => {
  const key = link.dataset.edit;
  if (!profile[key]) return;
  link.href = key === 'email' ? `mailto:${profile.email}` : key === 'whatsapp' ? `https://wa.me/${profile.whatsapp}` : profile[key];
  if (key === 'email') {
    const textNode = [...link.childNodes].find((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
    if (textNode) textNode.textContent = ` ${profile.email}`;
  }
});

const form = document.getElementById('contactForm');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  const subject = encodeURIComponent(fields.get('subject'));
  const body = encodeURIComponent(`Name: ${fields.get('name')}\nEmail: ${fields.get('email')}\n\n${fields.get('message')}`);
  window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    if (entry.target.classList.contains('skill')) {
      entry.target.querySelector('.skill-track span').style.width = `${entry.target.dataset.level}%`;
    }
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.18 });
document.querySelectorAll('.section-heading,.about-photo,.about-copy,.service-card,.skill,.project-card,.why-list>div,.process-grid article,.testimonial-placeholder,.contact-panel').forEach((element) => {
  element.classList.add('reveal');
  revealObserver.observe(element);
});

const nav = document.getElementById('mainNav');
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  if (window.bootstrap && nav.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(nav).hide();
}));
if (window.lucide) lucide.createIcons();
