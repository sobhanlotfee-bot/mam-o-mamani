const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");
const loveButton = document.getElementById("loveButton");
const loveCount = document.getElementById("loveCount");

surpriseButton?.addEventListener("click", () => {
  surpriseMessage.hidden = false;
  surpriseButton.textContent = "هدیه باز شد 💗";
  surpriseButton.disabled = true;
  surpriseButton.setAttribute("aria-expanded", "true");
  surpriseMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });
  burstHearts(12);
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
    document.body.appendChild(heart);
    window.setTimeout(() => heart.remove(), 1600);
  }
}
