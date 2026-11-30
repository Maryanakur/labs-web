const questions = [
    {
        id: 1,
        topic: "DOM",
        text: "Какой метод возвращает первый найденный элемент на странице по CSS-селектору?",
        options: [
            "document.querySelector()",
            "document.getElementsByClassName()",
            "document.createElement()",
            "element.addEventListener()"
        ],
        correctIndex: 0,
        explanation: "querySelector() ищет первый элемент, соответствующий переданному CSS-селектору."
    },
    {
        id: 2,
        topic: "События",
        text: "Какой метод корректно назначает обработчик события клика на элемент?",
        options: [
            "btn.onClick('click', fn)",
            "btn.addEventListener('click', fn)",
            "btn.listenEvent('click', fn)",
            "btn.setEvent('click', fn)"
        ],
        correctIndex: 1,
        explanation: "Метод addEventListener('click', handler) подписывает элемент на событие клика."
    },
    {
        id: 3,
        topic: "Массивы",
        text: "Какой метод массива создаёт новый массив с элементами, прошедшими проверку в функции-колбэке?",
        options: [
            "push()",
            "pop()",
            "filter()",
            "indexOf()"
        ],
        correctIndex: 2,
        explanation: "Метод filter() не меняет исходный массив и возвращает новый массив подходящих элементов."
    },
    {
        id: 4,
        topic: "Условия и типы данных",
        text: "Какой оператор проверяет равенство значений и типов данных без приведения типов?",
        options: [
            "==",
            "=",
            "===",
            "!="
        ],
        correctIndex: 2,
        explanation: "Строгое сравнение (===) проверяет совпадение и значения, и типа данных."
    },
    {
        id: 5,
        topic: "Работа с DOM",
        text: "Какое свойство безопасно изменяет только текстовое содержимое элемента без интерпретации HTML-тегов?",
        options: [
            "innerHTML",
            "textContent",
            "classList",
            "dataset"
        ],
        correctIndex: 1,
        explanation: "Свойство textContent задаёт или возвращает чистый текст внутри узла."
    }
];

const state = {
    currentIndex: 0,
    score: 0,
    answered: false,
    userAnswers: []
};

const questionCounterEl = document.querySelector("#question-counter");
const progressBarEl = document.querySelector("#progress-bar");
const questionScreenEl = document.querySelector("#question-screen");
const resultScreenEl = document.querySelector("#result-screen");
const questionTopicEl = document.querySelector("#question-topic");
const questionTextEl = document.querySelector("#question-text");
const optionsListEl = document.querySelector("#options-list");
const feedbackBoxEl = document.querySelector("#feedback-box");
const nextBtnEl = document.querySelector("#next-btn");
const restartBtnEl = document.querySelector("#restart-btn");
const resultTitleEl = document.querySelector("#result-title");
const resultScoreEl = document.querySelector("#result-score");
const resultCommentEl = document.querySelector("#result-comment");
const summaryListEl = document.querySelector("#summary-list");

function showFeedback(message, type) {
    feedbackBoxEl.textContent = message;
    feedbackBoxEl.className = `feedback-box ${type}`;
}

function hideFeedback() {
    feedbackBoxEl.textContent = "";
    feedbackBoxEl.className = "feedback-box is-hidden";
}

function updateProgress() {
    const total = questions.length;
    const stepNumber = Math.min(state.currentIndex + (state.answered ? 1 : 0), total);
    questionCounterEl.textContent = `Вопрос ${Math.min(state.currentIndex + 1, total)} из ${total}`;
    progressBarEl.style.width = `${(stepNumber / total) * 100}%`;
}

function renderQuestion() {
    const currentQuestion = questions[state.currentIndex];
    state.answered = false;

    questionScreenEl.classList.remove("is-hidden");
    resultScreenEl.classList.add("is-hidden");
    hideFeedback();

    nextBtnEl.disabled = true;
    nextBtnEl.textContent =
        state.currentIndex === questions.length - 1 ? "Завершить викторину" : "Следующий вопрос";

    questionTopicEl.textContent = currentQuestion.topic;
    questionTextEl.textContent = currentQuestion.text;
    optionsListEl.innerHTML = "";

    currentQuestion.options.forEach((optionText, index) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.textContent = optionText;
        btn.dataset.index = String(index);
        btn.addEventListener("click", () => handleSelectOption(index, btn));
        optionsListEl.appendChild(btn);
    });

    updateProgress();
}

function handleSelectOption(selectedIndex, clickedBtn) {
    if (state.answered) {
        return;
    }

    const currentQuestion = questions[state.currentIndex];
    if (
        selectedIndex < 0 ||
        selectedIndex >= currentQuestion.options.length
    ) {
        showFeedback("Выбран некорректный вариант ответа.", "is-warning");
        return;
    }

    state.answered = true;
    const isCorrect = selectedIndex === currentQuestion.correctIndex;

    if (isCorrect) {
        state.score += 1;
    }

    state.userAnswers.push({
        questionText: currentQuestion.text,
        selectedText: currentQuestion.options[selectedIndex],
        correctText: currentQuestion.options[currentQuestion.correctIndex],
        isCorrect: isCorrect
    });

    const allOptionBtns = optionsListEl.querySelectorAll(".option-btn");
    allOptionBtns.forEach((btn) => {
        const idx = Number(btn.dataset.index);
        btn.disabled = true;
        btn.classList.add("is-dimmed");

        if (idx === selectedIndex) {
            btn.classList.add("is-selected");
        }
        if (idx === currentQuestion.correctIndex) {
            btn.classList.add("is-correct");
        } else if (idx === selectedIndex && !isCorrect) {
            btn.classList.add("is-wrong");
        }
    });

    clickedBtn.focus();

    if (isCorrect) {
        showFeedback(`Верно! ${currentQuestion.explanation}`, "is-correct");
    } else {
        showFeedback(
            `Неверно. Правильный ответ: «${currentQuestion.options[currentQuestion.correctIndex]}». ${currentQuestion.explanation}`,
            "is-wrong"
        );
    }

    nextBtnEl.disabled = false;
    updateProgress();
}

function handleNextClick() {
    if (!state.answered) {
        showFeedback("Сначала выберите один из вариантов ответа — переход без ответа недоступен.", "is-warning");
        return;
    }

    if (state.currentIndex < questions.length - 1) {
        state.currentIndex += 1;
        renderQuestion();
    } else {
        renderResult();
    }
}

function renderResult() {
    questionScreenEl.classList.add("is-hidden");
    resultScreenEl.classList.remove("is-hidden");
    progressBarEl.style.width = "100%";
    questionCounterEl.textContent = `Готово: ${questions.length} из ${questions.length}`;

    const total = questions.length;
    resultScoreEl.textContent = `Набрано баллов: ${state.score} из ${total}`;

    if (state.score === total) {
        resultTitleEl.textContent = "Отличный результат!";
        resultCommentEl.textContent = "Вы ответили правильно на все вопросы викторины.";
    } else if (state.score >= Math.ceil(total / 2)) {
        resultTitleEl.textContent = "Хороший результат!";
        resultCommentEl.textContent = "Базовые темы по JavaScript и DOM усвоены уверенно.";
    } else {
        resultTitleEl.textContent = "Есть над чем поработать";
        resultCommentEl.textContent = "Попробуйте пройти викторину ещё раз и закрепить материал.";
    }

    summaryListEl.innerHTML = "";
    state.userAnswers.forEach((item, idx) => {
        const li = document.createElement("li");
        li.className = `summary-item ${item.isCorrect ? "ok" : "bad"}`;
        li.textContent = item.isCorrect
            ? `${idx + 1}. ${item.questionText} — Верно (${item.selectedText})`
            : `${idx + 1}. ${item.questionText} — Ваш ответ: «${item.selectedText}», верно: «${item.correctText}»`;
        summaryListEl.appendChild(li);
    });
}

function restartQuiz() {
    state.currentIndex = 0;
    state.score = 0;
    state.answered = false;
    state.userAnswers = [];
    renderQuestion();
}

nextBtnEl.addEventListener("click", handleNextClick);
restartBtnEl.addEventListener("click", restartQuiz);

renderQuestion();