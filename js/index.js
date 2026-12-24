const themeToggle = document.getElementById('theme-toggle');
const sunIcon = '<i class="fa-regular fa-sun"></i>';
const moonIcon = '<i class="fa-regular fa-moon"></i>';

function setThemeIcon() {
  const isDark = document.body.classList.contains('dark-mode');
  themeToggle.innerHTML = isDark ? sunIcon : moonIcon;
}
setThemeIcon();

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  themeToggle.classList.toggle('light-sweep-4');
  setThemeIcon();
});
