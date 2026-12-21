// 1. Auto-update copyright year
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Cute Pink Black / Soft Pink Mode Toggle
const themeBtn = document.getElementById("theme-toggle");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("soft-pink-mode");
  const isSoftPink = document.body.classList.contains("soft-pink-mode");
  themeBtn.textContent = isSoftPink
    ? "Switch to Midnight Black 🖤"
    : "Switch to Soft Pink Mode 🌸";
});

// 3. Floating Cute Hearts Generator
const heartsContainer = document.getElementById("hearts-container");
const cuteIcons = ["💖", "💗", "🌸", "✨", "💕", "🎀"];

function createCuteHeart() {
  const heart = document.createElement("span");
  heart.classList.add("floating-heart");
  heart.textContent = cuteIcons[Math.floor(Math.random() * cuteIcons.length)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 14 + 14 + "px";
  const duration = Math.random() * 4 + 5;
  heart.style.animationDuration = duration + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

// Spawn gentle hearts automatically
setInterval(createCuteHeart, 900);

// Burst of cute hearts when clicking "Send Cute Love" button
const loveBtn = document.getElementById("love-btn");
loveBtn.addEventListener("click", () => {
  for (let i = 0; i < 15; i++) {
    setTimeout(createCuteHeart, i * 80);
  }
});

// 4. Filter Projects by Category
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.getAttribute("data-category");
    projectCards.forEach((card) => {
      if (category === "all" || card.getAttribute("data-category") === category) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// 5. Interactive Contact Form with Heart Burst
const contactForm = document.getElementById("contact-form");
const statusMsg = document.getElementById("form-status");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("sender-name").value.trim();
  statusMsg.textContent = `💖 Thank you, ${name}! Your cute message was sent to Sindhana! 🌸`;
  for (let i = 0; i < 10; i++) {
    setTimeout(createCuteHeart, i * 90);
  }
  contactForm.reset();
});
