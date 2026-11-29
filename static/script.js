const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");
const themeToggle = document.getElementById("themeToggle");
const loveButton = document.getElementById("loveButton");
const loveCount = document.getElementById("loveCount");

surpriseButton?.addEventListener("click", () => {
  surpriseMessage.hidden = false;
  surpriseButton.innerHTML = "هدیه باز شد 💗";
  surpriseButton.disabled = true;
  surpriseButton.setAttribute("aria-expanded", "true");
  surpriseMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });
  burstHearts(12);
});

themeToggle?.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  themeToggle.textContent = dark ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", dark ? "فعال کردن حالت روشن" : "فعال کردن حالت تاریک");
});

let hearts = 0;
const persianDigits = value => String(value).replace(/[0-9]/g, digit => "۰۱۲۳۴۵۶۷۸۹"[digit]);

loveButton?.addEventListener("click", () => {
  hearts += 1;
  loveCount.textContent = "قلب‌های من: " + persianDigits(hearts);
  burstHearts(5);
});

function burstHearts(amount) {
  const symbols = ["♥", "♡", "💗", "✿"];
  for (let i = 0; i < amount; i += 1) {
    const heart = document.createElement("span");
    heart.className = "heart-particle";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = (35 + Math.random() * 30) + "vw";
    heart.style.top = (55 + Math.random() * 20) + "vh";
    heart.style.color = ["#c65c7b", "#e79ab2", "#d9a1b3"][i % 3];
    document.body.appendChild(heart);
    window.setTimeout(() => heart.remove(), 1600);
  }
}
