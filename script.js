const envelope = document.querySelector(".envelope-wrapper");
const letter = document.querySelector(".letter");
// Añade un evento de click a todo el documento
document.addEventListener("click", (e) => {
  // Verifica si el elemento clickeado (e.target) coincide con alguna de estas clases:
  // .envelope, .tap-right, .tap-left, o .heart
  if (
    e.target.matches(".envelope") ||
    e.target.matches(".tap-right") ||
    e.target.matches(".tap-left") ||
    e.target.matches(".heart")
  ) {
    // Si coincide con alguna de esas clases, alterna (añade/quita) la clase "flap" al sobre
    envelope.classList.toggle("flap");
  }
  // Verifica si el click fue en cualquier elemento hijo del sobre
  else if (e.target.matches(".envelope *")) {
    // Si la carta NO tiene la clase "opened"
    if (!letter.classList.contains("opened")) {
      // Añade la clase "letter-opening" para iniciar la animación de apertura
      letter.classList.add("letter-opening");

      // Después de 500ms (0.5 segundos):
      setTimeout(() => {
        // Quita la clase de animación de apertura
        letter.classList.remove("letter-opening");
        // Añade la clase "opened" para mostrar la carta abierta
        letter.classList.add("opened");
      }, 500);
      // Deshabilita la interacción con el sobre mientras la carta está abierta
      envelope.classList.add("disable-envelope");
    }
    // Si la carta YA está abierta
    else {
      // Añade la clase para animar el cierre de la carta
      letter.classList.add("closing-letter");
      // Vuelve a habilitar la interacción con el sobre
      envelope.classList.remove("disable-envelope");
      // Quita la clase "opened"
      letter.classList.remove("opened");

      // Después de 500ms (0.5 segundos):
      setTimeout(() => {
        // Quita las clases de animación de cierre y opened
        letter.classList.remove("closing-letter");
        letter.classList.remove("opened");
      }, 500);
    }
  }
});

const audio = document.getElementById("audioPlay");
const playBtn = document.querySelector(".play-btn");
const progress = document.querySelector(".progress");
const progressBar = document.querySelector(".progress-bar");
const timeDisplay = document.querySelector(".time");

function togglePlay() {
  if (audio.paused) {
    audio.play();
    playBtn.classList.add("playing");
  } else {
    audio.pause();
    playBtn.classList.remove("playing");
  }
}

audio.addEventListener("timeupdate", () => {
  const percent = (audio.currentTime / audio.duration) * 100;
  progress.style.width = percent + "%";

  const minutes = Math.floor(audio.currentTime / 60);
  const seconds = Math.floor(audio.currentTime % 60)
    .toString()
    .padStart(2, "0");
  timeDisplay.textContent = `${minutes}:${seconds}`;
});

progressBar.addEventListener("click", (e) => {
  const clickPosition = e.offsetX / progressBar.offsetWidth;
  audio.currentTime = clickPosition * audio.duration;
});
// O crear un botón más amigable
document.body.addEventListener(
  "click",
  function () {
    document.getElementById("audioPlay").play();
  },
  { once: true }
); // 'once: true' asegura que el evento solo se ejecute una vez
