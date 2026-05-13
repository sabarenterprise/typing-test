const quotes = [
    "Belajar Coding Sangat Bermanfaat Untuk Melatih Logika Kita.",
    "Coding adalah seni memecahkan masalah dengan logika dan kreativitas.",
    "Setiap bug adalah peluang untuk belajar sesuatu yang baru.",
    "Programmer hebat tidak hanya menulis kode, tapi juga membaca kode dengan baik.",
    "Debugging adalah proses menemukan kesalahan dan memahami logika program.",
    "Bahasa pemrograman hanyalah alat, logika adalah kunci utamanya.",
    "Clean code mencerminkan cara berpikir yang rapi.",
    "Jangan takut error, karena dari situlah kita berkembang.",
    "Teknologi terus berubah, tapi konsep dasar akan selalu relevan.",
    "Menjadi developer berarti siap untuk terus belajar seumur hidup.",
    "Kode yang baik adalah kode yang mudah dibaca dan dipahami.",
    "Algoritma yang efisien membuat program berjalan lebih cepat dan optimal.",
    "Version control membantu kita mengelola perubahan dengan lebih aman.",
    "Framework mempermudah pekerjaan, tapi memahami dasarnya jauh lebih penting.",
    "Software development adalah kombinasi antara logika, kreativitas, dan kolaborasi."
];

const quoteEl = document.getElementById("quote");
const inputEl = document.getElementById("input");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");

let startTime;
let timeInterval;

function getRandomQuote() {
    return quotes[Math.floor(Math.random() * quotes.length)];
}

function renderQuote() {
    const quote = getRandomQuote();
    quoteEl.innerHTML = "";

    quote.split("").forEach(char => {
      const span = document.createElement("span");
      span.innerText = char;
      quoteEl.appendChild(span);
  });
}

function startTimer() {
    startTime = new Date();
    timerInterval = setInterval(() => {
      const currentTime = Math.floor((new Date() - startTime) / 1000);
      timeEl.innerText = currentTime;
    }, 1000);
}

function calculateWPM() {
    const time = (new Date() - startTime) / 60000; // menit
    const words = inputEl.value.length / 5;
    return Math.round(words / time);
}

inputEl.addEventListener("input", () => {
    const quoteSpans = quoteEl.querySelectorAll("span");
    const inputText = inputEl.value.split("");

    let correct = true;

    quoteSpans.forEach((span, index) => {
      const char = inputText[index];

      if (char == null) {
        span.classList.remove("correct", "incorrect");
        correct = false;
      } else if (char === span.innerText) {
        span.classList.add("correct");
        span.classList.remove("incorrect");
      } else {
        span.classList.add("incorrect");
        span.classList.remove("correct");
        correct = false;
      }
    });

    if (correct) {
      clearInterval(timerInterval);
      wpmEl.innerText = calculateWPM();
    }
  });

function startGame(){
    renderQuote();
    inputEl.value = "";
    timeEl.innerText = 0;
    wpmEl.innerText = 0;
    clearInterval(timeInterval);
    startTimer();
}

startGame();