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

const grid = document.getElementById('blogGrid');

posts.forEach((p, i) => {
  const el = document.createElement('div');
  el.className = 'card post-card fade-in';
  el.style.transitionDelay = `${i * 0.08}s`;
  el.innerHTML = `
    <div class="post-meta">
      <span class="post-cat">${p.category}</span>
      <span class="post-meta-sep">·</span>
      <span class="post-read-time"><i class="fa-regular fa-clock"></i> ${p.readTime} min read</span>
    </div>
    <h2>${p.title}</h2>
    <p class="post-excerpt">${p.excerpt}</p>
    <div class="post-footer">
      <span class="post-date">${p.date}</span>
      <a href="post.html?id=${p.id}" class="post-link">Read more <i class="fa-solid fa-arrow-right"></i></a>
    </div>`;
  el.addEventListener('click', () => { window.location.href = `post.html?id=${p.id}`; });
  grid.appendChild(el);
  observer.observe(el);
});
