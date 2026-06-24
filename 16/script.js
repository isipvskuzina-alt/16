// ========================================
// 1. ВОПРОСЫ ВИКТОРИНЫ
// ========================================

const questionsData = [
    {
        question: 'Столица Франции?',
        options: ['Лондон', 'Париж', 'Берлин', 'Мадрид'],
        correct: 1
    },
    {
        question: 'Сколько планет в Солнечной системе?',
        options: ['7', '8', '9', '10'],
        correct: 1
    },
    {
        question: 'Какой язык программирования используется для создания веб-страниц?',
        options: ['Python', 'Java', 'HTML', 'C++'],
        correct: 2
    },
    {
        question: 'Кто написал "Войну и мир"?',
        options: ['Достоевский', 'Толстой', 'Пушкин', 'Чехов'],
        correct: 1
    },
    {
        question: 'Какое животное является символом Австралии?',
        options: ['Панда', 'Кенгуру', 'Слон', 'Тигр'],
        correct: 1
    },
    {
        question: 'Сколько дней в году?',
        options: ['360', '364', '365', '366'],
        correct: 2
    },
    {
        question: 'Какой газ мы вдыхаем?',
        options: ['Кислород', 'Азот', 'Углекислый газ', 'Водород'],
        correct: 0
    },
    {
        question: 'Самая высокая гора в мире?',
        options: ['Эверест', 'Килиманджаро', 'Эльбрус', 'Монблан'],
        correct: 0
    },
    {
        question: 'Кто является президентом США?',
        options: ['Трамп', 'Байден', 'Обама', 'Буш'],
        correct: 1
    },
    {
        question: 'Сколько цветов в радуге?',
        options: ['5', '6', '7', '8'],
        correct: 2
    }
];

// ========================================
// 2. СОСТОЯНИЕ ИГРЫ
// ========================================

let gameState = {
    currentQuestion: 0,
    score: 0,
    correctCount: 0,
    wrongCount: 0,
    answered: false,
    questions: [],
    finished: false
};

// ========================================
// 3. DOM ЭЛЕМЕНТЫ
// ========================================

const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const feedback = document.getElementById('feedback');
const nextBtn = document.getElementById('nextBtn');
const quizArea = document.getElementById('quizArea');
const resultArea = document.getElementById('resultArea');

const currentQuestionSpan = document.getElementById('currentQuestion');
const totalQuestionsSpan = document.getElementById('totalQuestions');
const scoreSpan = document.getElementById('score');
const correctCountSpan = document.getElementById('correctCount');
const wrongCountSpan = document.getElementById('wrongCount');

const finalCorrect = document.getElementById('finalCorrect');
const finalWrong = document.getElementById('finalWrong');
const finalScore = document.getElementById('finalScore');
const restartBtn = document.getElementById('restartBtn');

// ========================================
// 4. LOCALSTORAGE
// ========================================

function saveGame() {
    try {
        localStorage.setItem('quizGame', JSON.stringify(gameState));
    } catch (e) {
        console.error('Ошибка сохранения:', e);
    }
}

function loadGame() {
    try {
        const saved = localStorage.getItem('quizGame');
        if (saved) {
            const data = JSON.parse(saved);
            // Проверяем, что данные валидны
            if (data.questions && data.questions.length > 0) {
                gameState = data;
                return true;
            }
        }
    } catch (e) {
        console.error('Ошибка загрузки:', e);
    }
    return false;
}

// ========================================
// 5. ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// ========================================

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// ========================================
// 6. ИНИЦИАЛИЗАЦИЯ ИГРЫ
// ========================================

function initGame() {
    // Перемешиваем вопросы
    const shuffled = shuffleArray([...questionsData]);
    gameState.questions = shuffled;
    gameState.currentQuestion = 0;
    gameState.score = 0;
    gameState.correctCount = 0;
    gameState.wrongCount = 0;
    gameState.answered = false;
    gameState.finished = false;
    
    localStorage.removeItem('quizGame');
    showQuestion();
}

// ========================================
// 7. ПОКАЗ ВОПРОСА
// ========================================

function showQuestion() {
    if (gameState.finished) {
        showResults();
        return;
    }

    const q = gameState.questions[gameState.currentQuestion];
    if (!q) {
        gameState.finished = true;
        showResults();
        return;
    }

    // Обновляем статистику
    currentQuestionSpan.textContent = gameState.currentQuestion + 1;
    totalQuestionsSpan.textContent = gameState.questions.length;
    scoreSpan.textContent = gameState.score;
    correctCountSpan.textContent = gameState.correctCount;
    wrongCountSpan.textContent = gameState.wrongCount;

    // Показываем вопрос
    questionText.textContent = q.question;

    // Показываем варианты
    optionsContainer.innerHTML = '';
    q.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.dataset.index = index;
        btn.addEventListener('click', () => handleAnswer(btn));
        optionsContainer.appendChild(btn);
    });

    // Сбрасываем состояние
    gameState.answered = false;
    feedback.textContent = '';
    feedback.className = '';
    nextBtn.style.display = 'none';
    resultArea.style.display = 'none';
    quizArea.style.display = 'block';

    saveGame();
}

// ========================================
// 8. ОБРАБОТКА ОТВЕТА
// ========================================

function handleAnswer(btn) {
    if (gameState.answered) return;
    gameState.answered = true;

    const selectedIndex = parseInt(btn.dataset.index);
    const q = gameState.questions[gameState.currentQuestion];
    const isCorrect = selectedIndex === q.correct;
    
    const allButtons = optionsContainer.querySelectorAll('.option-btn');

    // Блокируем все кнопки
    allButtons.forEach(b => b.disabled = true);

    // Подсвечиваем правильный ответ
    allButtons.forEach((b, index) => {
        if (index === q.correct) {
            b.classList.add('correct');
        }
    });

    // Если неправильно - подсвечиваем выбранный
    if (!isCorrect) {
        btn.classList.add('wrong');
        feedback.textContent = ' Неправильно!';
        feedback.className = 'wrong';
        gameState.wrongCount++;
    } else {
        gameState.score++;
        gameState.correctCount++;
        feedback.textContent = ' Правильно!';
        feedback.className = 'correct';
    }

    // Обновляем статистику
    scoreSpan.textContent = gameState.score;
    correctCountSpan.textContent = gameState.correctCount;
    wrongCountSpan.textContent = gameState.wrongCount;

    // Показываем кнопку "Далее"
    nextBtn.style.display = 'block';
    
    saveGame();
}

// ========================================
// 9. СЛЕДУЮЩИЙ ВОПРОС
// ========================================

function nextQuestion() {
    gameState.currentQuestion++;
    
    if (gameState.currentQuestion >= gameState.questions.length) {
        gameState.finished = true;
        showResults();
    } else {
        showQuestion();
    }
    
    saveGame();
}

// ========================================
// 10. РЕЗУЛЬТАТЫ
// ========================================

function showResults() {
    quizArea.style.display = 'none';
    resultArea.style.display = 'block';
    
    finalCorrect.textContent = gameState.correctCount;
    finalWrong.textContent = gameState.wrongCount;
    finalScore.textContent = gameState.score;
    
    // Сохраняем результаты
    saveGame();
}

// ========================================
// 11. ИНИЦИАЛИЗАЦИЯ
// ========================================

function init() {
    console.log(' Запуск викторины');
    
    // Пробуем загрузить сохранённую игру
    const hasSaved = loadGame();
    
    if (hasSaved && !gameState.finished) {
        // Продолжаем игру
        if (gameState.answered) {
            // Если уже ответили на вопрос - показываем кнопку
            const q = gameState.questions[gameState.currentQuestion];
            if (q) {
                // Восстанавливаем интерфейс для已回答 вопроса
                showQuestion();
                // Имитируем состояние "ответил"
                const buttons = optionsContainer.querySelectorAll('.option-btn');
                buttons.forEach((btn, index) => {
                    btn.disabled = true;
                    if (index === q.correct) {
                        btn.classList.add('correct');
                    }
                });
                // Проверяем, был ли ответ правильным
                // (просто показываем кнопку "Далее")
                nextBtn.style.display = 'block';
                gameState.answered = true;
            }
        } else {
            showQuestion();
        }
        console.log(` Игра загружена (вопрос ${gameState.currentQuestion + 1}/${gameState.questions.length})`);
    } else {
        // Новая игра
        initGame();
        console.log(' Новая викторина');
    }

    // Обработчики
    nextBtn.addEventListener('click', nextQuestion);
    restartBtn.addEventListener('click', initGame);
    
    // Клавиша Enter для продолжения
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            if (nextBtn.style.display !== 'none') {
                nextQuestion();
            }
        }
    });

    console.log(' Викторина готова!');
}

// ========================================
// 12. ЗАПУСК
// ========================================

document.addEventListener('DOMContentLoaded', init);