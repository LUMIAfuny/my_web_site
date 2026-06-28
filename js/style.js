document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("btn-anim");
  if (btn) {
    btn.addEventListener("click", () => {
      btn.style.backgroundColor = "#32CD32";
      btn.innerText = "Loading...";
      setTimeout(() => {
        btn.innerText = "Products Available 🌾";
        btn.style.backgroundColor = "#FFD700";
      }, 2000);
    });
  }

  const signupForm = document.getElementById("signupForm");
  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Account created successfully!");
    });
  }


  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Message sent successfully!");
    });
  }

  // --- Diaporama de fond ---
const hero = document.querySelector('.hero');
const images = [
  '../image/bg1.png',
  '../image/bg2.png',
  '../image/bg3.png',
  '../image/bg4.png'
];
let i = 0;

function changeImage() {
  hero.style.opacity = 0;
  setTimeout(() => {
    hero.style.backgroundImage = `url(${images[i]})`;
    hero.style.opacity = 1;
    i = (i + 1) % images.length;
  }, 1000); // temps du fondu
}

setInterval(changeImage, 5000);
