let interval = null;
let scrollSpeed = 1;
let mirrored = false;
let darkMode = true;

function startScroll() {
  stopScroll();
  interval = setInterval(() => {
    document.getElementById("script").scrollTop += scrollSpeed;
  }, 30);
}

function stopScroll() {
  clearInterval(interval);
}

function toggleMirror() {
  const area = document.getElementById("script");
  mirrored = !mirrored;
  area.classList.toggle("mirrored", mirrored);
}

function toggleTheme() {
  darkMode = !darkMode;
  document.body.classList.toggle("light-mode", !darkMode);
}

function speakText() {
  const text = document.getElementById("script").value;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "pt-BR";
  utterance.rate = 1.0;
  speechSynthesis.speak(utterance);
}
