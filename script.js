const nav = document.querySelector("nav > div > button")
const menu = document.querySelector(".menu")
const bookBtn = document.querySelector(".book-btn")

function screenWidth() {
  let width = innerWidth

  if (width < 768) {
    menu.classList.add("hide")
    bookBtn.classList.add("hide")
  } else {
    menu.classList.remove("hide")
    bookBtn.classList.remove("hide")
  }
}

nav.addEventListener("click", function () {
  console.log(menu.getAttribute("class"))
  if (menu.getAttribute("class").includes("hide")) {
    menu.classList.remove("hide")
    bookBtn.classList.remove("hide")
  } else {
    menu.classList.add("hide")
    bookBtn.classList.add("hide")
  }
})

screenWidth()
window.addEventListener("resize", screenWidth)