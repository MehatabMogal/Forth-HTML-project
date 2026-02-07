let userScore = 0;
let computerScore = 0;
let gameOver = false;

// AI logic
function aiChoice(userChoice) {
    const counter = {
        Rock: "Paper",
        Paper: "Scissors",
        Scissors: "Rock"
    };

    // 70% smart, 30% random
    return Math.random() < 0.7
        ? counter[userChoice]
        : ["Rock", "Paper", "Scissors"][Math.floor(Math.random() * 3)];
}

function playGame(userChoice) {
    if (gameOver) return;

    const computerChoice = aiChoice(userChoice);
    let result = "";

    if (userChoice === computerChoice) {
        result = "It's a Tie 😐";
        tieSound?.play();
    }
    else if (
        (userChoice === "Rock" && computerChoice === "Scissors") ||
        (userChoice === "Paper" && computerChoice === "Rock") ||
        (userChoice === "Scissors" && computerChoice === "Paper")
    ) {
        result = "You Win 🎉";
        userScore++;
        winSound?.play();
        navigator.vibrate?.(200);
    }
    else {
        result = "You Lose 😢";
        computerScore++;
        loseSound?.play();
    }

    document.getElementById("result").innerHTML = `
        You: <b>${userChoice}</b><br>
        AI: <b>${computerChoice}</b><br><br>
        ${result}
    `;

    document.getElementById("userScore").textContent = userScore;
    document.getElementById("computerScore").textContent = computerScore;

    checkWinner();
}

function checkWinner() {
    if (userScore === 5 || computerScore === 5) {
        gameOver = true;
        document.getElementById("popup").style.display = "flex";

        document.getElementById("winnerText").textContent =
            userScore === 5 ? "🏆 YOU WON THE MATCH!" : "💀 AI WON THE MATCH!";
    }
}

function resetGame() {
    userScore = 0;
    computerScore = 0;
    gameOver = false;

    document.getElementById("result").innerHTML = "";
    document.getElementById("userScore").textContent = 0;
    document.getElementById("computerScore").textContent = 0;
    document.getElementById("popup").style.display = "none";
}

// Laptop keyboard support
document.addEventListener("keydown", e => {
    if (e.key.toLowerCase() === "r") playGame("Rock");
    if (e.key.toLowerCase() === "p") playGame("Paper");
    if (e.key.toLowerCase() === "s") playGame("Scissors");
});
