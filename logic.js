// ✅ Questions for the quiz
const questions = [
  {
    question: "What is the largest animal in the world?",
    answers: [
      { text: "Shark", correct: false },
      { text: "Blue Whale", correct: true },
      { text: "Elephant", correct: false },
      { text: "Giraffe", correct: false }
    ]
  },
  {
    question: "What is your name?",
    answers: [
      { text: "John", correct: false },
      { text: "Jordi", correct: false },
      { text: "Tarley", correct: false },
      { text: "None of the above", correct: true }
    ]
  },
  {
    question: "What is the largest state of India?",
    answers: [
      { text: "Chhattisgarh", correct: false },
      { text: "Rajasthan", correct: true },
      { text: "Bihar", correct: false },
      { text: "Madhya Pradesh", correct: false }
    ]
  },
  {
    question: "Number of colours in rainbow?",
    answers: [
      { text: "Five", correct: false },
      { text: "Nine", correct: false },
      { text: "Eleven", correct: false },
      { text: "Seven", correct: true }
    ]
  }
];

const questionElement = document.getElementById("questions");
const answerbutton = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next");

let currentQuestionIndex = 0;
let score = 0;

function startquiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showquestion();
}

function resetstate() {
  nextButton.style.display = "none";
  while (answerbutton.firstChild) {
    answerbutton.removeChild(answerbutton.firstChild);
  }
}

function showquestion() {
  resetstate();
  let currentQuestion = questions[currentQuestionIndex];
  let questionno = currentQuestionIndex + 1;
  questionElement.innerHTML = questionno + ". " + currentQuestion.question;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerbutton.appendChild(button);

    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }

    button.addEventListener("click", selectAnswer);
  });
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

  // disable all buttons after answering
  Array.from(answerbutton.children).forEach(button => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });

  nextButton.style.display = "block";
}

function showscore() {
  resetstate();
  questionElement.innerHTML = `🎉 You scored ${score} out of ${questions.length}!`;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showquestion();
  } else {
    showscore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startquiz();
  }
});

startquiz();
~