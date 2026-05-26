const timerText = document.querySelector("h1");
const startButton = document.getElementById("startButton");
const body = document.body;
const listEl = document.getElementById("listEl");

let time = 0;
let timerId;

function toggleTimer() {
  clearInterval(timerId);
  body.classList.toggle("darkMode");

  if (timerId) {
    timerId = null;
    startButton.textContent = "Start";
  } else {
    timerId = setInterval(() => {
      time += 10;
      timerText.textContent = formatTime();
    }, 10);
    startButton.textContent = "Stop";
  }
}

function saveLapTime() {
  const listItem = document.createElement("li");
  if (listEl.childElementCount % 2 === 0)
    listItem.classList.add("lapStyleChange");

  listEl.appendChild(listItem);
  listItem.textContent = formatTime();
}

function resetTimer() {
  listEl.replaceChildren();
  clearInterval(timerId);
  body.classList.remove("darkMode");
  timerId = null;
  time = 0;
  timerText.textContent = formatTime();
  startButton.textContent = "Start";
}

function formatTime() {
  const hours = Math.floor(time / 3600000);
  const minutes = Math.floor((time % 3600000) / 60000);
  const seconds = Math.floor((time % 60000) / 1000);
  const centiseconds = Math.floor(time % 1000) / 10;

  const p = (n) => n.toString().padStart(2, "0");

  return `${p(hours)}:${p(minutes)}:${p(seconds)},${p(centiseconds)}`;
}
