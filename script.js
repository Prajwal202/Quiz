const questions = [
    {
        question:"Which is the largest Animal in the world?",
        answers: [
            {text:"Shark", correct: false},
            {text:"Blue whale",correct: true},
            {text:"Elephant",correct: false},
            {text:"Giraffe",correct: false},
        ]
    },
    {
        question:"Which programming language is primarily used for front-end web development?",
        answers: [
            {text:"Python",correct: false},
            {text:"Java",correct: false},
            {text:"JavaScript",correct: true},
            {text:"Ruby",correct: false},
        ]
    },
    {
        question:"What does HTML stand for?",
        answers: [
            {text:" HyperText Markup Language",correct: true},
            {text:"High-Level Text Language",correct: false},
            {text:" Hyper Transfer Markup Language",correct: false},
            {text:"Home Tool Markup Language",correct: false},
        ]
    },
    {
        question:"Which of the following is not a CSS preprocessor?",
        answers: [
            {text:"Sass",correct: false},
            {text:"Less",correct: false},
            {text:"Stylus",correct: false},
            {text:"JavaScript",correct: true},
        ]
    },
    {
        question:"What is the purpose of the CSS property box-sizing?",
        answers: [
            {text:"Defines the box model for an element",correct: false},
            {text:"Determines the size of a box",correct: false},
            {text:"Specifies the rendering behavior of an element",correct: false},
            {text:"Adjusts the sizing of the element's box model",correct: true},
        ]
    },
    {
        question:"What is a responsive web design?",
        answers: [
            {text:" A design that responds to user input",correct: false},
            {text:"A design that adapts to different screen sizes and devices",correct: true},
            {text:"A design that uses JavaScript for interactivity",correct: false},
            {text:"A design that focuses on server-side rendering",correct: false},
        ]
    },
    {
        question:"In JavaScript, what is the purpose of the addEventListener method?",
        answers: [
            {text:"To create an event listener for a specific element",correct: true},
            {text:"To remove an event listener from an element",correct: false},
            {text:"To trigger an event programmatically",correct: false},
            {text:"To set the default event behavior",correct: false},
        ]
    },
    {
        question:"What is the purpose of the viewport meta tag in HTML?",
        answers: [
            {text:"Sets the background color of the webpage",correct: false},
            {text:"Specifies the character set for the document",correct: false},
            {text:"Defines the viewport properties for responsive design",correct: true},
            {text:"Adds a viewport for video playback",correct: false},
        ]
    },
    {
        question:"Which CSS property is used to create rounded corners?",
        answers: [
            {text:"border-radius",correct: true},
            {text:"corner-style",correct: false},
            {text:"curve-border",correct: false},
            {text:"border-round",correct: false},
        ]
    },
    {
        question:"What is the purpose of the innerHTML property in JavaScript?",
        answers: [
            {text:"Retrieves the HTML content of an element",correct: false},
            {text:"Changes the style of an element",correct: true},
            {text:" Appends a new element to the document",correct: false},
            {text:" Hides an element from view",correct: false},
        ]
    }
    
];

const questionElements = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex=0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "NEXT";
    showQuestion();

}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElements.innerHTML = questionNo + ". " + currentQuestion.
    question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
     }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    questionElements.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}



function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click",()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
});


startQuiz();

