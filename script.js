const nav = document.querySelector("nav > div > button")
const menu = document.querySelector(".menu")
const bookBtn = document.querySelector(".book-btn")

nav.addEventListener("click", function () {
  if (menu.getAttribute("class").includes("hide")) {
    menu.classList.remove("hide")
    bookBtn.classList.remove("hide")
  } else {
    menu.classList.add("hide")
    bookBtn.classList.add("hide")
  }
})