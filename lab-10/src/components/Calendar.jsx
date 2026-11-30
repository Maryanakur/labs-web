const MEAL_COLORS = {
  Завтрак: 'meal-breakfast',
  Обед: 'meal-lunch',
  Ужин: 'meal-dinner',
  Другое: 'meal-other',
};

const DAYS_OF_WEEK = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

function Calendar({ selectedDate, onSelectDate, mealPlan, onAddPlanItem }) {
  // Октябрь 2026 начинается в четверг (индекс 3 в неделе Пн–Вс)
  const leadingEmptyDays = 3;
  const totalDays = 31;

  const cells = [
    ...Array.from({ length: leadingEmptyDays }, (_, i) => ({ key: `empty-${i}`, day: null })),
    ...Array.from({ length: totalDays }, (_, i) => {
      const dayNum = i + 1;
      const dateStr = `2026-10-${String(dayNum).padStart(2, '0')}`;
      return { key: dateStr, day: dayNum, dateStr };
    }),
  ];

  const mealsForSelectedDate = mealPlan.filter((item) => item.date === selectedDate);

  return (
    <aside className="calendar-panel">
      <div className="calendar-header">
        <h3>План питания</h3>
        <span className="calendar-month">Октябрь 2026</span>
      </div>

      <div className="calendar-grid">
        {DAYS_OF_WEEK.map((dayName) => (
          <div key={dayName} className="calendar-weekday">{dayName}</div>
        ))}

        {cells.map((cell) => {
          if (!cell.day) {
            return <div key={cell.key} className="calendar-cell empty" />;
          }
          const dayMeals = mealPlan.filter((m) => m.date === cell.dateStr);
          const isSelected = cell.dateStr === selectedDate;

          return (
            <button
              key={cell.key}
              type="button"
              className={`calendar-cell day ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelectDate(cell.dateStr)}
            >
              <span>{cell.day}</span>
              {dayMeals.length > 0 && (
                <span className="meal-dots">
                  {dayMeals.slice(0, 3).map((meal) => (
                    <span
                      key={meal.id}
                      className={`meal-dot ${MEAL_COLORS[meal.mealType] || 'meal-other'}`}
                    />
                  ))}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="calendar-legend">
        <span><i className="dot meal-breakfast" /> Завтрак</span>
        <span><i className="dot meal-lunch" /> Обед</span>
        <span><i className="dot meal-dinner" /> Ужин</span>
        <span><i className="dot meal-other" /> Другое</span>
      </div>

      <div className="day-schedule">
        <div className="day-schedule-header">
          <h4>Меню на {selectedDate.split('-').reverse().join('.')}</h4>
          <button
            type="button"
            className="btn-mini-plan"
            onClick={() => onAddPlanItem(selectedDate)}
          >
            + В план
          </button>
        </div>

        {mealsForSelectedDate.length === 0 ? (
          <p className="empty-schedule">На выбранный день приёмы пищи не запланированы.</p>
        ) : (
          <ul className="schedule-list">
            {mealsForSelectedDate.map((item) => (
              <li key={item.id} className="schedule-item">
                <span className={`meal-badge ${MEAL_COLORS[item.mealType] || 'meal-other'}`}>
                  {item.mealType}
                </span>
                <div className="schedule-info">
                  <strong>{item.recipeTitle}</strong>
                  <span>{item.time}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}

export default Calendar;