import { useState } from 'react';

function RecipeModal({ isOpen, onClose, onAddRecipe, categories, cuisines }) {
  const availableCategories = categories.filter((c) => c !== 'Все рецепты');
  const availableCuisines = cuisines.filter((c) => c !== 'Все кухни');

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(availableCategories[0] || 'Завтраки');
  const [cuisine, setCuisine] = useState(availableCuisines[0] || 'Европейская');
  const [ingredientsText, setIngredientsText] = useState('');
  const [time, setTime] = useState('25');
  const [calories, setCalories] = useState('350');
  const [difficulty, setDifficulty] = useState('Лёгкий');
  const [steps, setSteps] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedSteps = steps.trim();
    const ingredientsList = ingredientsText
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    if (!trimmedTitle) {
      setError('Введите название блюда.');
      return;
    }
    if (ingredientsList.length === 0) {
      setError('Укажите хотя бы один ингредиент через запятую.');
      return;
    }
    if (Number(time) <= 0 || Number(calories) <= 0) {
      setError('Время приготовления и калорийность должны быть больше нуля.');
      return;
    }
    if (!trimmedSteps) {
      setError('Опишите процесс приготовления блюда.');
      return;
    }

    onAddRecipe({
      title: trimmedTitle,
      category,
      cuisine,
      ingredients: ingredientsList,
      time: Number(time),
      calories: Number(calories),
      difficulty,
      steps: trimmedSteps,
    });

    setTitle('');
    setIngredientsText('');
    setTime('25');
    setCalories('350');
    setDifficulty('Лёгкий');
    setSteps('');
    setError('');
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-window"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2 id="modal-title">Новый рецепт</h2>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Закрыть">
            ✕
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          {error && <div className="form-error">{error}</div>}

          <label className="form-field">
            <span>Название блюда *</span>
            <input
              type="text"
              placeholder="Например: Тыквенный крем-суп"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>

          <div className="form-row">
            <label className="form-field">
              <span>Категория *</span>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {availableCategories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </label>

            <label className="form-field">
              <span>Кухня</span>
              <select value={cuisine} onChange={(e) => setCuisine(e.target.value)}>
                {availableCuisines.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </label>
          </div>

          <label className="form-field">
            <span>Ингредиенты (через запятую) *</span>
            <input
              type="text"
              placeholder="Тыква, сливки, лук, чеснок, специи"
              value={ingredientsText}
              onChange={(e) => setIngredientsText(e.target.value)}
            />
          </label>

          <div className="form-row three-cols">
            <label className="form-field">
              <span>Время (мин) *</span>
              <input
                type="number"
                min="1"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </label>

            <label className="form-field">
              <span>Калории (ккал) *</span>
              <input
                type="number"
                min="1"
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
              />
            </label>

            <label className="form-field">
              <span>Сложность</span>
              <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                <option value="Лёгкий">Лёгкий</option>
                <option value="Средний">Средний</option>
                <option value="Сложный">Сложный</option>
              </select>
            </label>
          </div>

          <label className="form-field">
            <span>Процесс приготовления *</span>
            <textarea
              rows="3"
              placeholder="Опишите пошаговое приготовление..."
              value={steps}
              onChange={(e) => setSteps(e.target.value)}
            />
          </label>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Отмена
            </button>
            <button type="submit" className="btn-add-recipe">
              Сохранить рецепт
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RecipeModal;