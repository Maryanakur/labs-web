import { useState, useEffect } from 'react';
import {
  NAV_ITEMS,
  CUISINES,
  CATEGORIES,
  INITIAL_RECIPES,
  INITIAL_MEAL_PLAN,
} from './data/initialData';
import Sidebar from './components/Sidebar';
import SearchBar from './components/SearchBar';
import CategoryTabs from './components/CategoryTabs';
import AddRecipeButton from './components/AddRecipeButton';
import RecipeModal from './components/RecipeModal';
import Calendar from './components/Calendar';
import './App.css';

function App() {
  const [recipes, setRecipes] = useState(() => {
    const saved = localStorage.getItem('mealplanner_recipes');
    return saved ? JSON.parse(saved) : INITIAL_RECIPES;
  });

  const [mealPlan, setMealPlan] = useState(() => {
    const saved = localStorage.getItem('mealplanner_plan');
    return saved ? JSON.parse(saved) : INITIAL_MEAL_PLAN;
  });

  const [activeSection, setActiveSection] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('Все кухни');
  const [activeCategory, setActiveCategory] = useState('Все рецепты');
  const [selectedDate, setSelectedDate] = useState('2026-10-16');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    localStorage.setItem('mealplanner_recipes', JSON.stringify(recipes));
  }, [recipes]);

  useEffect(() => {
    localStorage.setItem('mealplanner_plan', JSON.stringify(mealPlan));
  }, [mealPlan]);

  useEffect(() => {
    document.title = `MealPlanner — ${activeCategory}`;
  }, [activeCategory]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(''), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const categoryCounts = CATEGORIES.reduce((acc, category) => {
    acc[category] =
      category === 'Все рецепты'
        ? recipes.length
        : recipes.filter((r) => r.category === category).length;
    return acc;
  }, {});

  const filteredRecipes = recipes.filter((recipe) => {
    if (activeSection === 'favorites' && !recipe.favorite) {
      return false;
    }
    const matchesCategory =
      activeCategory === 'Все рецепты' || recipe.category === activeCategory;
    const matchesCuisine =
      selectedCuisine === 'Все кухни' || recipe.cuisine === selectedCuisine;

    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      recipe.title.toLowerCase().includes(q) ||
      recipe.ingredients.some((ing) => ing.toLowerCase().includes(q));

    return matchesCategory && matchesCuisine && matchesQuery;
  });

  const handleToggleFavorite = (id) => {
    setRecipes((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, favorite: !item.favorite } : item
      )
    );
  };

  const handleAddRecipe = (newRecipeData) => {
    const created = {
      ...newRecipeData,
      id: Date.now(),
      rating: 5.0,
      favorite: false,
      color: '#e0e7ff',
      emoji: '🍽️',
    };
    setRecipes((prev) => [created, ...prev]);
    setToastMessage(`Рецепт «${created.title}» добавлен!`);
  };

  const handleScheduleRecipe = (recipe, date = selectedDate) => {
    const mealTypeByCategory = {
      Завтраки: 'Завтрак',
      Обеды: 'Обед',
      Ужины: 'Ужин',
    };
    const newEntry = {
      id: Date.now(),
      date,
      mealType: mealTypeByCategory[recipe.category] || 'Другое',
      time: '12:30',
      recipeTitle: recipe.title,
    };
    setMealPlan((prev) => [...prev, newEntry]);
    setToastMessage(`«${recipe.title}» добавлено в план на ${date}`);
  };

  const handleQuickPlanForDate = (date) => {
    const baseRecipe = filteredRecipes[0] || recipes[0];
    if (baseRecipe) {
      handleScheduleRecipe(baseRecipe, date);
    }
  };

  const favoritesCount = recipes.filter((r) => r.favorite).length;

  return (
    <div className="app-layout">
      <Sidebar
        items={NAV_ITEMS}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        favoritesCount={favoritesCount}
      />

      <main className="main-content">
        <header className="top-bar">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCuisine={selectedCuisine}
            onCuisineChange={setSelectedCuisine}
            cuisines={CUISINES}
          />
          <AddRecipeButton onClick={() => setIsModalOpen(true)} />
        </header>

        {toastMessage && (
          <div className="toast-banner" role="status">
            {toastMessage}
          </div>
        )}

        <CategoryTabs
          categories={CATEGORIES}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          counts={categoryCounts}
        />

        <section className="hero-banner">
          <div>
            <span className="hero-pill">Меню на день</span>
            <h1>Полезные рецепты на каждый день</h1>
            <p>
              Быстрые, вкусные и сбалансированные блюда для вашего здорового образа жизни.
            </p>
          </div>
          <div className="hero-stats">
            <div>
              <strong>{recipes.length}</strong>
              <span>Рецептов</span>
            </div>
            <div>
              <strong>{favoritesCount}</strong>
              <span>В избранном</span>
            </div>
          </div>
        </section>

        <section className="recipes-section">
          <div className="section-head">
            <h2>
              {activeSection === 'favorites' ? 'Избранные рецепты' : 'Каталог рецептов'}
            </h2>
            <span className="results-count">Найдено: {filteredRecipes.length}</span>
          </div>

          {filteredRecipes.length === 0 ? (
            <div className="empty-state">
              <p>По вашему запросу рецепты не найдены.</p>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCuisine('Все кухни');
                  setActiveCategory('Все рецепты');
                  setActiveSection('home');
                }}
              >
                Сбросить фильтры
              </button>
            </div>
          ) : (
            <div className="recipes-grid">
              {filteredRecipes.map((recipe) => (
                <article key={recipe.id} className="recipe-card">
                  <div
                    className="recipe-cover"
                    style={{ backgroundColor: recipe.color }}
                  >
                    <span className="recipe-emoji" aria-hidden="true">{recipe.emoji}</span>
                    <button
                      type="button"
                      className={`fav-btn ${recipe.favorite ? 'active' : ''}`}
                      onClick={() => handleToggleFavorite(recipe.id)}
                      aria-label="Добавить в избранное"
                    >
                      {recipe.favorite ? '❤️' : '🤍'}
                    </button>
                  </div>

                  <div className="recipe-body">
                    <div className="recipe-tags">
                      <span className="tag-cat">{recipe.category}</span>
                      <span className="tag-diff">{recipe.difficulty}</span>
                    </div>

                    <h3 className="recipe-title">{recipe.title}</h3>
                    <p className="recipe-cuisine">Кухня: {recipe.cuisine}</p>

                    <div className="recipe-meta">
                      <span>⏱ {recipe.time} мин</span>
                      <span>🔥 {recipe.calories} ккал</span>
                      <span>⭐ {recipe.rating}</span>
                    </div>

                    <div className="recipe-card-actions">
                      <button
                        type="button"
                        className="btn-outline"
                        onClick={() => setSelectedRecipe(recipe)}
                      >
                        Подробнее
                      </button>
                      <button
                        type="button"
                        className="btn-plan"
                        onClick={() => handleScheduleRecipe(recipe)}
                      >
                        + В план
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {selectedRecipe && (
          <div className="modal-backdrop" onClick={() => setSelectedRecipe(null)}>
            <div className="modal-window" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>{selectedRecipe.emoji} {selectedRecipe.title}</h2>
                <button
                  type="button"
                  className="modal-close"
                  onClick={() => setSelectedRecipe(null)}
                >
                  ✕
                </button>
              </div>
              <p className="detail-meta">
                {selectedRecipe.category} · {selectedRecipe.cuisine} · {selectedRecipe.time} мин · {selectedRecipe.calories} ккал
              </p>
              <h4 className="detail-subtitle">Ингредиенты:</h4>
              <ul className="ingredients-list">
                {selectedRecipe.ingredients.map((ing, i) => (
                  <li key={i}>{ing}</li>
                ))}
              </ul>
              <h4 className="detail-subtitle">Приготовление:</h4>
              <p className="detail-steps">{selectedRecipe.steps}</p>
            </div>
          </div>
        )}
      </main>

      <Calendar
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
        mealPlan={mealPlan}
        onAddPlanItem={handleQuickPlanForDate}
      />

      <RecipeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddRecipe={handleAddRecipe}
        categories={CATEGORIES}
        cuisines={CUISINES}
      />
    </div>
  );
}

export default App;