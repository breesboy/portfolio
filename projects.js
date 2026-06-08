// Theme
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

document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileNav').classList.toggle('open');
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.08 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Render all projects
const grid = document.getElementById('projectsGrid');

function renderProjects(filter) {
  grid.innerHTML = '';
  const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter);
  filtered.forEach((p, i) => {
    const el = document.createElement('div');
    el.className = 'card proj-card fade-in';
    el.style.transitionDelay = `${i * 0.08}s`;
    el.dataset.category = p.category;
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
    grid.appendChild(el);
    observer.observe(el);
    setTimeout(() => el.classList.add('visible'), 50 + i * 80);
  });
}

renderProjects('all');

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});
