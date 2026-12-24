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