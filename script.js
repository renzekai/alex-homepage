const toggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('alex-theme');
if (savedTheme === 'dark') document.body.classList.add('dark');

toggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('alex-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    document.body.classList.remove('menu-open');
  });
});
