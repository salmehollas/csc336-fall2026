
let startButton = document.querySelector("#start-button");
let gameArea = document.querySelector("#game-area");
let questionNumber = document.querySelector("#question-number");
let questionElement = document.querySelector("#question");
let answersElement = document.querySelector("#answers");
let feedback = document.querySelector("#feedback");
let nextButton = document.querySelector("#next-button");
let endArea = document.querySelector("#end-area");
let finalScore = document.querySelector("#final-score");
let scoreForm = document.querySelector("#score-form");
let playerName = document.querySelector("#player-name");
let playAgainButton = document.querySelector("#play-again-button");
let leaderboard = document.querySelector("#leaderboard");

let questions = [];
let currentQuestion = 0;
let score = 0;

// Start a new game and get questions from our server
async function startGame() {
    let response = await fetch("/api/questions");
    questions = await response.json();

    if (!response.ok || questions.length === 0) {
        questionElement.textContent = "Could not load questions. Please try again.";
        gameArea.classList.remove("hidden");
        return;
    }

    currentQuestion = 0;
    score = 0;

    startButton.classList.add("hidden");
    endArea.classList.add("hidden");
    gameArea.classList.remove("hidden");

    showQuestion();
}

// Display one question and its four possible answers
function showQuestion() {
    let question = questions[currentQuestion];

    questionNumber.textContent = "Question " + (currentQuestion + 1) + " of " + questions.length;
    questionElement.innerHTML = question.question;
    feedback.textContent = "";
    nextButton.classList.add("hidden");
    answersElement.innerHTML = "";

    let allAnswers = question.incorrect_answers;
    allAnswers.push(question.correct_answer);

    allAnswers.sort(() => Math.random() - 0.5);

    for (let answer of allAnswers) {
        let answerButton = document.createElement("button");
        answerButton.innerHTML = answer;

        answerButton.addEventListener("click", function () {
            checkAnswer(answer, question.correct_answer);
        });

        answersElement.append(answerButton);
    }
}

// Check whether the selected answer is correct
function checkAnswer(selectedAnswer, correctAnswer) {
    let answerButtons = answersElement.querySelectorAll("button");

    for (let button of answerButtons) {
        button.disabled = true;
    }

    if (selectedAnswer === correctAnswer) {
        score++;
        feedback.textContent = "Correct!";
    } else {
        feedback.textContent = "Incorrect! The correct answer was: " + correctAnswer;
    }

    nextButton.classList.remove("hidden");
}

// Move to the next question or finish the game
function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        endGame();
    }
}

// Show the final score
function endGame() {
    gameArea.classList.add("hidden");
    endArea.classList.remove("hidden");
    finalScore.textContent = "You got " + score + " out of " + questions.length + " questions correct!";
}

// Save the player's name and score
async function saveScore(event) {
    event.preventDefault();

    let response = await fetch("/api/scores", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: playerName.value,
            score: score
        })
    });

    if (response.ok) {
        scoreForm.classList.add("hidden");
        await getLeaderboard();
    } else {
        alert("Could not save your score. Please try again.");
    }
}

// Get scores from MongoDB and show the leaderboard
async function getLeaderboard() {
    let response = await fetch("/api/leaderboard");
    let scores = await response.json();

    leaderboard.innerHTML = "";

    for (let entry of scores) {
        let listItem = document.createElement("li");
        listItem.textContent = entry.name + " - " + entry.score + " points";
        leaderboard.append(listItem);
    }
}

// Connect buttons and form to their functions
startButton.addEventListener("click", startGame);
nextButton.addEventListener("click", nextQuestion);
scoreForm.addEventListener("submit", saveScore);

playAgainButton.addEventListener("click", function () {
    scoreForm.classList.remove("hidden");
    playerName.value = "";
    endArea.classList.add("hidden");
    startButton.classList.remove("hidden");
});

// Load the leaderboard when the page opens
getLeaderboard();
