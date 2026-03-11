const content = document.getElementById("content");

import bolani from "./images/Bolani.webp"
import kabuli from "./images/KabuliPulao.avif"
import mantu from "./images/Mantu.webp"



export default function loadMenu() {
    content.innerHTML = ""

    const container = document.createElement("div")
    content.appendChild(container)
    container.classList.add("dish-container")
    
    function DishTiles(name, image) {
    const tile = document.createElement("div")
    const pic = document.createElement("img")
    const dishTitle = document.createElement("p")
    const buyButton = document.createElement("button")


    container.appendChild(tile)
    tile.appendChild(pic)
    tile.appendChild(dishTitle)
    tile.appendChild(buyButton)

    tile.classList.add("menu-tile")
    pic.classList.add("menu-pic")
    dishTitle.classList.add("dish-title")
    buyButton.classList.add("buy-button")

    pic.src = image
    dishTitle.textContent = name
    buyButton.innerHTML = "Order"
  }

  DishTiles("Bolani", bolani)
  DishTiles("Bolani", bolani)
  DishTiles("Bolani", bolani)
  DishTiles("Bolani", bolani)
  DishTiles("Bolani", bolani)
  DishTiles("Bolani", bolani)
  DishTiles("Bolani", bolani)
  DishTiles("Bolani", bolani)
  DishTiles("Bolani", bolani)
  DishTiles("Bolani", bolani)
  DishTiles("Bolani", bolani)

}








