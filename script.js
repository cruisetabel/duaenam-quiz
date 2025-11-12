// =========================================================
// PART 1: CONFIGURATION & SETUP
// =========================================================

// *** ANNIVERSARY DATE: January 26th, 2026 @ 00:00:00 ***
// Note: Month is 0-indexed (January=0)
const ANNIVERSARY_DATE = new Date("2026-01-26T00:00:00").getTime(); 


// Quiz Questions Data (Customized for you and your boyfriend!)
const questions = [
    {
        question: "1. What movie did we see on our first cinema date?",
        answers: [
            { text: "Madame Web", correct: true },
            { text: "Venom 3", correct: false },
            { text: "Agak Laen", correct: false },
            { text: "Deadpool and Wolverine", correct: false },
        ]
    },
    {
        question: "2. What was the color of Abel's t-shirt when we first met?",
        answers: [
            { text: "Green", correct: false },
            { text: "Red", correct: false },
            { text: "Blue", correct: false },
            { text: "Black", correct: true },
        ]
    },
    {
        question: "3. What was the item that Raafi bought when we did our first thrift-store date?",
        answers: [
            { text: "Hoodie", correct: false },
            { text: "A t-shirt", correct: false },
            { text: "Jean jacket", correct: true },
            { text: "Shoes", correct: false },
        ]
    },
    {
        question: "4. Where was our second date?",
        answers: [
            { text: "JRNY Coffee", correct: false },
            { text: "CircleK UIN", correct: false },
            { text: "Burjo Borneo", correct: true },
            { text: "Pakuwon Mall", correct: false },
        ]
    },
    {
        question: "5. What did we order on our first date?",
        answers: [
            { text: "Thai Tea", correct: true },
            { text: "Kopi Gula Aren", correct: false },
            { text: "Salted Caramel Coffee", correct: false },
            { text: "Butterscotch Latte", correct: false },
        ]
    },
    {
        question: "6. What is our most-bought dessert?",
        answers: [
            { text: "Es Dawet", correct: false },
            { text: "Donat", correct: false },
            { text: "Martabak Manis", correct: false },
            { text: "Es Doger", correct: true },
        ]
    }
];

// =========================================================
// PART 2: DOM ELEMENTS & GLOBAL VARIABLES
// =========================================================

// --- Homepage/Page Elements ---
const homepageSection = document.getElementById('homepage');
const quizPageSection = document.getElementById('quiz-page');
const startQuizBtn = document.getElementById('start-quiz-btn');

// --- Quiz Elements ---
const questionElement = document.getElementById('question');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultBox = document.getElementById('result-box');

let currentQuestionIndex = 0;
let score = 0;


// =========================================================
// PART 3: COUNTDOWN TIMER LOGIC
// =========================================================

function updateCountdown() {
    const now = new Date().getTime();
    // Calculate the distance (difference) between now and the anniversary date
    const distance = ANNIVERSARY_DATE - now;

    // Time calculations for days, hours, minutes and seconds
    const _MS_PER_DAY = 1000 * 60 * 60 * 24;
    const days = Math.floor(distance / _MS_PER_DAY);
    const hours = Math.floor((distance % _MS_PER_DAY) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Update the HTML elements with the calculated values, padding with '0'
    document.getElementById("days").innerHTML = String(days).padStart(2, '0');
    document.getElementById("hours").innerHTML = String(hours).padStart(2, '0');
    document.getElementById("minutes").innerHTML = String(minutes).padStart(2, '0');
    document.getElementById("seconds").innerHTML = String(seconds).padStart(2, '0');

    // If the countdown is finished
    if (distance < 0) {
        clearInterval(countdownInterval);
        document.getElementById("countdown-timer").innerHTML = "🎉 **It's Today!** Happy Anniversary! 🎉";
        document.getElementById("start-quiz-btn").innerText = "Celebrate with a Quiz!";
    }
}

// Update the countdown every 1 second
const countdownInterval = setInterval(updateCountdown, 1000);
// Call once immediately to prevent a 1-second delay
updateCountdown(); 


// =========================================================
// PART 4: PAGE TRANSITION LOGIC
// =========================================================

startQuizBtn.addEventListener('click', () => {
    // Hide the homepage and show the quiz page
    homepageSection.style.display = 'none';
    quizPageSection.style.display = 'block';
    
    // Start the quiz when the button is clicked
    startQuiz();
});


// =========================================================
// PART 5: QUIZ GAME LOGIC
// =========================================================

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    resultBox.style.display = 'none';
    showQuestion();
}

function showQuestion() {
    // Clear previous answers and hide the next button
    resetState(); 
    
    let currentQuestion = questions[currentQuestionIndex];
    
    // The question text already includes the number (e.g., "1. What movie...")
    questionElement.innerHTML = currentQuestion.question; 

    // Create buttons for each answer
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        
        // Attach the correct status to the button data
        if (answer.correct) {
            button.dataset.correct = "true";
        }
        
        button.addEventListener("click", selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

function resetState() {
    nextButton.style.display = "none";
    // Remove all children buttons from the answer container
    while(answerButtonsElement.firstChild){
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    // Disable all other buttons after selection
    Array.from(answerButtonsElement.children).forEach(button => {
        // Highlight the correct answer even if the user chose wrong
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion(); // Move to the next question
    } else {
        showScore(); // End of quiz
    }
}

function showScore() {
    resetState();
    
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    
    let message = '';
    const percentage = (score / questions.length) * 100;
    
    // Logic for generating the score message
    if (percentage === 100) {
        message = "Perfect Score! 🎉 Our memories are crystal clear! You know me so well. &hearts;";
    } else if (percentage >= 70) {
        message = "Fantastic! You know most of our story. We're a great team!";
    } else if (percentage >= 40) {
        message = "Not bad! Time for a romantic movie night to refresh those memories!";
    } else {
        message = "Uh oh! Maybe it's time for a long chat to re-live our favorite moments. 😉";
    }
    
    resultBox.innerHTML = `<p>${message}</p>`;
    resultBox.style.display = 'block';

    // Change button to let them play again
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

// Event listener for the Next button
nextButton.addEventListener("click", () => {
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    } else {
        // If the quiz is finished, start it over
        startQuiz();
    }
});