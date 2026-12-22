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

// HERO SECTION CARD
const info = document.querySelector('.info');
const profile = document.querySelector('.profile');
const hero_card = document.querySelector('.hero-card');
info.addEventListener('click', ()=>{
    hero_card.style.transform = 'rotateY(180deg)';
    profile.classList.remove('btn-switch-active');
    info.classList.add('btn-switch-active');
})
profile.addEventListener('click', ()=>{
    hero_card.style.removeProperty('transform');
    info.classList.remove('btn-switch-active');
    profile.classList.add('btn-switch-active');
})

// ABOUT SECTION CARD 
const about_card1 = document.querySelector('.about-card-1');
const about_card2 = document.querySelector('.about-card-2');
const about_card3 = document.querySelector('.about-card-3');

about_card1.addEventListener('mouseenter', ()=>{
    about_card2.classList.add('blur');
    about_card3.classList.add('blur');
})
about_card1.addEventListener('mouseleave', ()=>{
    about_card2.classList.remove('blur');
    about_card3.classList.remove('blur');
})

about_card2.addEventListener('mouseenter', ()=>{
    about_card1.classList.add('blur');
    about_card3.classList.add('blur');
})
about_card2.addEventListener('mouseleave', ()=>{
    about_card1.classList.remove('blur');
    about_card3.classList.remove('blur');
})

about_card3.addEventListener('mouseenter', ()=>{
    about_card2.classList.add('blur');
    about_card1.classList.add('blur');
})
about_card3.addEventListener('mouseleave', ()=>{
    about_card2.classList.remove('blur');
    about_card1.classList.remove('blur');
})
