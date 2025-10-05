const cells = document.querySelectorAll("[data-cell]");
const statusText = document.getElementById("status");
const resetButton = document.getElementById("reset");

let currentPlayer = "X";
let board = Array(9).fill("");

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

cells.forEach((cell, index) => {
  cell.addEventListener("click", () => handleClick(index));
});

resetButton.addEventListener("click", resetGame);

function handleClick(index) {
  if (board[index] !== "" || checkWinner()) return;

  board[index] = currentPlayer;
  cells[index].textContent = currentPlayer;

  if (checkWinner()) {
    statusText.textContent = `${currentPlayer} Wins! 🎉`;
    highlightWin();
  } else if (board.every(cell => cell !== "")) {
    statusText.textContent = "It's a Draw! 🤝";
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Turn: ${currentPlayer}`;
  }
}

function checkWinner() {
  return winPatterns.some(pattern =>
    pattern.every(index => board[index] === currentPlayer)
  );
}

function highlightWin() {
  winPatterns.forEach(pattern => {
    if (pattern.every(index => board[index] === currentPlayer)) {
      pattern.forEach(index => {
        cells[index].style.backgroundColor = "#16a34a";
        cells[index].style.color = "#fff";
      });
    }
  });
}

function resetGame() {
  board.fill("");
  currentPlayer = "X";
  statusText.textContent = "Turn: X";
  cells.forEach(cell => {
    cell.textContent = "";
    cell.style.backgroundColor = "#1e293b";
    cell.style.color = "#38bdf8";
  });
}
