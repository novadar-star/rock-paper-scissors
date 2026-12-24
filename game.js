const WINNING_SCORE = 5;
const CHOICES = ["rock", "paper", "scissors"];
const BEATS = { rock: "scissors", paper: "rock", scissors: "paper" };

const humanScoreEl = document.querySelector("#human-score");
const zombieScoreEl = document.querySelector("#zombie-score");
const humanImage = document.querySelector("#human-image");
const zombieImage = document.querySelector("#zombie-image");
const result = document.querySelector(".result");
const choiceButtons = document.querySelectorAll("[data-choice]");
const againButton = document.querySelector("#again");

let humanScore = 0;
let zombieScore = 0;

function getComputerChoice() {
    return CHOICES[Math.floor(Math.random() * CHOICES.length)];
}

function showPicture(image, name, label) {
    image.src = `./img/${name}.png`;
    image.alt = label;
}

function showScores() {
    humanScoreEl.textContent = humanScore;
    zombieScoreEl.textContent = zombieScore;
}

function playRound(humanChoice, computerChoice) {
    showPicture(humanImage, humanChoice, `Steve picked ${humanChoice}`);
    showPicture(zombieImage, computerChoice, `Zombie picked ${computerChoice}`);

    if (humanChoice === computerChoice) {
        result.textContent = `It's a tie! You both picked ${humanChoice}.`;
    } else if (BEATS[humanChoice] === computerChoice) {
        humanScore++;
        result.textContent = `You won! ${sentence(humanChoice, computerChoice)}`;
    } else {
        zombieScore++;
        result.textContent = `You lost! ${sentence(computerChoice, humanChoice)}`;
    }

    showScores();
    if (humanScore === WINNING_SCORE || zombieScore === WINNING_SCORE) endGame();
}

// "Rock beats scissors", but "Scissors beat paper"
function sentence(winner, loser) {
    const verb = winner === "scissors" ? "beat" : "beats";
    return `${winner[0].toUpperCase()}${winner.slice(1)} ${verb} ${loser}.`;
}

function endGame() {
    const winner = humanScore > zombieScore ? "Steve wins" : "The Zombie wins";
    const high = Math.max(humanScore, zombieScore);
    const low = Math.min(humanScore, zombieScore);
    result.textContent = `${winner} the game, ${high} to ${low}!`;
    choiceButtons.forEach((button) => (button.disabled = true));
    againButton.hidden = false;
    againButton.focus();
}

function resetGame() {
    humanScore = 0;
    zombieScore = 0;
    showScores();
    showPicture(humanImage, "steve", "Steve");
    showPicture(zombieImage, "zombie", "Zombie");
    result.textContent = "Pick your move!";
    choiceButtons.forEach((button) => (button.disabled = false));
    againButton.hidden = true;
}

choiceButtons.forEach((button) =>
    button.addEventListener("click", () => playRound(button.dataset.choice, getComputerChoice())),
);
againButton.addEventListener("click", resetGame);
