
document.querySelectorAll(".plus-btn").forEach(btn => {
    btn.addEventListener("click", function () {
        const card = this.closest(".director-card");
        card.classList.toggle("active");
    });
});


console.log("index.js yuklandi");

function ochMenyu() {
  console.log("ochMenyu chaqirildi");
  document.getElementById("mobileMenu").classList.add("active");
}

function yopMenyu() {
  console.log("yopMenyu chaqirildi");
  document.getElementById("mobileMenu").classList.remove("active");
}

function ochMenyuu() {
  console.log("ochMenyu chaqirildi");
  document.getElementById("mobileMenuu").classList.add("active");
}

function yopMenyuu() {
  console.log("yopMenyu chaqirildi");
  document.getElementById("mobileMenuu").classList.remove("active");
}