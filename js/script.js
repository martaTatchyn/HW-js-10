// Завдання 1

// Завдання "Таймер інтервалу": Створіть програму, яка виводить повідомлення кожну секунду за допомогою setInterval. Після 5 повідомлень зупиніть виконання інтервалу за допомогою clearInterval.

const messageSpan = document.querySelector(".message");

let timer = 0;

let messageId = setInterval(() => {
  messageSpan.textContent = `${timer}`;

  if (timer === 5) {
    clearInterval(messageId);
  }

  timer = timer + 1;
}, 1000);

// Завдання 2

// Завдання "Анімація елементів": Створіть кілька елементів на сторінці і реалізуйте просту анімацію, змінюючи їх розмір, положення чи стилі через певний інтервал за допомогою setInterval.

const boxColor = document.querySelector(".box-color");
const boxSize = document.querySelector(".box-size");

const colors = ["red", "blue", "yellow"];

let colorNum = 0;

let animationId = setInterval(() => {
  if (colorNum === 3) {
    colorNum = 0;
  }
  boxColor.style.backgroundColor = colors[colorNum];
  colorNum++;

  boxSize.style.width = parseInt(getComputedStyle(boxSize).width) + 50 + "px";

  boxSize.style.height = parseInt(getComputedStyle(boxSize).height) + 50 + "px";

  if (parseInt(getComputedStyle(boxSize).height) >= 250) {
    boxSize.style.width = "50px";
    boxSize.style.height = "50px";
  }
}, 1000);

// Завдання 3

// Завдання "Інтерактивна гра": Створіть просту інтерактивну гру, де гравець має натискати на елементи на сторінці протягом певного інтервалу часу, використовуючи setInterval. Реалізуйте лічильник очок та відслідковуйте кількість натисків гравця.

const totalScore = document.querySelector(".score");
const time = document.querySelector(".time");
const gameBtn = document.querySelector(".game-btn");

let points = 0;

let gameOn = false;

gameBtn.addEventListener("click", () => {
  if (gameOn) {
    points++;
  }
});

let timeLeft = 10;

let gameId = setInterval(() => {
  gameOn = true;
  time.textContent = timeLeft;
  if (timeLeft <= 0) {
    gameOn = false;
    clearInterval(gameId);
    totalScore.textContent = `Your score: ${points}`;
  }
  timeLeft--;
}, 1000);

// Завдання 4

// Завдання "Контроль часу": Створіть програму, яка дозволяє користувачу встановити певний час (у секундах) за допомогою введення з клавіатури. Потім використовуйте setTimeout або setInterval, щоб після встановленого часу вивести повідомлення.

const timeInput = document.querySelector(".given-time-input");
const submitBtn = document.querySelector(".submit-btn");
const timerContainer = document.querySelector(".timer-container");
const newTime = document.querySelector(".timer");

let seconds = null;

submitBtn.addEventListener("click", () => {
  if (timeInput.value !== "" && timeInput.value >= 0 && timeInput.value) {
    seconds = timeInput.value;
    submitBtn.disabled = true;
  }
});

let timerId = setInterval(() => {
  if (seconds !== null || "") {
    newTime.textContent = seconds;
    if (seconds === 0) {
      timerContainer.textContent = "time up";
      clearInterval(timerId);
      submitBtn.disabled = false;
    }
    seconds--;
  }
}, 1000);
