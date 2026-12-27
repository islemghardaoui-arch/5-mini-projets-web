"use strict";

const choices = ["pierre", "feuille", "ciseaux"];
const playerScoreElement = document.querySelector("#player-score");
const computerScoreElement = document.querySelector("#computer-score");
const roundDetails = document.querySelector("#round-details");
const roundMessage = document.querySelector("#round-message");
const historyList = document.querySelector("#history-list");
const resetButton = document.querySelector("#reset-button");
const choiceButtons = document.querySelectorAll(".choice");

let playerScore = 0;
let computerScore = 0;
let gameIsFinished = false;

function computerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function getRoundResult(player, computer) {
  if (player === computer) return "égalité";
  if (
    (player === "pierre" && computer === "ciseaux") ||
    (player === "feuille" && computer === "pierre") ||
    (player === "ciseaux" && computer === "feuille")
  ) return "gagné";
  return "perdu";
}

function playRound(playerChoice) {
  if (gameIsFinished) return;

  const computer = computerChoice();
  const result = getRoundResult(playerChoice, computer);

  if (result === "gagné") playerScore++;
  if (result === "perdu") computerScore++;

  playerScoreElement.textContent = playerScore;
  computerScoreElement.textContent = computerScore;
  roundDetails.textContent = "Vous : " + playerChoice + " · Ordinateur : " + computer;
  roundMessage.textContent = result === "égalité" ? "Manche à égalité !" : (result === "gagné" ? "Vous gagnez cette manche !" : "L'ordinateur gagne cette manche.");

  const historyItem = document.createElement("li");
  historyItem.textContent = "Vous : " + playerChoice + " / Ordinateur : " + computer + " — " + result;
  historyList.prepend(historyItem);

  if (playerScore === 5 || computerScore === 5) {
    gameIsFinished = true;
    roundMessage.textContent = playerScore === 5 ? "Bravo, vous remportez la partie !" : "L'ordinateur remporte la partie.";
    choiceButtons.forEach(function (button) { button.disabled = true; });
  }
}

choiceButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    playRound(button.dataset.choice);
  });
});

resetButton.addEventListener("click", function () {
  playerScore = 0;
  computerScore = 0;
  gameIsFinished = false;
  playerScoreElement.textContent = "0";
  computerScoreElement.textContent = "0";
  roundDetails.textContent = "Faites votre choix pour commencer.";
  roundMessage.textContent = "Bonne chance !";
  historyList.innerHTML = "";
  choiceButtons.forEach(function (button) { button.disabled = false; });
});
