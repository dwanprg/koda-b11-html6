const nav = document.querySelector("header nav")

const text = document.createElement("span")
text.setAttribute("class", "top-text")
text.textContent = "Menu"

const hambBtn = document.createElement("button")
hambBtn.setAttribute("type", "button")
hambBtn.setAttribute("class", "hamb")

for (let x = 0; x < 3; x++) {
  const line = document.createElement("span")
  line.setAttribute("class", "bar")
  hambBtn.append(line)
}

const icon = document.createElement("img")
icon.setAttribute("src", "images/x.svg")
icon.setAttribute("alt", "Close Menu")
icon.setAttribute("class", "icon-x")
hambBtn.append(icon)

nav.prepend(text)
nav.append(hambBtn)

hambBtn.addEventListener("click", () => {
  nav.classList.toggle("show-nav")
  hambBtn.classList.toggle("open")
})
