let start = document.querySelector("#start");
let startBtn = document.querySelector("#startBtn");

let game = document.querySelector("#game");
game.style.display = "none";
let progLine = document.querySelector("#progLine");
let scoreDisplay = document.querySelector("#score");
let question = document.querySelector("#question");
let answers = document.querySelector("#answers");
let feedback = document.querySelector("#feedback");
let nextBtn = document.querySelector("#nextBtn");

let gameOver = document.querySelector("#gameOver");
gameOver.style.display = "none";
let finalScore = document.querySelector("#finalScore");
let nameInput = document.querySelector("#nameInput");
let saveScore = document.querySelector("#saveScore");

let leaderboard = document.querySelector("#leaderboard");
let leaderList = document.querySelector("#leaderList");

let questions = [];
let currentIndex = 0;
let score = 0;

function showQuestion(){
    let current = questions[currentIndex];
    question.innerHTML = current.question;
    answers.innerHTML = "";
    feedback.textContent = "";

    let allAnswers = current.incorrect_answers.concat(current.correct_answer);
    allAnswers.sort(() => Math.random() - 0.5);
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
            
            for (const btn of answers.querySelectorAll("button")) {
                btn.disabled = true;
            }
        });
        answers.appendChild(ansBtn);
    });

    progLine.value = currentIndex + 1;
}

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

startBtn.addEventListener("click", async (event) => {
    currentIndex = 0;
    score = 0;
    scoreDisplay.textContent = score;
    progLine.value = 0;

    const response = await fetch('/questions');
    const data = await response.json();
    questions = data.questions;
    showQuestion();

    start.style.display = "none";
    game.style.display = "block";
    console.log(questions);

    saveScore.disabled = false;
    nameInput.value = "";
});

saveScore.addEventListener("click", async () => {
    const name = nameInput.value;
    if (name === ""){
        alert("Please enter your name.");
        return;
    }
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