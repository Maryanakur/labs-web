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