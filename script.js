// База данных вопросов
const questions = [
    {
        foreign: "Hello, how are you?",
        options: ["Привет, как дела?", "Пока, до свидания", "Доброе утро", "Я из России"],
        correct: "Привет, как дела?"
    },
    {
        foreign: "The cat is sleeping on the table.",
        options: ["Собака играет в саду", "Кот спит на столе", "Книга лежит на полке", "Кот бежит по комнате"],
        correct: "Кот спит на столе"
    },
    {
        foreign: "I love programming in JavaScript.",
        options: ["Я люблю читать книги", "Мне нравится изучать языки", "Я люблю программировать на JavaScript", "Дизайн — это круто"],
        correct: "Я люблю программировать на JavaScript"
    }
];

let currentQuestionIndex = 0;
let selectedOption = null;
let lives = 3;
let isChecked = false; // Нажата ли кнопка "Проверить"

const progressEl = document.getElementById('progress');
const livesCountEl = document.getElementById('lives-count');
const foreignTextEl = document.getElementById('foreign-text');
const optionsContainer = document.getElementById('options-container');
const footerPanel = document.getElementById('footer-panel');
const feedbackText = document.getElementById('feedback-text');
const actionBtn = document.getElementById('action-btn');

function initLesson() {
    selectedOption = null;
    isChecked = false;
    
    // Сброс стилей подвала
    footerPanel.className = "footer";
    feedbackText.innerText = "";
    actionBtn.innerText = "Проверить";
    actionBtn.disabled = true;

    // Обновление прогресс-бара и жизней
    const progressPercent = (currentQuestionIndex / questions.length) * 100;
    progressEl.style.width = `${progressPercent}%`;
    livesCountEl.innerText = lives;

    if (lives <= 0) {
        endGame(false);
        return;
    }

    if (currentQuestionIndex >= questions.length) {
        progressEl.style.width = `100%`;
        endGame(true);
        return;
    }

    // Рендер текущего вопроса
    const currentQuestion = questions[currentQuestionIndex];
    foreignTextEl.innerText = currentQuestion.foreign;
    optionsContainer.innerHTML = "";

    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.className = 'option-card';
        button.innerText = option;
        button.addEventListener('click', () => selectOption(button, option));
        optionsContainer.appendChild(button);
    });
}

function selectOption(buttonElement, optionText) {
    if (isChecked) return; // Нельзя менять выбор после проверки

    // Снимаем выделение со всех карточек
    document.querySelectorAll('.option-card').forEach(btn => btn.classList.remove('selected'));
    
    // Выделяем текущую
    buttonElement.classList.add('selected');
    selectedOption = optionText;
    
    actionBtn.disabled = false;
}

actionBtn.addEventListener('click', () => {
    if (!isChecked) {
        checkAnswer();
    } else {
        currentQuestionIndex++;
        initLesson();
    }
});

function checkAnswer() {
    isChecked = true;
    const currentQuestion = questions[currentQuestionIndex];

    if (selectedOption === currentQuestion.correct) {
        // Правильный ответ
        footerPanel.classList.add('correct');
        feedbackText.innerText = "🎉 Отлично! Правильно.";
    } else {
        // Ошибка
        footerPanel.classList.add('incorrect');
        feedbackText.innerText = `🔴 Ошибка. Правильно: ${currentQuestion.correct}`;
        lives--;
        livesCountEl.innerText = lives;
    }

    actionBtn.innerText = "Продолжить";
}

function endGame(isWin) {
    optionsContainer.innerHTML = "";
    footerPanel.className = "footer";
    actionBtn.style.display = "none";
    
    if (isWin) {
        foreignTextEl.innerText = "Поздравляем! Вы прошли весь урок! 🥳";
        feedbackText.innerText = "Урок завершен";
    } else {
        foreignTextEl.innerText = "Ой, жизни закончились. Попробуйте еще раз! 🦉";
        feedbackText.innerText = "Игра окончена";
    }
}

// Запуск приложения
initLesson();

