const quizData = [
    {
        question: "JavaScriptで変数を宣言する際、再代入可能な変数を宣言するキーワードはどれですか？",
        choices: ["const", "let", "var", "function"],
        correctAnswer: 1,
        explanation: "letは再代入可能な変数を宣言するキーワードです。constは再代入不可、varは古い方法です。"
    },
    {
        question: "HTMLで段落を表すタグはどれですか？",
        choices: ["<div>", "<span>", "<p>", "<section>"],
        correctAnswer: 2,
        explanation: "<p>タグは段落（paragraph）を表すHTMLタグです。"
    },
    {
        question: "CSSで要素の背景色を設定するプロパティはどれですか？",
        choices: ["color", "background-color", "bg-color", "background"],
        correctAnswer: 1,
        explanation: "background-colorプロパティは要素の背景色を設定します。"
    }
];

let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const retryBtn = document.getElementById('retry-btn');
const questionNumber = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const choicesContainer = document.getElementById('choices');
const progressBar = document.getElementById('progress');
const scoreText = document.getElementById('score-text');
const scorePercentage = document.getElementById('score-percentage');
const answerDetails = document.getElementById('answer-details');

startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
retryBtn.addEventListener('click', resetQuiz);

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    showScreen(quizScreen);
    loadQuestion();
}

function showScreen(screen) {
    startScreen.classList.remove('active');
    quizScreen.classList.remove('active');
    resultScreen.classList.remove('active');
    screen.classList.add('active');
}

function loadQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    
    questionNumber.textContent = `問題 ${currentQuestionIndex + 1}/${quizData.length}`;
    questionText.textContent = currentQuestion.question;
    
    const progress = ((currentQuestionIndex + 1) / quizData.length) * 100;
    progressBar.style.width = `${progress}%`;
    
    choicesContainer.innerHTML = '';
    
    currentQuestion.choices.forEach((choice, index) => {
        const choiceElement = document.createElement('div');
        choiceElement.className = 'choice';
        
        const radioElement = document.createElement('div');
        radioElement.className = 'choice-radio';
        
        const textElement = document.createElement('div');
        textElement.className = 'choice-text';
        textElement.textContent = choice;
        
        choiceElement.appendChild(radioElement);
        choiceElement.appendChild(textElement);
        
        choiceElement.addEventListener('click', () => selectChoice(index));
        choicesContainer.appendChild(choiceElement);
    });
    
    nextBtn.disabled = true;
}

function selectChoice(selectedIndex) {
    const choices = document.querySelectorAll('.choice');
    choices.forEach((choice, index) => {
        choice.classList.remove('selected');
        if (index === selectedIndex) {
            choice.classList.add('selected');
        }
    });
    
    userAnswers[currentQuestionIndex] = selectedIndex;
    nextBtn.disabled = false;
}

function nextQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    const userAnswer = userAnswers[currentQuestionIndex];
    
    if (userAnswer === currentQuestion.correctAnswer) {
        score++;
    }
    
    currentQuestionIndex++;
    
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    showScreen(resultScreen);
    
    scoreText.textContent = `${score}/${quizData.length}`;
    
    const percentage = Math.round((score / quizData.length) * 100);
    scorePercentage.textContent = `正解率: ${percentage}%`;
    
    answerDetails.innerHTML = '';
    
    quizData.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        const isCorrect = userAnswer === question.correctAnswer;
        
        const answerItem = document.createElement('div');
        answerItem.className = `answer-item ${isCorrect ? 'correct' : 'incorrect'}`;
        
        const header = document.createElement('div');
        header.className = 'answer-item-header';
        
        const questionNum = document.createElement('div');
        questionNum.className = 'answer-item-question';
        questionNum.textContent = `問題 ${index + 1}`;
        
        const status = document.createElement('div');
        status.className = 'answer-item-status';
        status.textContent = isCorrect ? '正解 ✓' : '不正解 ✗';
        
        header.appendChild(questionNum);
        header.appendChild(status);
        
        const detail = document.createElement('div');
        detail.className = 'answer-item-detail';
        
        const questionLabel = document.createElement('strong');
        questionLabel.textContent = '質問: ';
        detail.appendChild(questionLabel);
        detail.appendChild(document.createTextNode(question.question));
        detail.appendChild(document.createElement('br'));
        
        const userAnswerLabel = document.createElement('strong');
        userAnswerLabel.textContent = 'あなたの回答: ';
        detail.appendChild(userAnswerLabel);
        detail.appendChild(document.createTextNode(question.choices[userAnswer]));
        detail.appendChild(document.createElement('br'));
        
        const correctAnswerLabel = document.createElement('strong');
        correctAnswerLabel.textContent = '正解: ';
        detail.appendChild(correctAnswerLabel);
        detail.appendChild(document.createTextNode(question.choices[question.correctAnswer]));
        detail.appendChild(document.createElement('br'));
        
        const explanationLabel = document.createElement('strong');
        explanationLabel.textContent = '解説: ';
        detail.appendChild(explanationLabel);
        detail.appendChild(document.createTextNode(question.explanation));
        
        answerItem.appendChild(header);
        answerItem.appendChild(detail);
        
        answerDetails.appendChild(answerItem);
    });
}

function resetQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    showScreen(startScreen);
}
