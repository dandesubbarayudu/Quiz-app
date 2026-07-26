let username = "";
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let answered = false;

let totalScore = 0;
let completedLevels = [];

// Elements
const usernameScreen = document.getElementById("username-screen");
const levelScreen = document.getElementById("level-screen");
const quizContainer = document.getElementById("quiz-container");
const resultScreen = document.getElementById("result-screen");

const usernameInput = document.getElementById("username");
const enterBtn = document.getElementById("enter-btn");
const startLevelBtn = document.getElementById("start-level-btn");
const backToUserBtn = document.getElementById("back-to-user-btn");
const backBtn = document.getElementById("back-btn");

const levelSelect = document.getElementById("level");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const finalScoreEl = document.getElementById("final-score");

// ENTER USERNAME
enterBtn.addEventListener("click", () => {
    if (usernameInput.value.trim() === "") {
        alert("Enter your name");
        return;
    }

    username = usernameInput.value.trim();
    usernameScreen.classList.add("hide");
    levelScreen.classList.remove("hide");
});

// BACK TO USERNAME
backToUserBtn.addEventListener("click", () => {
    levelScreen.classList.add("hide");
    usernameScreen.classList.remove("hide");
});

// START LEVEL
startLevelBtn.addEventListener("click", () => {

    const level = levelSelect.value;
    currentQuestions = questions[level];
    currentIndex = 0;
    score = 0;

    levelScreen.classList.add("hide");
    quizContainer.classList.remove("hide");

    loadQuestion();
});

// LOAD QUESTION
function loadQuestion() {

    answered = false;
    nextBtn.classList.add("hide");
    optionsEl.innerHTML = "";

    const q = currentQuestions[currentIndex];
    questionEl.innerText = q.question;

    q.options.forEach((option, index) => {

        const btn = document.createElement("button");
        btn.innerText = option;
        btn.classList.add("option-btn");

        btn.addEventListener("click", () => selectAnswer(index));

        optionsEl.appendChild(btn);
    });
}

// SELECT ANSWER
function selectAnswer(selectedIndex) {

    if (answered) return;

    answered = true;
    nextBtn.classList.remove("hide");

    const correctIndex = currentQuestions[currentIndex].answer;
    const buttons = document.querySelectorAll(".option-btn");

    buttons.forEach((btn, index) => {

        if (index === correctIndex) {
            btn.style.backgroundColor = "green";
            btn.style.color = "white";
        } 
        else if (index === selectedIndex) {
            btn.style.backgroundColor = "red";
            btn.style.color = "white";
        }

        btn.disabled = true;
    });

    if (selectedIndex === correctIndex) {
        score++;
    }
}

// NEXT QUESTION
nextBtn.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex < currentQuestions.length) {
        loadQuestion();
    } 
    else {

        quizContainer.classList.add("hide");
        resultScreen.classList.remove("hide");

        const level = levelSelect.value;

        if (!completedLevels.includes(level)) {
            completedLevels.push(level);
            totalScore += score;
        }

        if (completedLevels.length === 3) {

            let skillLevel = "";

            if (totalScore >= 25) skillLevel = "🏆 Expert";
            else if (totalScore >= 18) skillLevel = "⭐ Advanced";
            else if (totalScore >= 10) skillLevel = "👍 Intermediate";
            else skillLevel = "📘 Beginner";

            finalScoreEl.innerText =
                `🎉 ${username}, Final Score: ${totalScore} / 30\nSkill Level: ${skillLevel}`;

        } else {

            finalScoreEl.innerText =
                `${username}, Score in this level: ${score} / 10`;
        }
    }
});

// BACK TO LEVELS FROM RESULT
backBtn.addEventListener("click", () => {
    resultScreen.classList.add("hide");
    levelScreen.classList.remove("hide");
});