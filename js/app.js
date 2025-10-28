//Questions, Choices, and Answers Data stores in array of objects
let quizData = [
  {
    question: "What is the main principle in Kaizen?",
    choices: [
      "Achieving perfection",
      "Big changes all at once",
      "Small, consistent improvements over time",
      "Looking for quick results",
    ],
    correct: "Small, consistent improvements over time",
  },
  {
    question: "What habits does Kaizen want to build in terms of health?",
    choices: [
      "Extreme diets for faster results",
      "Tracking habits daily like steps, calories, protein, workouts, and sleep",
      "Focusing on the scale and daily weight",
      "Working out daily with minimal rest",
    ],
    correct:
      "Tracking habits daily like steps, calories, protein, workouts, and sleep",
  },
  {
    question: "What is the effect of strength training for women?",
    choices: [
      "It makes them big and bulky",
      "It is dangerous for women as it causes injuries and joint degeneration",
      "Muscles turn to fat when you stop lifting weights",
      "It helps build lean muscle, strengthen bones, and improve metabolism",
    ],
    correct:
      "It helps build lean muscle, strengthen bones, and improve metabolism",
  },
  {
    question:
      "What are some negative effects of consuming too much sugar over time?",
    choices: [
      "Energy crashes, increased fat storage, and dopamine-driven cravings",
      "Stable energy levels, better focus, and reduced appetite",
      "Reduced risk of insulin resistance and inflammation",
      "Improved metabolism and stronger bones",
    ],
    correct:
      "Energy crashes, increased fat storage, and dopamine-driven cravings",
  },
  {
    question: "What happens to the body during intermittent fasting?",
    choices: [
      "It allows eating unlimited calories during eating window",
      "It helps improve insulin sensitivity, fat burning, and mental focus",
      "It guarantees rapid weight loss with no lifestyle changes",
      "It completely shuts down metabolism and causes muscle loss",
    ],
    correct:
      "It helps improve insulin sensitivity, fat burning, and mental focus",
  },
  {
    question:
      "What is the proper way to maintain a calorie deficit for healthy weight loss?",
    choices: [
      "Eat as little as possible and skip all meals",
      "Cut out all carbs and fats completely",
      "Depend only on detox drinks and fasting for quick results",
      "Reduce calories moderately while maintaining enough protein and exercise",
    ],
    correct:
      "Reduce calories moderately while maintaining enough protein and exercise",
  },
  {
    question:
      "Which of the following is a key benefit of including carbohydrates in a balanced diet, especially for women?",
    choices: [
      "They prevent all fat gain",
      "They should always be completely eliminated",
      "They provide energy for brain function and hormone balance",
      "They are only needed during exercise days",
    ],
    correct:
      "They provide energy for brain function and hormone balance",
  },
  {
    question: "Dietary fiber is important in the diet because?",
    choices: [
      "It builds muscle directly",
      "Raises blood sugar quickly",
      "Improves digestion and supports heart health",
      "Increases calorie absorption",
    ],
    correct: "Improves digestion and supports heart health",
  },
  {
    question: "Why is sleep important for overall health and recovery?",
    choices: [
      "It is not important if you exercise and eat well",
      "Sleep only affects mood, not physical recovery",
      "Getting less sleep helps you burn more calories and lose weight faster",
      "It allows the body to repair muscles, regulate hormones, and restore energy",
    ],
    correct:
      "It allows the body to repair muscles, regulate hormones, and restore energy",
  },
  {
    question:
      "Why can focusing on daily steps be an effective form of cardio compared to frequent HIIT workouts?",
    choices: [
      "You should always do intense cardio workouts, such as running, for effective fat burning",
      "Consistent daily steps is enough to burns calories consistently without causing fatigue or interfering with recovery",
      "Doing long, extreme cardio sessions every day guarantees faster results",
      "Cardio replaces the need for strength training entirely",
    ],
    correct:
      "Consistent daily steps is enough to burns calories consistently without causing fatigue or interfering with recovery",
  },
];

// Select DOM elements from HTML
const quizContainer = document.querySelector(".quiz-container");
const question = document.querySelector(".quiz-container .question");
const choices = document.querySelector(".quiz-container .choices");
const nextButton = document.querySelector(".quiz-container .next-button");
const quizResult = document.querySelector(".quiz-result");
const startButtonContainer = document.querySelector(".start-button-container");
const startButton = document.querySelector(".start-button-container .start-button");
const progress = document.querySelector(".quiz-container .progress");
const scoreDisplay = document.querySelector(".quiz-container .score");
const thisQuizData = [...quizData];
const MAX_QUESTIONS = quizData.length;

// Track current question, score, and timer interval
let questionNumber = 0;
let score = 0;
let timerInterval;

// Shuffle array to randomize questions
const shuffleArray = (array) => {
  return array.slice().sort(() => Math.random() - 0.5);
};

// Randomize questions at quiz start
quizData = shuffleArray(quizData);

// Remove saved answers from previous attempts (using localStorage)
const resetLocalStorage = () => {
  for (i = 0; i < MAX_QUESTIONS; i++) {
    localStorage.removeItem(`userAnswer_${i}`);
  }
};
resetLocalStorage();

// Function to check user’s answer and give feedback depending on correct or wrong answer
const checkAnswer = (e) => {
  let userAnswer = e.target.textContent;
  const feedback = document.createElement("div");
  feedback.classList.add("feedback");

  if (userAnswer === quizData[questionNumber].correct) {
    score++;
    e.target.classList.add("correct");
    feedback.textContent = "Correct";
    feedback.style.color = "#0d700d";
  } 
  else {
    e.target.classList.add("incorrect");
    feedback.textContent = "Wrong";
    feedback.style.color = "#75121f";
  }

  choices.appendChild(feedback); // Display feedback message below choices
  localStorage.setItem(`userAnswer_${questionNumber}`, userAnswer); // Save user answer in localStorage

  // Disable choice buttons after clicking an answer
  let allChoices = document.querySelectorAll(".quiz-container .choice");
  allChoices.forEach((o) => {
    o.classList.add("disable");
  });

  // Update score counter in real-time
  scoreDisplay.textContent = `Score: ${score} point${score === 1 ? '' : 's'}`;
};

// Function to create and display each question
const createQuestion = () => {
  clearInterval(timerInterval); //reset timer

  let secondsLeft = 10; //sets question time
  const timerDisplay = document.querySelector(".quiz-container .timer");
  timerDisplay.textContent = `Time Left: 10 seconds`; 

  //countdown timer
  timerInterval = setInterval(() => {
    timerDisplay.textContent = `Time Left: ${secondsLeft} seconds`;
    secondsLeft--;

    // function to automatically move to the next question after timer hits 0
    if (secondsLeft < 0) {
        clearInterval(timerInterval);
        timerDisplay.textContent = "Time Left: 0 seconds";
        setTimeout(displayNextQuestion, 800);
    }
  }, 1000);

  //Clear choices then display new question 
  choices.innerHTML = "";
  question.innerHTML = `${quizData[questionNumber].question}`;

  const shuffledChoices = shuffleArray(quizData[questionNumber].choices); //randomize choices

  //Button for choices with event listener for clicks and checks for correct answer
  shuffledChoices.forEach((o) => {
    const choice = document.createElement("button");
    choice.classList.add("choice");
    choice.innerHTML = o;
    choice.addEventListener("click", (e) => {
      checkAnswer(e);
    });
    choices.appendChild(choice);
  });

  // Update question progress and score 
  progress.textContent = `Question ${questionNumber + 1} of ${MAX_QUESTIONS}`;
  scoreDisplay.textContent = `Score: ${score} point${score === 1 ? '' : 's'}`;
};

//Function to show quiz result
const displayQuizResult = () => {
  quizResult.style.display = "flex";
  quizContainer.style.display = "none";
  quizResult.innerHTML = "";

  const resultHeading = document.createElement("h2");
  resultHeading.innerHTML = `You have scored ${score} out of ${MAX_QUESTIONS}.`;
  quizResult.appendChild(resultHeading);

  // Show user's answers and correct answers
  for (let i = 0; i < MAX_QUESTIONS; i++) {
    const resultItem = document.createElement("div");
    resultItem.classList.add("question-container");

    const userAnswer = localStorage.getItem(`userAnswer_${i}`);
    const correctAnswer = quizData[i].correct;

    let answeredCorrectly = userAnswer === correctAnswer;

    if (!answeredCorrectly) {
      resultItem.classList.add("incorrect");
    }

    resultItem.innerHTML = `<div class="question">Question ${i + 1}: ${
      quizData[i].question
    }</div>
    <div class="user-answer">Your answer: ${userAnswer || "Not Answered"}</div>
    <div class="correct-answer">Correct answer: ${correctAnswer}</div>`;

    quizResult.appendChild(resultItem);
  }

  // Add retake button with event listener for click
  const retakeButton = document.createElement("button");
  retakeButton.classList.add("retake-button");
  retakeButton.innerHTML = "Retake Quiz";
  retakeButton.addEventListener("click", retakeQuiz);
  quizResult.appendChild(retakeButton);
};

//function to show retake quiz option at the results screen and restart 1st question
const retakeQuiz = () => {
  questionNumber = 0;
  score = 0;
  quizData = shuffleArray([...thisQuizData]);
  resetLocalStorage();

  quizResult.style.display = "none";
  quizContainer.style.display = "block";

  setTimeout(() => {
    createQuestion();
  }, 200);
};

// Function to move to the next question and/or show results if max number of questions reached
const displayNextQuestion = () => {
  if (questionNumber >= MAX_QUESTIONS - 1) {
    displayQuizResult();
    return;
  }

  questionNumber++;
  createQuestion();
};

// Move to next question when 'Next' button is clicked
nextButton.addEventListener("click", displayNextQuestion);

// Start the quiz when 'Start' button is clicked
startButton.addEventListener("click", () => {
  startButtonContainer.style.display = "none";
  quizContainer.style.display = "block";
  createQuestion();
});