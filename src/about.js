const content = document.getElementById("content");

export default function loadAbout() {
  content.innerHTML = "";

  const container = document.createElement("div");
  container.classList.add("about-container");
  content.appendChild(container);

  const box = document.createElement("div");
  box.classList.add("about-box");
  container.appendChild(box);

  const title = document.createElement("h1");
  title.classList.add("about-title");
  title.textContent = "About Us";
  box.appendChild(title);

  const text = document.createElement("p");
  text.classList.add("about-text");
  text.textContent =
    "At The Cafeteria, we bring people together through food inspired by Afghan tradition and crafted with care. Our goal is to create a warm and welcoming space where culture, flavour, and community meet. From classic dishes like Kabuli Pulao and Mantu to freshly prepared drinks and desserts, every item on our menu is made with passion and authenticity.";
  box.appendChild(text);
}