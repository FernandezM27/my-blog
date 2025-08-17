// Switch the Toggle theme colour
document.querySelectorAll('[data-bs-theme-value]').forEach(button => {
  button.addEventListener('click', () => {
    const theme = button.getAttribute('data-bs-theme-value');
    document.documentElement.setAttribute('data-bs-theme', theme);

    // Remove check from all buttons
    document.querySelectorAll('[data-bs-theme-value]').forEach(btn => {
      btn.setAttribute('aria-pressed', 'false');
      btn.classList.remove('active');
      const checkIcon = btn.querySelector('.bi.ms-auto');
      if (checkIcon) checkIcon.classList.add('d-none');
    });

    // Add check to the clicked button
    button.setAttribute('aria-pressed', 'true');
    button.classList.add('active');
    const selectedIcon = button.querySelector('.bi.ms-auto');
    if (selectedIcon) selectedIcon.classList.remove('d-none');
  });
});


// Nav active state handler
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
  link.addEventListener('click', function () {
    navLinks.forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});
