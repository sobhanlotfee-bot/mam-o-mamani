const button = document.getElementById("surpriseButton");
const message = document.getElementById("surpriseMessage");

button.addEventListener("click", () => {
  message.hidden = false;
  button.textContent = "سورپرایز باز شد 💗";
  button.disabled = true;
});
