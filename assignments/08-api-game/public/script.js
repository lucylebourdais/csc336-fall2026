
// Start screen
let start = document.querySelector("#start");
let startBtn = document.querySelector("#startBtn");

// Game screen (hidden until Start is clicked)
let game = document.querySelector("#game");
game.style.display = "none";
let progLine = document.querySelector("#progLine");
let scoreDisplay = document.querySelector("#score");
let question = document.querySelector("#question");
let answers = document.querySelector("#answers");
let feedback = document.querySelector("#feedback");
let nextBtn = document.querySelector("#nextBtn");

// Game-over screen (hidden until the last question is done)
let gameOver = document.querySelector("#gameOver");
gameOver.style.display = "none";
let finalScore = document.querySelector("#finalScore");
let nameInput = document.querySelector("#nameInput");
let saveScore = document.querySelector("#saveScore");

// Leaderboard
let leaderboard = document.querySelector("#leaderboard");
let leaderList = document.querySelector("#leaderList");

// Current game state
let questions = [];     // questions for this round, from GET /questions
let currentIndex = 0;   // position in the questions array
let score = 0;          // correct answers so far

// Render the current question and build a button for each answer choice
function showQuestion(){
    let current = questions[currentIndex];
    // innerHTML reads str as HTML
    // Open Trivia DB sends questions HTML-encoded, so use innerHTMl in case of special characters
    question.innerHTML = current.question;
    answers.innerHTML = "";
    // textContent shows str exactly as written
    // best used for plain text
    feedback.textContent = "";

    // Merge the correct answer in with the wrong ones, then shuffle
    let allAnswers = current.incorrect_answers.concat(current.correct_answer);  // .concat() joins arrays/values into a new array, leaving originals unchanged
    allAnswers.sort(() => Math.random() - 0.5);                                 // Math.random() - 0.5 gives a number between -0.5 and 0.5 (50% chance of being positive or negative)
    allAnswers.forEach(item => {
        let ansBtn = document.createElement("button");
        ansBtn.innerHTML = item;
        ansBtn.addEventListener("click", () => {
            if (item === current.correct_answer) {
                score++;
                scoreDisplay.textContent = score;
                feedback.textContent = "Correct!"
            } else {
                feedback.innerHTML = "Incorrect! The correct answer is: " + current.correct_answer;
            }
            
            // lock answers after one click so questions can only be answered once
            for (const btn of answers.querySelectorAll("button")) {
                btn.disabled = true;
            }
        });
        answers.appendChild(ansBtn);
    });

    // Progress bar shows question number
    progLine.value = currentIndex + 1;
}

// Rebuild the leaderboard list
async function showLeaderboard(){
    let response = await fetch('/leaderboard');
    let data = await response.json();
    let players = data.leaderboard;
    leaderList.innerHTML = "";
    players.forEach((player) => {
        let li = document.createElement("li");
        li.textContent = player.name + ": " + player.score;
        leaderList.appendChild(li);
    });
}

// Advance to the next question, or switch to the game-over screen after the last one.
nextBtn.addEventListener("click", () => {
    currentIndex++;
    if (currentIndex < questions.length) {
        showQuestion();
    } else {
        game.style.display = "none";
        gameOver.style.display = "block";
        finalScore.textContent = "Game Over! Your score is: " + score + "/" + questions.length;
    }
});

// Start a new round: reset state, load fresh questions, switch to the game screen
startBtn.addEventListener("click", async (event) => {
    // reset state
    currentIndex = 0;
    score = 0;
    scoreDisplay.textContent = score;
    progLine.value = 0;

    // load fresh questions
    const response = await fetch('/questions');
    const data = await response.json();
    questions = data.questions;
    showQuestion();

    // switch to game screen
    start.style.display = "none";
    game.style.display = "block";

    // enable saving
    saveScore.disabled = false;
    nameInput.value = "";
});

// Send the name and score to the server, then refresh the leaderboard
saveScore.addEventListener("click", async () => {
    const name = nameInput.value;
    if (name === ""){
        alert("Please enter your name.");
        return;
    }
    // sends playes' name and score to POST /scores route
    await fetch('/scores', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, score })
    });
    await showLeaderboard();
    saveScore.disabled = true;
});

showLeaderboard();  