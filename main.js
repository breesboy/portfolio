// ── Theme ──
const saved = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', saved);
const icon = document.querySelector('#themeToggle i');
icon.className = saved === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';

document.getElementById('themeToggle').addEventListener('click', () => {
  const curr = document.documentElement.getAttribute('data-theme');
  const next = curr === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  icon.className = next === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
});

// ── Mobile Nav ──
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileNav').classList.toggle('open');
});

// ── Fade In Observer ──
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ── Active Nav on Scroll ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  navLinks.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === '#' + current) a.classList.add('active');
  });
}, { passive: true });

// ── Render Skills ──
const skillsGrid = document.getElementById('skillsGrid');
skills.forEach((s, i) => {
  const el = document.createElement('div');
  el.className = 'skill-item fade-in';
  el.style.transitionDelay = `${i * 0.07}s`;
  el.innerHTML = `
    <div class="skill-icon"><i class="${s.icon}"></i></div>
    <div class="skill-info">
      <div class="skill-name">${s.name}</div>
      <div class="skill-bar"><div class="skill-fill" data-level="${s.level}"></div></div>
    </div>`;
  skillsGrid.appendChild(el);
  observer.observe(el);
});

// Animate skill bars when visible
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const fill = e.target.querySelector('.skill-fill');
      if (fill) fill.style.width = fill.dataset.level + '%';
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-item').forEach(el => barObserver.observe(el));

// ── Render Featured Projects ──
const featuredGrid = document.getElementById('featuredGrid');
projects.filter(p => p.featured).forEach((p, i) => {
  const el = document.createElement('div');
  el.className = 'card proj-card fade-in';
  el.style.transitionDelay = `${i * 0.1}s`;
  el.innerHTML = `
    <div class="proj-top">
      <div class="proj-icon"><i class="${p.icon}"></i></div>
      <div class="proj-links">
        <a href="${p.github}" title="GitHub"><i class="fa-brands fa-github"></i></a>
        <a href="${p.live}" title="Live"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>
      </div>
    </div>
    <div class="proj-body">
      <h3>${p.title}</h3>
      <p>${p.excerpt}</p>
      <div class="proj-tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
    </div>`;
  featuredGrid.appendChild(el);
  observer.observe(el);
});
