let userScore = 0;
let computerScore = 0;
const WIN_LIMIT = 5;
const choices = ["stone", "paper", "scissors"];

// What beats what: key beats value
const beats = {
    stone: "scissors",
    scissors: "paper",
    paper: "stone"
};

// DOM ELEMENTS
const userScoreSpan = document.getElementById("user-score");
const computerScoreSpan = document.getElementById("computer-score");
const resultText = document.getElementById("result-text");
const restartButton = document.getElementById("restart-game");

const moveButtons = choices.map(function (c) {
    return document.getElementById(c);
});

// HELPERS
function getComputerChoice() {
    return choices[Math.floor(Math.random() * choices.length)];
}

function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

function updateScore() {
    userScoreSpan.textContent = userScore;
    computerScoreSpan.textContent = computerScore;
}

// Show one image for "user" or "computer"; pass null to hide all of them
function showChoice(who, choice) {
    choices.forEach(function (c) {
        const img = document.getElementById(`${who}-choice-image-${c}`);
        img.style.display = (c === choice) ? "block" : "none";
    });
}

function setButtonsDisabled(state) {
    moveButtons.forEach(function (btn) {
        btn.disabled = state;
    });
}

function gameOver(message) {
    resultText.textContent = message;
    setButtonsDisabled(true);
}

// PLAY ONE ROUND
function play(userChoice) {
    // Stop if someone already won
    if (userScore >= WIN_LIMIT || computerScore >= WIN_LIMIT) {
        return;
    }

    const computerChoice = getComputerChoice();

    showChoice("user", userChoice);
    showChoice("computer", computerChoice);

    // Draw
    if (userChoice === computerChoice) {
        resultText.textContent = `🤝 Draw! Both chose ${capitalize(userChoice)}.`;
        return;
    }

    const roundText = beats[userChoice] === computerChoice
        ? `${capitalize(userChoice)} beats ${capitalize(computerChoice)}.`
        : `${capitalize(computerChoice)} beats ${capitalize(userChoice)}.`;

    if (beats[userChoice] === computerChoice) {
        userScore++;
        updateScore();
        if (userScore === WIN_LIMIT) {
            gameOver(`🎉 Congratulations! You won the match! (${roundText})`);
        } else {
            resultText.textContent = `✅ You Win! ${roundText}`;
        }
    } else {
        computerScore++;
        updateScore();
        if (computerScore === WIN_LIMIT) {
            gameOver(`😢 Computer wins the match! (${roundText})`);
        } else {
            resultText.textContent = `❌ You Lose! ${roundText}`;
        }
    }
}

// RESTART
function restartGame() {
    userScore = 0;
    computerScore = 0;
    updateScore();

    resultText.textContent = "Choose Stone, Paper or Scissors.";
    setButtonsDisabled(false);

    showChoice("user", null);
    showChoice("computer", null);
}

// EVENT LISTENERS
choices.forEach(function (c) {
    document.getElementById(c).addEventListener("click", function () {
        play(c);
    });
});

restartButton.addEventListener("click", restartGame);

// INITIALIZE
restartGame();