import "./style.css"

import loadHome from "./home.js"
import loadMenu from "./menu.js"
import loadAbout from "./about.js"

const home = document.getElementById("home")
const menu = document.getElementById("menu")
const about = document.getElementById("about")



home.addEventListener("click", ()=> {
    loadHome()
})

menu.addEventListener("click", ()=> {
    loadMenu()
})

about.addEventListener("click", ()=> {
    loadAbout()
})



loadHome()


















