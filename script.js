// Set year
document.getElementById('year').textContent = new Date().getFullYear();

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const target = document.querySelector(a.getAttribute('href'));
    if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth',block:'start'}); }
  });
});

// Modal logic for project details
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalClose = document.getElementById('modalClose');

document.querySelectorAll('.project-card .open-details').forEach(btn=>{
  btn.addEventListener('click', e=>{
    const card = btn.closest('.project-card');
    modalImg.src = card.dataset.img || '';
    modalTitle.textContent = card.dataset.title || '';
    modalDesc.textContent = card.dataset.desc || '';
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow='hidden';
  });
});

function closeModal(){
  modal.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
}
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', e=>{ if(e.target===modal) closeModal(); });
document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeModal(); });

// Simple theme toggle (persists to localStorage)
const themeToggle = document.getElementById('themeToggle');
function applyTheme(dark){
  if(dark) document.documentElement.classList.add('dark'); else document.documentElement.classList.remove('dark');
  localStorage.setItem('prefers-dark', dark? '1' : '0');
}
themeToggle.addEventListener('click', ()=>{
  const dark = !document.documentElement.classList.contains('dark');
  applyTheme(dark);
  themeToggle.textContent = dark ? '☀️' : '🌙';
});
// initialize
applyTheme(localStorage.getItem('prefers-dark') === '1');
themeToggle.textContent = document.documentElement.classList.contains('dark') ? '☀️' : '🌙';
