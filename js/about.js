
// ABOUT SECTION CARD 
const about_card1 = document.querySelector('.about-card-1');
const about_card2 = document.querySelector('.about-card-2');
const about_card3 = document.querySelector('.about-card-3');

window.addEventListener('resize', ()=>{
    const screenSize = window.matchMedia('(max-width: 767px)');
    if (screenSize) {
        about_card1.addEventListener('click', ()=>{
            about_card1.classList.remove('blur');
            about_card2.classList.add('blur');
            about_card3.classList.add('blur');
        })

        about_card2.addEventListener('click', ()=>{
            about_card2.classList.remove('blur');
            about_card1.classList.add('blur');
            about_card3.classList.add('blur');
        })

        about_card3.addEventListener('click', ()=>{
            about_card3.classList.remove('blur');
            about_card2.classList.add('blur');
            about_card1.classList.add('blur');
        })
    }
})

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

console.log(window);
