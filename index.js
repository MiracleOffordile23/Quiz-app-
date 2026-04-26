

const questions = [
    {
        question: "What is meaning of CSS?",
        answers: [
            {text: "A. Caring screen section", correct: false},
            {text: "B. Cost screen style", correct: false},
            {text: "C. Cascading style sheet", correct: true},
            {text: "D. Cascading screen style", correct: false},
        ],
    },

    {
        question: "Which array method adds an item to the end of an array  ",
        answers: [
           {text: "A. push()", correct: true}, 
           {text: "B. pop()", correct: false}, 
            {text: "C. shift()", correct: false}, 
            {text:"D. unshift()", correct: false},
        ],
    },

    {
        question:"What is the purpose of Javascript in web development" , 
        answers: [
           {text: "A. To style the web page", correct: false},
           {text: "B. To structure the web page", correct: false},
           {text: "C. To add interactivity to the web page", correct: true}, 
         {text:  "D. To create a database", correct: false},  
        ],
    },

    {
        question: "What does URL stand for?",
        answers:[
         {text:  "A. Uniform Resource Link", correct: false},
          {text: "B. Universal Resource Link", correct: false} ,
           {text: "C. Uniform Resource Locator", correct: true}, 
           {text:"D. Universal Resource Locator", correct: false}, 
        ],
    },

    {
        question: "Which HTML tag is used to define a hyperlink?",
        answers: [
            {text:  "A. <a>", correct: true}, 
            {text: "B. <link>", correct: false}, 
            {text: "C. <href>", correct: false}, 
            {text: "D. <hyperlink>", correct: false}, 
        ],
    
    },

    {
        question: "What is the purpose of the 'alt' attribute in an <img> tag?",
        answers: [
          {text:  "A. To specify the image source", correct: false} ,
           {text: "B. To provide alternative text for the image", correct: true},
           {text:"C. To define the image dimensions", correct: false}, 
           {text:"D. To add a caption to the image", correct: false}, 
        ],
    },


    {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "A. Atlantic Ocean", correct: false },
      { text: "B. Indian Ocean", correct: false },
      { text: "C. Arctic Ocean", correct: false },
      { text: "D. Pacific Ocean", correct: true },
    ],
  },
    
    {
        question: "Which JavaScript method is used to select an element by its ID?",
        answers: [
            {text:"A. getElementById()", correct: true},
             {text: "B. querySelector()", correct: false}, 
             {text: "C. getElementsByClassName()", correct: false}, 
             {text: "D. getElementsByTagName()", correct: false}, 
        ],
    },

    {
        question: "What is the purpose of the 'box-sizing' property in CSS?",
        answers: [
            
            {text: "A. To specify the background color of an element", correct: false},
            {text: "B. To control the positioning of an element", correct: false},
            {text:"C. To define the font size of an element", correct: false},
            {text: "D. To control the size of the box model",correct: true},
        ],
    },

     {
    question: "Which element has the atomic number 1?",
    answers: [
      { text: "A. Helium", correct: false },
      { text: "B. Oxygen", correct: false },
      { text: "C. Carbon", correct: false },
      { text: "D. Hydrogen", correct: true },
    ],
  },

    {
        question: "Which HTML tag is used to define a table row?",
        answers: [
            {text: "A. <tr>", correct: true},
            {text:  "B. <td>", correct: false},
            {text: "C. <th>", correct: false},
            {text: "D. <table>", correct: false},
        ],

    },

    {
    question: "Who wrote the play 'Romeo and Juliet'?",
    answers: [
      { text: "A. Charles Dickens", correct: false },
      { text: "B. William Shakespeare", correct: true },
      { text: "C. Jane Austen", correct: false },
      { text: "D.  Mark Twain", correct: false },
    ],
  },

  {
    question: " If you have 5 apples and you give away 2, how many apples do you have left?",
    answers: [
      { text: "A. 2", correct: false },
      { text: "B. 3", correct: true },
      { text: "C. 4", correct: false },
      { text: "D. 5", correct: false },
    ],
  },

    {
        question: "What is the purpose of the 'float' property in CSS?",
        answers: [
            {text: "A. To specify the background color of an element", correct: false},
            {text: "B. To control the positioning of an element", correct: true},
            {text: "C. To define the font size of an element", correct: false},
            {text: "D. To set the display property of an element",correct: false},
         ],
    },


    { 
        question: " Where is the Great Barrier Reef located?",
        answers: [
            {text: "A. Caribbean Sea", correct: false},
            {text: "B. Red Sea", correct: false},
            {text: "C. Coral Sea", correct: true},
            {text: "D. Mediterranean Sea", correct: false},
        ],
    }
];



const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;


function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
  resetState();

  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = `Question ${questionNo} of ${questions.length}: ${currentQuestion.question}`;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);
    if (answer.correct) {
      button.dataset.correct = "true";
    }
    button.addEventListener("click", selectAnswer);
  });
}


function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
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

  Array.from(answerButtons.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}


function showScore() {
  resetState();
  questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();

