// Темнтй режим
document.getElementById("contrast").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Голосовий ввід
document.getElementById("mic").addEventListener("click", () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    alert("Ваш браузер не підтримує розпізнання мови.");
    return;
  }
  const recognition = new SpeechRecognition();
  recognition.lang = "uk-UK";
  recognition.start();
  recognition.onresult = (event) => {
    alert("Ви сказали: " + event.results[0][0].transcript);
  };
});

// Переклад (заглушка)
document.getElementById("translate").addEventListener("click", () => {
  alert("Функція перекладу не підкючена");
});

// Озвучка тексту
document.getElementById("tts").addEventListener("click", () => {
  let text = document.querySelector("p").innerText;
  let utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "uk-UK";
  speechSynthesis.speak(utterance);
});

// Збільшити шрифт
document.getElementById("increase-font").addEventListener("click", () => {
  document.body.style.fontSize = (parseInt(getComputedStyle(document.body).fontSize) + 2) + "px";
});

// Зменшити шрифт
document.getElementById("decrease-font").addEventListener("click", () => {
  document.body.style.fontSize = (parseInt(getComputedStyle(document.body).fontSize) - 2) + "px";
});

// Перезагрузка
document.getElementById("reload").addEventListener("click", () => {
  location.reload();
});

// Закрbnb панель
document.getElementById("close").addEventListener("click", () => {
  document.querySelector(".control-panel").style.display = "none";
});

function togglePassword() {
      const password = document.getElementById("password");
      if (password.type === "password") {
        password.type = "text";
      } else {
        password.type = "password";
      }
    }

    // Логіка для кнопки закриття
    document.querySelector(".close-btn").addEventListener("click", () => {
      document.querySelector(".login-box").style.display = "none";
    });