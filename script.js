// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");


// Quiz Questions (50 Bible questions)
const quizQuestions = [
  {
    "question": "Who built the ark?",
    "answers": [
      { "text": "Noah", "correct": true },
      { "text": "Moses", "correct": false },
      { "text": "Abraham", "correct": false },
      { "text": "David", "correct": false }
    ]
  },
  {
    "question": "What did God create on the first day?",
    "answers": [
      { "text": "The animals", "correct": false },
      { "text": "Light", "correct": true },
      { "text": "The sun and moon", "correct": false },
      { "text": "The sea", "correct": false }
    ]
  },
  {
    "question": "Who was swallowed by a great fish?",
    "answers": [
      { "text": "Daniel", "correct": false },
      { "text": "Jonah", "correct": true },
      { "text": "Elijah", "correct": false },
      { "text": "Peter", "correct": false }
    ]
  },
  {
    "question": "Who led the Israelites out of Egypt?",
    "answers": [
      { "text": "Moses", "correct": true },
      { "text": "Joseph", "correct": false },
      { "text": "Joshua", "correct": false },
      { "text": "Aaron", "correct": false }
    ]
  },
  {
    "question": "What food did God provide in the desert?",
    "answers": [
      { "text": "Bread and fish", "correct": false },
      { "text": "Manna and quail", "correct": true },
      { "text": "Milk and honey", "correct": false },
      { "text": "Corn", "correct": false }
    ]
  },
  {
    "question": "Who was the strongest man in the Bible?",
    "answers": [
      { "text": "Samson", "correct": true },
      { "text": "David", "correct": false },
      { "text": "Saul", "correct": false },
      { "text": "Gideon", "correct": false }
    ]
  },
  {
    "question": "Who killed Goliath?",
    "answers": [
      { "text": "David", "correct": true },
      { "text": "Saul", "correct": false },
      { "text": "Jonathan", "correct": false },
      { "text": "Solomon", "correct": false }
    ]
  },
  {
    "question": "Who was Jesus’ mother?",
    "answers": [
      { "text": "Elizabeth", "correct": false },
      { "text": "Mary", "correct": true },
      { "text": "Martha", "correct": false },
      { "text": "Ruth", "correct": false }
    ]
  },
  {
    "question": "Where was Jesus born?",
    "answers": [
      { "text": "Nazareth", "correct": false },
      { "text": "Jerusalem", "correct": false },
      { "text": "Bethlehem", "correct": true },
      { "text": "Galilee", "correct": false }
    ]
  },
  {
    "question": "How many disciples did Jesus have?",
    "answers": [
      { "text": "7", "correct": false },
      { "text": "10", "correct": false },
      { "text": "12", "correct": true },
      { "text": "40", "correct": false }
    ]
  },
  {
    "question": "Who interpreted Pharaoh’s dream?",
    "answers": [
      { "text": "Joseph", "correct": true },
      { "text": "Daniel", "correct": false },
      { "text": "Moses", "correct": false },
      { "text": "Samuel", "correct": false }
    ]
  },
  {
    "question": "Who received the Ten Commandments?",
    "answers": [
      { "text": "Moses", "correct": true },
      { "text": "Abraham", "correct": false },
      { "text": "David", "correct": false },
      { "text": "Elijah", "correct": false }
    ]
  },
  {
    "question": "What city did God destroy for sin?",
    "answers": [
      { "text": "Jericho", "correct": false },
      { "text": "Sodom", "correct": true },
      { "text": "Nazareth", "correct": false },
      { "text": "Bethlehem", "correct": false }
    ]
  },
  {
    "question": "Who was the first king of Israel?",
    "answers": [
      { "text": "David", "correct": false },
      { "text": "Saul", "correct": true },
      { "text": "Solomon", "correct": false },
      { "text": "Samuel", "correct": false }
    ]
  },
  {
    "question": "Who wrote many of the Psalms?",
    "answers": [
      { "text": "Moses", "correct": false },
      { "text": "David", "correct": true },
      { "text": "Paul", "correct": false },
      { "text": "Peter", "correct": false }
    ]
  },
  {
    "question": "Who was swallowed by a whale for three days?",
    "answers": [
      { "text": "Jonah", "correct": true },
      { "text": "Daniel", "correct": false },
      { "text": "Elijah", "correct": false },
      { "text": "John", "correct": false }
    ]
  },
  {
    "question": "Which sea did God part?",
    "answers": [
      { "text": "Red Sea", "correct": true },
      { "text": "Dead Sea", "correct": false },
      { "text": "Sea of Galilee", "correct": false },
      { "text": "Mediterranean Sea", "correct": false }
    ]
  },
  {
    "question": "What did Daniel survive in?",
    "answers": [
      { "text": "Lion's den", "correct": true },
      { "text": "Fiery furnace", "correct": false },
      { "text": "Desert", "correct": false },
      { "text": "Stormy sea", "correct": false }
    ]
  },
  {
    "question": "Who betrayed Jesus?",
    "answers": [
      { "text": "Peter", "correct": false },
      { "text": "Judas", "correct": true },
      { "text": "John", "correct": false },
      { "text": "Thomas", "correct": false }
    ]
  },
  {
    "question": "What miracle did Jesus perform with water?",
    "answers": [
      { "text": "Walked on water", "correct": true },
      { "text": "Turned water into milk", "correct": false },
      { "text": "Healed water", "correct": false },
      { "text": "Made it disappear", "correct": false }
    ]
  },
  {
    "question": "Who was thrown into a fiery furnace?",
    "answers": [
      { "text": "Shadrach, Meshach, Abednego", "correct": true },
      { "text": "Daniel", "correct": false },
      { "text": "Peter", "correct": false },
      { "text": "John", "correct": false }
    ]
  },
  {
    "question": "Who wrote the book of Revelation?",
    "answers": [
      { "text": "John", "correct": true },
      { "text": "Paul", "correct": false },
      { "text": "Peter", "correct": false },
      { "text": "Moses", "correct": false }
    ]
  },
  {
    "question": "Who was the mother of Samuel?",
    "answers": [
      { "text": "Hannah", "correct": true },
      { "text": "Sarah", "correct": false },
      { "text": "Mary", "correct": false },
      { "text": "Ruth", "correct": false }
    ]
  },
  {
    "question": "Which prophet confronted King Ahab?",
    "answers": [
      { "text": "Elijah", "correct": true },
      { "text": "Elisha", "correct": false },
      { "text": "Isaiah", "correct": false },
      { "text": "Jeremiah", "correct": false }
    ]
  },
  {
    "question": "Who was the disciple that walked on water?",
    "answers": [
      { "text": "Peter", "correct": true },
      { "text": "John", "correct": false },
      { "text": "James", "correct": false },
      { "text": "Andrew", "correct": false }
    ]
  },
  {
    "question": "What is the first book of the Bible?",
    "answers": [
      { "text": "Exodus", "correct": false },
      { "text": "Genesis", "correct": true },
      { "text": "Leviticus", "correct": false },
      { "text": "Numbers", "correct": false }
    ]
  },
  {
    "question": "Who was thrown into prison but freed by an angel?",
    "answers": [
      { "text": "Paul", "correct": true },
      { "text": "Peter", "correct": false },
      { "text": "Daniel", "correct": false },
      { "text": "Moses", "correct": false }
    ]
  },
  {
    "question": "What did Jesus feed 5,000 people with?",
    "answers": [
      { "text": "Five loaves and two fish", "correct": true },
      { "text": "Bread and wine", "correct": false },
      { "text": "Manna", "correct": false },
      { "text": "Fish only", "correct": false }
    ]
  },
  {
    "question": "Which king was known for wisdom?",
    "answers": [
      { "text": "Solomon", "correct": true },
      { "text": "David", "correct": false },
      { "text": "Saul", "correct": false },
      { "text": "Hezekiah", "correct": false }
    ]
  },
  {
    "question": "Who was thrown into a lion’s den?",
    "answers": [
      { "text": "Daniel", "correct": true },
      { "text": "Shadrach", "correct": false },
      { "text": "Moses", "correct": false },
      { "text": "Peter", "correct": false }
    ]
  },
  {
    "question": "Who led Israel after Moses died?",
    "answers": [
      { "text": "Joshua", "correct": true },
      { "text": "Aaron", "correct": false },
      { "text": "Caleb", "correct": false },
      { "text": "Samuel", "correct": false }
    ]
  },
  {
    "question": "What river did John the Baptist baptize in?",
    "answers": [
      { "text": "Jordan River", "correct": true },
      { "text": "Nile River", "correct": false },
      { "text": "Euphrates River", "correct": false },
      { "text": "Tigris River", "correct": false }
    ]
  },
  {
    "question": "Who denied Jesus three times?",
    "answers": [
      { "text": "Peter", "correct": true },
      { "text": "John", "correct": false },
      { "text": "Judas", "correct": false },
      { "text": "Thomas", "correct": false }
    ]
  },
  {
    "question": "What is the last book of the Bible?",
    "answers": [
      { "text": "Revelation", "correct": true },
      { "text": "Acts", "correct": false },
      { "text": "John", "correct": false },
      { "text": "Hebrews", "correct": false }
    ]
  },
  {
    "question": "Who was the oldest man in the Bible?",
    "answers": [
      { "text": "Methuselah", "correct": true },
      { "text": "Noah", "correct": false },
      { "text": "Adam", "correct": false },
      { "text": "Abraham", "correct": false }
    ]
  },
  {
    "question": "Who was swallowed by a whale?",
    "answers": [
      { "text": "Jonah", "correct": true },
      { "text": "Daniel", "correct": false },
      { "text": "Elijah", "correct": false },
      { "text": "Peter", "correct": false }
    ]
  },
  {
    "question": "Who built the temple in Jerusalem?",
    "answers": [
      { "text": "Solomon", "correct": true },
      { "text": "David", "correct": false },
      { "text": "Samuel", "correct": false },
      { "text": "Moses", "correct": false }
    ]
  },
  {
    "question": "What did God create on the seventh day?",
    "answers": [
      { "text": "He rested", "correct": true },
      { "text": "He created humans", "correct": false },
      { "text": "He created animals", "correct": false },
      { "text": "He created plants", "correct": false }
    ]
  },

  {
    "question": "What was the first miracle Jesus performed?",
    "answers": [
      { "text": "Turned water into wine", "correct": true },
      { "text": "Walked on water", "correct": false },
      { "text": "Fed 5,000", "correct": false },
      { "text": "Healed a blind man", "correct": false }
    ]
  },
  {
    "question": "Who wrote most of the New Testament letters?",
    "answers": [
      { "text": "Paul", "correct": true },
      { "text": "Peter", "correct": false },
      { "text": "John", "correct": false },
      { "text": "James", "correct": false }
    ]
  },
  {
    "question": "Which city’s walls fell after Joshua’s army marched around them?",
    "answers": [
      { "text": "Jericho", "correct": true },
      { "text": "Sodom", "correct": false },
      { "text": "Nineveh", "correct": false },
      { "text": "Bethlehem", "correct": false }
    ]
  },
  {
    "question": "Who was the tax collector that became a disciple?",
    "answers": [
      { "text": "Matthew", "correct": true },
      { "text": "Peter", "correct": false },
      { "text": "John", "correct": false },
      { "text": "James", "correct": false }
    ]
  },
  {
    "question": "Who appeared to Mary to announce Jesus’ birth?",
    "answers": [
      { "text": "Angel Gabriel", "correct": true },
      { "text": "Angel Michael", "correct": false },
      { "text": "John the Baptist", "correct": false },
      { "text": "Elijah", "correct": false }
    ]
  },
  {
    "question": "What is the golden rule taught by Jesus?",
    "answers": [
      { "text": "Love your neighbor as yourself", "correct": true },
      { "text": "Do not lie", "correct": false },
      { "text": "Honor the king", "correct": false },
      { "text": "Be rich", "correct": false }
    ]
  },
  {
    "question": "Which prophet was taken up to heaven in a whirlwind?",
    "answers": [
      { "text": "Elijah", "correct": true },
      { "text": "Elisha", "correct": false },
      { "text": "Isaiah", "correct": false },
      { "text": "Jeremiah", "correct": false }
    ]
  },
  {
  "question": "Who was the first king of Israel?",
  "answers": [
    { "text": "David", "correct": false },
    { "text": "Saul", "correct": true },
    { "text": "Solomon", "correct": false },
    { "text": "Samuel", "correct": false }
  ]
},
{
  "question": "Which prophet was taken up to heaven in a whirlwind?",
  "answers": [
    { "text": "Elijah", "correct": true },
    { "text": "Elisha", "correct": false },
    { "text": "Isaiah", "correct": false },
    { "text": "Jeremiah", "correct": false }
  ]
},
{
  "question": "What miracle did Jesus perform at the wedding in Cana?",
  "answers": [
    { "text": "He healed a blind man", "correct": false },
    { "text": "He walked on water", "correct": false },
    { "text": "He turned water into wine", "correct": true },
    { "text": "He fed 5000 people", "correct": false }
  ]
},
{
  "question": "Who interpreted Pharaoh's dreams in Egypt?",
  "answers": [
    { "text": "Joseph", "correct": true },
    { "text": "Moses", "correct": false },
    { "text": "Daniel", "correct": false },
    { "text": "Aaron", "correct": false }
  ]
},
{
  "question": "Which disciple walked on water with Jesus?",
  "answers": [
    { "text": "Peter", "correct": true },
    { "text": "John", "correct": false },
    { "text": "James", "correct": false },
    { "text": "Thomas", "correct": false }
  ]
}

  
]

// Quiz state
let currentQuestionIndex = 0
let score = 0;
let answerDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// Event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = score;

  startScreen.classList.remove("active");
  resultScreen.classList.remove("active");
  quizScreen.classList.add("active");
  showQuestion();
}
// Show the current question
function showQuestion() {
  answerDisabled = false;
  const currentQuestion = quizQuestions[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  questionText.textContent = currentQuestion.question;

  const progressPercent = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");
    button.dataset.correct = answer.correct;
    button.addEventListener("click", () => selectAnswer(answer, button));
    answersContainer.appendChild(button);
  });
}


function selectAnswer(answer, selectedButton) {
  if (answerDisabled) return;
  answerDisabled = true;

  // highlight correct/incorrect
  Array.from(answersContainer.children).forEach(btn => {
    if (btn.dataset.correct === "true") btn.classList.add("correct");
    if (btn === selectedButton && answer.correct === false) btn.classList.add("incorrect");
  });

  // update score
  if (answer.correct) {
    score++;
    scoreSpan.textContent = score;
   

  }

  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;
  if (percentage === 100) resultMessage.textContent = "Perfect! You aced the quiz!";
  else if (percentage >= 80) resultMessage.textContent = "Great job! Keep it up.";
  else if (percentage >= 60) resultMessage.textContent = "Good effort! Keep trying.";
  else if (percentage >= 40) resultMessage.textContent = "Not bad! Try Again to improve.";
  else resultMessage.textContent = "Don't give up! You will improve.";

}

function restartQuiz() {
  resultScreen.classList.remove("active");
  startScreen.classList.add("active");
}
