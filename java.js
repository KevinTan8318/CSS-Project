let StartMenu = document.getElementById("StartMenu");
let RoundMenu = document.getElementById("RoundMenu");
let StartButton = document.getElementById("Start-Round");

let currentPosition = 0;
let currentRow = 0;
let currentCol = 0;
let rowFull = false;
let gameStarted = false;

let randomWord = "CANDY";

const boxes = Array.from(document.querySelectorAll(".boxClass"));

StartButton.addEventListener("click", beginMatch);

function beginMatch() {
  StartMenu.style.display = "none";
  RoundMenu.style.display = "block";
  gameStarted = true;
  document.addEventListener("keydown", keyPressed);
}

function keyPressed(keyInfo) {
  if (!gameStarted) return;

  let key = keyInfo.key.toUpperCase();

  if (key === "BACKSPACE") {
    if (currentCol > 0) {
      currentCol -= 1;
      currentPosition -= 1;
      boxes[currentPosition].innerHTML = "";
      rowFull = false;
    }
    return;
  }

  if (key === "ENTER") {
    if (rowFull) {
      colorGuess();
      currentRow += 1;
      currentCol = 0;
      currentPosition = currentRow * 5;
      rowFull = false;
    }
    return;
  }

  if (key.length === 1 && key.match(/[A-Z]/) && currentCol < 5) {
    boxes[currentPosition].innerHTML = key;
    currentPosition += 1;
    currentCol += 1;

    if (currentCol === 5) {
      rowFull = true;
    }
  }
}

function colorGuess() {
  let guess = "";

  for (let i = currentRow * 5; i < currentRow * 5 + 5; i++) {
    guess += boxes[i].innerText;
  }

  let wordArray = randomWord.split("");
  let guessArray = guess.split("");

  for (let i = 0; i < 5; i++) {
    if (guessArray[i] === wordArray[i]) {
      boxes[currentRow * 5 + i].style.background = "green";
      wordArray[i] = null;
      guessArray[i] = null;
    }
  }

  for (let i = 0; i < 5; i++) {
    if (guessArray[i] !== null) {
      let index = wordArray.indexOf(guessArray[i]);

      if (index !== -1) {
        boxes[currentRow * 5 + i].style.background = "gold";
        wordArray[index] = null;
      } else {
        boxes[currentRow * 5 + i].style.background = "black";
      }
    }
  }
}

function initialize() {
  RoundMenu.style.display = "none";
}

initialize();
