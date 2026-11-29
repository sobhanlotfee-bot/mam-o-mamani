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


// Twenty little surprises in the magic corner
const pick = items => items[Math.floor(Math.random() * items.length)];
const setMagicText = (id, value) => {
  const node = document.getElementById(id);
  if (node) node.textContent = value;
};
const magicMessages = [
  "بودنتون قشنگ‌ترین اتفاق دنیاست. 💗",
  "امیدوارم امروزتون پر از لبخند و آرامش باشه.",
  "هیچ گلی مثل مهربونی شما عطر نداره. 🌷",
  "دنیا به داشتن شما دو نفر قشنگ‌تره.",
  "از ته قلبم آرزو می‌کنم همیشه شاد باشید. 💐"
];
let magicLoveCount = 0;
document.querySelector(".magic-grid")?.addEventListener("click", async event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  const flowers = ["🌷 لاله؛ نشانه‌ی عشق","🌼 آفتابگردان؛ نشانه‌ی شادی","🌹 رز؛ نشانه‌ی محبت","🌸 شکوفه؛ نشانه‌ی امید"];
  const moods = ["امروز روز لبخند شماست!","یه اتفاق خوب در راه دلتونه.","آرامش مثل نسیم مهمون قلبتون باشه.","امروز رو با یه لبخند شروع کنید."];
  const compliments = ["قلب مهربونتون از هر گنجی باارزش‌تره.","لبخند شما خونه رو روشن می‌کنه.","شما تعریف واقعی مهربونی هستید.","بودنتون یه نعمت بزرگه."];
  const colors = ["صورتی؛ رنگ محبت 💗","طلایی؛ رنگ آفتاب ☀️","یاسی؛ رنگ آرامش 💜","سبز؛ رنگ امید 🌿"];
  const wishes = ["سلامتی و دلِ خوش برای هر دوتون.","روزهایی پر از خنده و خبرهای خوب.","سفره‌تون همیشه پر برکت و دلتون آروم.","هر آرزوی قشنگی دارید برآورده بشه."];
  switch (action) {
    case "message": setMagicText("magicMessage", pick(magicMessages)); break;
    case "flower": setMagicText("flowerResult", pick(flowers)); break;
    case "mood": setMagicText("moodResult", pick(moods)); break;
    case "compliment": setMagicText("complimentResult", pick(compliments)); break;
    case "color": setMagicText("colorResult", pick(colors)); break;
    case "wish": setMagicText("wishResult", pick(wishes)); break;
    case "rain": burstHearts(35); button.closest(".magic-card")?.querySelector(".magic-result")?.replaceChildren(document.createTextNode("یه عالمه قلب برای شما دوتا! 💗")); break;
    case "party":
      document.body.classList.remove("party-flash");
      void document.body.offsetWidth;
      document.body.classList.add("party-flash");
      burstHearts(45);
      button.closest(".magic-card")?.querySelector(".magic-result")?.replaceChildren(document.createTextNode("هورااا! جشنِ مامان و مامانیه! 🎉"));
      break;
    case "clock":
      setMagicText("clockResult", new Intl.DateTimeFormat("fa-IR", {hour:"2-digit",minute:"2-digit"}).format(new Date()) + "؛ وقت دوست داشتنه!");
      break;
    case "date":
      setMagicText("dateResult", new Intl.DateTimeFormat("fa-IR", {weekday:"long",year:"numeric",month:"long",day:"numeric"}).format(new Date()));
      break;
    case "note": {
      const note = document.getElementById("noteInput")?.value.trim();
      setMagicText("noteResult", note ? "یادداشت قشنگتون: «" + note + "» 💌" : "اول یه جمله‌ی کوتاه بنویسید.");
      break;
    }
    case "copy": {
      const copied = await copyText("مامان و مامانی عزیزم، خیلی دوستتون دارم؛ ممنون که دنیام رو قشنگ‌تر می‌کنید. 💗");
      button.textContent = copied ? "کپی شد ✓" : "متن رو انتخاب و کپی کنید";
      setMagicText("magicMessage", copied ? "پیام قشنگتون کپی شد؛ هر جا خواستید بفرستیدش! 💌" : "مرورگر اجازه‌ی کپی نداد؛ پیام هدیه رو می‌تونید دستی انتخاب کنید.");
      break;
    }
    case "print": window.print(); break;
    case "share": {
      if (navigator.share) {
        try {
          await navigator.share({title:"دو فرشته‌ی من",text:"یه هدیه‌ی پر از عشق برای مامان و مامانی",url:location.href});
          button.textContent = "فرستاده شد ✓";
        } catch (error) {
          if (error?.name !== "AbortError") setMagicText("magicMessage", "اشتراک‌گذاری انجام نشد؛ می‌تونید آدرس سایت رو از نوار مرورگر کپی کنید.");
        }
      } else {
        const copied = await copyText(location.href);
        button.textContent = copied ? "لینک کپی شد ✓" : "لینک سایت رو از نوار مرورگر کپی کنید";
        setMagicText("magicMessage", copied ? "لینک سایت کپی شد؛ بفرستیدش برای هر کی دوست دارید. 💗" : location.href);
      }
      break;
    }
    case "top": window.scrollTo({top:0,behavior:"smooth"}); break;
    case "calm":
      document.body.classList.toggle("calm-mode");
      button.textContent = document.body.classList.contains("calm-mode") ? "پایان آرامش" : "آرامش روشن/خاموش";
      break;
    case "dice": setMagicText("diceResult", "عدد شانس شما: " + persianDigits(1 + Math.floor(Math.random()*6)) + " 🎲"); break;
    case "quiz": setMagicText("quizResult", "فقط دو نفر! مامان و مامانی فاطمه‌ی خودم. 💞"); break;
    case "star": setMagicText("starResult", "🌟 ستاره‌ی آرزوتون روشن شد؛ همیشه بدرخشید!"); burstHearts(8); break;
    case "count":
      magicLoveCount++;
      setMagicText("countResult", "عشق: " + persianDigits(magicLoveCount) + " و هر روز بیشتر! 💗");
      break;
  }
});


async function copyText(value) {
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
  field.style.pointerEvents = "none";
  document.body.appendChild(field);
  field.select();
  field.setSelectionRange(0, field.value.length);
  let success = false;
  try { success = document.execCommand("copy"); } catch {}
  field.remove();
  return success;
}
