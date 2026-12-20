let themeToggle = document.getElementById('theme-toggle');
themeToggle.textContent = "Dark Mode";

themeToggle.addEventListener("click", ()=>{
    if(themeToggle.textContent == "Dark Mode"){
        themeToggle.textContent = "Light Mode"
        document.body.classList.add("dark-mode");
        themeToggle.classList.remove("light-sweep-4");
    }else{
        themeToggle.textContent = "Dark Mode"
        document.body.classList.remove("dark-mode");
        themeToggle.classList.add("light-sweep-4");
    }
})



function getInfo() {
return {
    name: 'Choem Vannin',
    role: 'Junior Developer',
    education: 'Bachelor of Science in Computer Science & Engineering',
    stack: ['React.js', 'Bootstrap', 'PHP', 'Laravel'],
    openToLearning: true
};
}

console.log(getInfo());




let card1 = document.querySelector('.about-card-1');
let card2 = document.querySelector('.about-card-2');
let card3 = document.querySelector('.about-card-3');

card1.addEventListener('mouseenter', ()=>{
    card2.classList.add('blur');
    card3.classList.add('blur');
})
card1.addEventListener('mouseleave', ()=>{
    card2.classList.remove('blur');
    card3.classList.remove('blur');
})

card2.addEventListener('mouseenter', ()=>{
    card1.classList.add('blur');
    card3.classList.add('blur');
})
card2.addEventListener('mouseleave', ()=>{
    card1.classList.remove('blur');
    card3.classList.remove('blur');
})

card3.addEventListener('mouseenter', ()=>{
    card2.classList.add('blur');
    card1.classList.add('blur');
})
card3.addEventListener('mouseleave', ()=>{
    card2.classList.remove('blur');
    card1.classList.remove('blur');
})