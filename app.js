const themeSwitch = document.querySelector('.theme-switch');
const darkmode = localStorage.getItem('darkmode')



themeSwitch.addEventListener("click", () => {
    const darkMode = localStorage.getItem('darkmode')

    if(darkMode === "enabled"){
        disableDarkMode();
    } else {
        enableDarkMode();
    }

})

enableDarkMode = () => {
    document.body.classList.add("darkmode")
    localStorage.setItem('darkmode', "enabled")
}

disableDarkMode = () => {
    document.body.classList.remove("darkmode")
    localStorage.setItem("darkmode", null)
}