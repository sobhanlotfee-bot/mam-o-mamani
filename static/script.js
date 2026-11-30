const surpriseButton = document.getElementById("surpriseButton");
const giftRecipient = document.getElementById("giftRecipient");
const giftReveal = document.getElementById("giftReveal");
const giftRevealArt = document.getElementById("giftRevealArt");
const giftRevealTitle = document.getElementById("giftRevealTitle");
const giftRevealText = document.getElementById("giftRevealText");
const giftBackButton = document.getElementById("giftBackButton");
const loveButton = document.getElementById("loveButton");
const loveCount = document.getElementById("loveCount");
const themeToggle = document.getElementById("themeToggle");
const giftAudio = document.getElementById("giftAudio");
const audioStatus = document.getElementById("audioStatus");

// Load the song as soon as the page is parsed; wait for an explicit choice before playing.
if (giftAudio) {
  giftAudio.preload = "auto";
  giftAudio.load();
}
const musicConsent = document.getElementById("musicConsent");
const musicYes = document.getElementById("musicYes");
const musicNo = document.getElementById("musicNo");
function closeMusicConsent() {
  if (musicConsent) musicConsent.hidden = true;
}
musicYes?.addEventListener("click", () => {
  if (!giftAudio) {
    closeMusicConsent();
    return;
  }
  // play() is called directly from the user's button click, satisfying browser gesture rules.
  const playback = giftAudio.play();
  if (playback && typeof playback.then === "function") {
    playback.then(() => {
      if (audioStatus) audioStatus.textContent = "آهنگ در حال پخشه 💗";
    }).catch(() => {
      if (audioStatus) audioStatus.textContent = "پخش آهنگ ممکن نشد؛ دوباره روی «آره» بزن.";
    });
  }
  closeMusicConsent();
});
musicNo?.addEventListener("click", closeMusicConsent);
const persianDigits = value => String(value).replace(/[0-9]/g, digit => "۰۱۲۳۴۵۶۷۸۹"[digit]);

surpriseButton?.addEventListener("click", () => {
  if (!giftRecipient || !surpriseButton) return;
  giftRecipient.hidden = false;
  if (giftReveal) giftReveal.hidden = true;
  surpriseButton.textContent = "هدیه‌ات رو انتخاب کن 💗";
  surpriseButton.disabled = true;
  surpriseButton.setAttribute("aria-expanded", "true");
  burstHearts(10);
});

document.querySelectorAll(".recipient-option").forEach(button => {
  button.addEventListener("click", () => {
    const recipient = button.dataset.recipient;
    const isMom = recipient === "mom";
    if (!giftReveal || !giftRevealArt || !giftRevealTitle || !giftRevealText) return;
    giftRecipient.hidden = true;
    giftReveal.hidden = false;
    giftRevealArt.className = "gift-reveal-art " + (isMom ? "gift-for-mom" : "gift-for-mamani");
    const giftImage = document.createElement("img");
    giftImage.src = isMom ? "/static/mom-gift.jpg.png" : "/static/mamani-gift.jpg.jpg";
    giftImage.alt = isMom ? "هدیه‌ی مخصوص مامان" : "هدیه‌ی مخصوص مامانی";
    giftImage.loading = "eager";
    giftRevealArt.replaceChildren(giftImage);
    giftRevealTitle.textContent = isMom ? "هدیه‌ی مخصوص مامان 🌷" : "هدیه‌ی مخصوص مامانی 🦋";
    giftRevealText.textContent = isMom
      ? "این هدیه فقط برای توئه مامان جان؛ با تمام عشق من. 💗"
      : "این هدیه فقط برای توئه مامانی جان؛ با تمام عشق من. 💗";
    burstHearts(16);
  });
});

giftBackButton?.addEventListener("click", () => {
  if (giftReveal) giftReveal.hidden = true;
  if (giftRecipient) giftRecipient.hidden = false;
});

let hearts = 0;
loveButton?.addEventListener("click", () => {
  hearts += 1;
  if (loveCount) loveCount.textContent = "قلب‌های من: " + persianDigits(hearts);
  fullScreenHeartStorm();
});

themeToggle?.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  themeToggle.textContent = dark ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", dark ? "فعال کردن حالت روشن" : "فعال کردن حالت تاریک");
});

// Full-screen heart celebration for the final love button.
function fullScreenHeartStorm() {
  // Keep the effect light on phones: one layer, fewer particles, one DOM insertion.
  document.querySelector(".heart-storm-v2")?.remove();
  const layer = document.createElement("div");
  layer.className = "heart-storm-v2";
  layer.setAttribute("aria-hidden", "true");
  const fragment = document.createDocumentFragment();
  const symbols = ["♥", "♡", "💗", "💖", "💕", "💞"];
  const total = 64;
  for (let i = 0; i < total; i += 1) {
    const heart = document.createElement("span");
    heart.className = "screen-heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = (Math.random() * 100) + "vw";
    heart.style.top = (Math.random() * 100) + "vh";
    heart.style.setProperty("--drift-x", ((Math.random() - .5) * 28) + "vw");
    heart.style.setProperty("--drift-y", (-14 - Math.random() * 34) + "vh");
    heart.style.setProperty("--spin", ((Math.random() - .5) * 540) + "deg");
    heart.style.setProperty("--duration", (2.3 + Math.random() * 1.2) + "s");
    heart.style.animationDelay = (Math.random() * 180) + "ms";
    heart.style.fontSize = (16 + Math.random() * 30) + "px";
    fragment.appendChild(heart);
  }
  layer.appendChild(fragment);
  document.body.appendChild(layer);
  document.body.classList.add("heart-celebration");
  window.setTimeout(() => {
    layer.remove();
    document.body.classList.remove("heart-celebration");
  }, 3900);
}

// Cinematic scene reveals: each section enters gently from above as it comes into view.
function enableCinematicReveals() {
  const targets = document.querySelectorAll(
    ".section-heading > *, .person-card > *, .mother-day-card > *, .letter-card > *, " +
    ".gift-card > *, .fun-card > *, .closing-card > *, .quote-section > *, .mothers-day-note"
  );
  targets.forEach((node, index) => {
    node.classList.add("cinema-reveal");
    node.style.setProperty("--cinema-delay", Math.min(index % 6, 5) * 115 + "ms");
  });
  if (!("IntersectionObserver" in window)) {
    targets.forEach(node => node.classList.add("cinema-visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("cinema-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });
  targets.forEach(node => observer.observe(node));
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", enableCinematicReveals, { once: true });
} else {
  enableCinematicReveals();
}

function burstHearts(amount) {
  const symbols = ["♥", "♡", "💗", "✿"];
  for (let i = 0; i < amount; i += 1) {
    const heart = document.createElement("span");
    heart.className = "heart-particle";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = (15 + Math.random() * 70) + "vw";
    heart.style.top = (55 + Math.random() * 25) + "vh";
    document.body.appendChild(heart);
    window.setTimeout(() => heart.remove(), 1700);
  }
}

// Live local clock and Persian date.
function updateClock() {
  const now = new Date();
  const clock = document.getElementById("liveClock");
  const date = document.getElementById("liveDate");
  if (clock) clock.textContent = new Intl.DateTimeFormat("fa-IR", {hour:"2-digit",minute:"2-digit",second:"2-digit"}).format(now);
  if (date) date.textContent = new Intl.DateTimeFormat("fa-IR", {weekday:"long",year:"numeric",month:"long",day:"numeric"}).format(now);
}
updateClock();
window.setInterval(updateClock, 1000);

// Greeting card: live preview, copy and share.
const greetingInput = document.getElementById("greetingInput");
const greetingPreview = document.getElementById("greetingPreview");
const greetingStatus = document.getElementById("greetingStatus");
greetingInput?.addEventListener("input", () => {
  if (greetingPreview) greetingPreview.textContent = greetingInput.value || "پیامتون اینجا نمایش داده می‌شه...";
});
document.getElementById("copyGreeting")?.addEventListener("click", async () => {
  const ok = await copyText(greetingInput?.value || "");
  if (greetingStatus) greetingStatus.textContent = ok ? "پیامت کپی شد؛ حالا می‌تونی بفرستیش 💗" : "کپی انجام نشد؛ متن رو دستی انتخاب کن.";
});
document.getElementById("shareGreeting")?.addEventListener("click", async () => {
  const message = greetingInput?.value.trim();
  if (!message) {
    if (greetingStatus) greetingStatus.textContent = "اول یه پیام بنویس.";
    return;
  }
  if (navigator.share) {
    try {
      await navigator.share({title:"برای مامان و مامانی", text:message});
      if (greetingStatus) greetingStatus.textContent = "پنجره‌ی فرستادن باز شد 💌";
    } catch (error) {
      if (error?.name !== "AbortError" && greetingStatus) greetingStatus.textContent = "اشتراک‌گذاری در دسترس نبود.";
    }
  } else {
    const ok = await copyText(message);
    if (greetingStatus) greetingStatus.textContent = ok ? "متن کپی شد؛ توی پیام‌رسانت بچسبونش." : "امکان کپی نبود؛ متن رو دستی بردار.";
  }
});

// Local photo preview and a user-triggered download. The image stays on this device.
let currentPhotoUrl = null;
let currentPhotoFile = null;
const photoSaveButton = document.getElementById("savePhoto");
const photoStatus = document.getElementById("photoStatus");
document.getElementById("photoUpload")?.addEventListener("change", event => {
  const file = event.target.files?.[0];
  const frame = document.getElementById("photoFrame");
  if (!file || !frame) return;
  if (!file.type.startsWith("image/")) {
    frame.textContent = "لطفاً یک فایل عکس انتخاب کن.";
    if (photoSaveButton) photoSaveButton.disabled = true;
    if (photoStatus) photoStatus.textContent = "این فایل عکس نیست.";
    return;
  }
  if (currentPhotoUrl) URL.revokeObjectURL(currentPhotoUrl);
  currentPhotoFile = file;
  currentPhotoUrl = URL.createObjectURL(file);
  const photo = document.createElement("img");
  photo.src = currentPhotoUrl;
  photo.alt = "عکس انتخاب‌شده برای قاب یادگاری";
  frame.replaceChildren(photo);
  if (photoSaveButton) photoSaveButton.disabled = false;
  if (photoStatus) photoStatus.textContent = "عکس آماده‌ی ذخیره است.";
});
photoSaveButton?.addEventListener("click", () => {
  if (!currentPhotoFile || !currentPhotoUrl) {
    if (photoStatus) photoStatus.textContent = "اول یک عکس انتخاب کن.";
    return;
  }
  const link = document.createElement("a");
  link.href = currentPhotoUrl;
  const safeName = (currentPhotoFile.name || "memory-photo").replace(/[^\w.-]+/g, "_");
  link.download = safeName.includes(".") ? safeName : safeName + ".jpg";
  document.body.appendChild(link);
  link.click();
  link.remove();
  if (photoStatus) photoStatus.textContent = "درخواست ذخیره‌ی عکس انجام شد؛ اگر گوشی پرسید، ذخیره را تأیید کن. 💗";
});

// Random affectionate notes.
const randomNotes = [
  "مامان و مامانی، خنده‌هاتون قشنگ‌ترین صدای دنیاست. 💗",
  "امیدوارم امروزتون پر از خبرهای خوب و دلِ آروم باشه. 🌷",
  "یه عالمه بوس و عشق برای شما دوتا! 💐",
  "خونه با حضور شما گرم‌تر و قشنگ‌تره. 🏡",
  "آرزو می‌کنم همیشه سلامت و خوشحال باشید. ✨",
  "شما دوتا از قشنگ‌ترین نعمت‌های زندگی منید. 💞"
];
document.getElementById("newRandomNote")?.addEventListener("click", () => {
  const node = document.getElementById("randomNote");
  if (node) node.textContent = randomNotes[Math.floor(Math.random() * randomNotes.length)];
  burstHearts(4);
});

// A keepsake saved only in this browser on this device.
const memoryInput = document.getElementById("memoryInput");
const memoryStatus = document.getElementById("memoryStatus");
try {
  const savedMemory = localStorage.getItem("do-fereshteh-memory");
  if (savedMemory && memoryInput) memoryInput.value = savedMemory;
} catch {}
document.getElementById("saveMemory")?.addEventListener("click", () => {
  const value = memoryInput?.value.trim() || "";
  if (!value) {
    if (memoryStatus) memoryStatus.textContent = "اول یه خاطره یا جمله بنویس.";
    return;
  }
  try {
    localStorage.setItem("do-fereshteh-memory", value);
    if (memoryStatus) memoryStatus.textContent = "یادگاری روی همین گوشی ذخیره شد 💗";
  } catch {
    if (memoryStatus) memoryStatus.textContent = "مرورگر اجازه‌ی ذخیره نداد.";
  }
});
document.getElementById("clearMemory")?.addEventListener("click", () => {
  try {
    localStorage.removeItem("do-fereshteh-memory");
    if (memoryInput) memoryInput.value = "";
    if (memoryStatus) memoryStatus.textContent = "یادگاری پاک شد.";
  } catch {
    if (memoryStatus) memoryStatus.textContent = "پاک کردن انجام نشد.";
  }
});

async function copyText(value) {
  if (!value) return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {}
  const field = document.createElement("textarea");
  field.value = value;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.appendChild(field);
  field.select();
  let success = false;
  try { success = document.execCommand("copy"); } catch {}
  field.remove();
  return success;
}
