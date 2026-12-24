const menuBtn = document.getElementById('btn-menu');
const menuIcon = '<i class="fa-solid fa-bars"></i>';
const xIcon = '<i class="fa-solid fa-xmark"></i>';

function setOpenMenuIcon(){
    const isOpen = menuBtn.classList.contains('isOpen');
    menuBtn.innerHTML = isOpen ? xIcon : menuIcon;
}
setOpenMenuIcon();

menuBtn.addEventListener('click', ()=>{
    menuBtn.classList.toggle('isOpen');
    setOpenMenuIcon();
    handleMenu()
})

function handleMenu(){
    const isOpen = menuBtn.classList.contains('isOpen');
    const mainTitle = document.getElementById('main-title');
    const navList = document.querySelector('.nav-list');
    if(isOpen){
        mainTitle.style.display = 'none';
        navList.style.display = 'block';
    }else{
        mainTitle.style.display = 'block';
        navList.style.display = 'none';
    }
}
