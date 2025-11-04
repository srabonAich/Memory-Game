var images = [
  "https://images.unsplash.com/photo-1760697387026-fbd754bd7abe?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764",
  "https://images.unsplash.com/photo-1603479439780-e190bed9f313?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=691",
  "https://images.unsplash.com/photo-1760694785894-f9944fb8af99?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764",
  "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=400",
  "https://images.unsplash.com/photo-1760905066153-a2947b3a907e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=686",
  "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400",
  "https://images.unsplash.com/photo-1761851992056-b6fbd322f731?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764",
  "https://images.unsplash.com/photo-1761873177929-74cbff7e5769?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
];

var firstCard = null;
var secondCard = null;
var canFlip = true;
var matches = 0;
var moves = 0;
var seconds = 0;
var timeRunning = false;
var timerInterval;

function startGame() {
  var gameBoard = document.getElementById("gameBoard");
  gameBoard.innerHTML = "";

  var cardImages = images.concat(images);

  cardImages.sort(function () {
    return Math.random() - 0.5;
  });

  for (var i = 0; i < cardImages.length; i++) {
    var card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
                <div class="card-front"><i class="fas fa-heart"></i></div>
                <div class="card-back"><img src="${cardImages[i]}" alt=""></div>`;
    card.onclick = flipCard;
    card.dataset.image = cardImages[i];
    gameBoard.appendChild(card);
  }

  firstCard = null;
  secondCard = null;
  canFlip = true;
  matches = 0;
  moves = 0;
  seconds = 0;
  timeRunning = false;

  updateStats();
  clearInterval(timerInterval);
}

function flipCard() {
  if (!canFlip) return;
  if (this.classList.contains("flipped")) return;
  if (this.classList.contains("matched")) return;
  if (!timeRunning) {
    startTimer();
  }
  this.classList.add("flipped");
  if (firstCard == null) {
    firstCard = this;
  } else {
    secondCard = this;
    canFlip = false;
    moves++;
    updateStats();
    checkMatch();
  }
}

function checkMatch() {
  var match = firstCard.dataset.image == secondCard.dataset.image;

  if (match) {
    setTimeout(function () {
      firstCard.classList.add("matched");
      secondCard.classList.add("matched");
      matches++;
      updateStats();
      resetCards();

      if (matches == 8) {
        endGame();
      }
    }, 500);
  } else {
    setTimeout(function () {
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      resetCards();
    }, 1000);
  }
}

function resetCards() {
  firstCard = null;
  secondCard = null;
  canFlip = true;
}

function startTimer() {
  timeRunning = true;
  timerInterval = setInterval(() => {
    seconds++;
    updateStats();
  }, 1000);
}

function updateStats() {
  document.getElementById("moves").textContent = moves;
  document.getElementById("matches").textContent = matches + "/8";

  var mins = Math.floor(seconds / 60);
  var secs = seconds % 60;
  if (secs < 10) secs = "0" + secs;
  document.getElementById("time").textContent = mins + ":" + secs;
}

function endGame() {
  clearInterval(timerInterval);
  document.getElementById("finalMoves").textContent = moves;
  document.getElementById("finalTime").textContent =
    document.getElementById("time").textContent;
  document.getElementById("winModal").classList.add("show");
}

function newGame() {
  document.getElementById("winModal").classList.remove("show");
  clearInterval(timerInterval);
  startGame();
}
startGame();