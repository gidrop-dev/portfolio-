document.addEventListener('DOMContentLoaded', function() {
document.getElementById('home').classList.add('active');
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const target = document.getElementById(targetId);
    if (!target) return;
    document.querySelectorAll('section').forEach(sec => sec.classList.remove('active'));
    target.classList.add('active');
    target.scrollIntoView({ behavior: 'smooth' });
  });
});
});
