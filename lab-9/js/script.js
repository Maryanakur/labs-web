const calendarDaysEl = document.getElementById("calendar-days");
const searchInputEl = document.getElementById("search-input");

const eventDays = new Set([12, 14, 16, 20, 25]);
const selectedDay = 16;

// Октябрь 2026 начинается с четверга (в сетке Пн..Вс это индекс 3)
if (calendarDaysEl) {
    for (let i = 0; i < 3; i++) {
        const empty = document.createElement("span");
        calendarDaysEl.appendChild(empty);
    }

    for (let day = 1; day <= 31; day++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cal-day";
        btn.textContent = day;

        if (eventDays.has(day)) {
            btn.classList.add("has-event");
        }
        if (day === selectedDay) {
            btn.classList.add("is-selected");
        }

        btn.addEventListener("click", () => {
            document.querySelectorAll(".cal-day").forEach((el) => el.classList.remove("is-selected"));
            btn.classList.add("is-selected");
        });

        calendarDaysEl.appendChild(btn);
    }
}

if (searchInputEl) {
    searchInputEl.addEventListener("input", (event) => {
        const query = event.target.value.trim().toLowerCase();
        document.querySelectorAll(".searchable").forEach((item) => {
            const match = item.textContent.toLowerCase().includes(query);
            item.style.display = match ? "" : "none";
        });
    });
}

// 1. Динамический прогресс по кнопке «Продолжить»
const continueBtn = document.getElementById("continue-btn");
const continueBar = document.getElementById("continue-progress-bar");
const continuePct = document.getElementById("continue-progress-pct");
const lessonsLeftEl = document.getElementById("lessons-left");
const currentLessonEl = document.getElementById("current-lesson");

let currentProgress = 60;
let lessonsLeft = 3;
let lessonNumber = 5;

if (continueBtn && continueBar && continuePct) {
    continueBtn.addEventListener("click", () => {
        if (currentProgress >= 100) return;

        currentProgress = Math.min(100, currentProgress + 10);
        continueBar.style.width = `${currentProgress}%`;
        continuePct.textContent = `${currentProgress}%`;

        if (lessonsLeft > 0) {
            lessonsLeft -= 1;
            lessonNumber += 1;
        }

        if (lessonsLeftEl) {
            lessonsLeftEl.textContent =
                lessonsLeft > 0 ? `Осталось уроков: ${lessonsLeft}` : "Курс пройден!";
        }

        if (currentLessonEl && currentProgress < 100) {
            currentLessonEl.textContent = `Урок ${lessonNumber}. Практика и закрепление`;
        } else if (currentLessonEl) {
            currentLessonEl.textContent = "Все уроки завершены";
        }

        if (currentProgress === 100) {
            continueBtn.textContent = "Завершено";
            continueBtn.disabled = true;
        }
    });
}

// 2. Переключение галочек в «Мои цели» + обновление круговой диаграммы
const goalItems = document.querySelectorAll("#goals-list .goal-item");
const goalsDonut = document.getElementById("goals-donut");
const goalsPctEl = document.getElementById("goals-pct");

function updateGoalsChart() {
    if (!goalItems.length || !goalsDonut || !goalsPctEl) return;

    const total = goalItems.length;
    const doneCount = Array.from(goalItems).filter((item) =>
        item.classList.contains("is-done")
    ).length;

    const percent = Math.round((doneCount / total) * 100);
    goalsDonut.style.setProperty("--pct", percent);
    goalsPctEl.textContent = `${percent}%`;
}

goalItems.forEach((item) => {
    const checkBox = item.querySelector(".goal-check");

    item.addEventListener("click", () => {
        const isDone = item.classList.toggle("is-done");
        if (checkBox) {
            checkBox.textContent = isDone ? "✓" : "";
        }
        updateGoalsChart();
    });
});

updateGoalsChart();