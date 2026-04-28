const toggle = document.getElementById("menu-toggle")
const nav = document.getElementById("nav")

toggle.addEventListener("click", () => {
    nav.classList.toggle("active")
})

const btn = document.getElementById("btn")

btn.addEventListener("click", () => {
    alert("Reservation completed 🎸")
})