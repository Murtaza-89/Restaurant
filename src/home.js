const content = document.getElementById("content");

import bolani from "./images/Bolani.webp"
import kabuli from "./images/KabuliPulao.avif"
import mantu from "./images/Mantu.webp"

export default function loadHome() {
  content.innerHTML = 
  `<div class="bg-img">
      <h1 class="title">The Cafeteria</h1>
      <h2 class="subTitle">Where culture meets flavour</h2>
      <p class="text">
        Bringing people together through food inspired by tradition<br>
        and crafted with care.
      </p>
      <div class="button-container">
        <button class="button" id="order">Order now</button>
        <button class="button" id="about">Learn more</button>
      </div>
    </div>
    <h1 class="our-signature-dishes">Our signature dishes</h1>
  `;
  const container = document.createElement("div")
  content.appendChild(container)
  container.classList.add("dish-container")
  
  
  function DishTiles(name, description, image) {
    const tile = document.createElement("div")
    const pic = document.createElement("img")
    const dishTitle = document.createElement("p")
    const dishDescriptionContainer = document.createElement("div")
    const dishDescription = document.createElement("p")

    container.appendChild(tile)
    tile.appendChild(pic)
    tile.appendChild(dishTitle)
    tile.appendChild(dishDescriptionContainer)
    dishDescriptionContainer.appendChild(dishDescription)

    tile.classList.add("dish-tile")
    pic.classList.add("dish-pic")
    dishTitle.classList.add("dish-title")
    dishDescriptionContainer.classList.add("dish-description-container")
    dishDescription.classList.add("dish-description")

    pic.src = image
    dishTitle.textContent = name
    dishDescription.innerHTML = description
  }



  DishTiles("Kabuli Pulao", "A fragrant Afghan classic made with tender slow-cooked lamb, perfectly seasoned basmati rice, sweet caramelized carrots, and plump raisins — delicately spiced to create a rich, balanced flavor in every bite", kabuli)
  DishTiles("Mantu", "Delicate steamed dumplings filled with seasoned ground beef and onions, topped with creamy yogurt sauce and rich tomato lentil sauce — a comforting dish bursting with authentic flavor.", mantu)
  DishTiles("Bolani", "Crispy golden flatbread stuffed with seasoned potatoes and fresh herbs, pan-fried to perfection and served with a side of cool yogurt sauce — simple, comforting, and full of flavor.", bolani)
  DishTiles("Mantu", "Delicate steamed dumplings filled with seasoned ground beef and onions, topped with creamy yogurt sauce and rich tomato lentil sauce — a comforting dish bursting with authentic flavor.", mantu)

}


