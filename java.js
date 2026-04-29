// Start functions
let StartMenu = document.getElementById("StartMenu");
let RoundMenu = document.getElementById("RoundMenu");
let StartButton = document.getElementById("Start-Round");

StartButton.addEventListener("click", beginMatch);
let currentPosition = 1;
let rowFull = false

let randomWord = "CANDY"

function keyPressed(keyInfo) {

  let key = keyInfo.key;

  if (key == "Enter" && (currentPosition == 6 || currentPosition == 11 || currentPosition == 16 || currentPosition == 21 || currentPosition == 26 || currentPosition == 31) && currentPosition != 31){
    rowFull = false


  } else if (key == "Backspace" && currentPosition > 1 && (currentPosition != 7 || currentPosition != 12 || currentPosition != 17 || currentPosition != 22 || currentPosition != 27)) {

    if (document.getElementById(currentPosition) && (currentPosition == 6 || currentPosition == 12 || currentPosition == 17 || currentPosition == 22 || currentPosition == 27)) 
      return

    currentPosition -= 1;
    rowFull = false
    document.getElementById(currentPosition).innerHTML = "";
  } else if (key.length == 1 && key.match(/[a-z]/i) && rowFull != true){
    document.getElementById(currentPosition).innerHTML = key;
    currentPosition += 1;
    console.log(currentPosition);

    if (currentPosition == 6 || currentPosition == 11 || currentPosition == 16 || currentPosition == 21 || currentPosition == 26 || currentPosition == 31)
      rowFull = true
  }
}

function beginMatch() {
  StartMenu.style.display = "none"; // Hide the start menu after pressing button
  RoundMenu.style.display = "block";

  document.addEventListener("keydown", keyPressed);
}

function initialize() {
  RoundMenu.style.display = "none";
}

initialize();
