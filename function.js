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