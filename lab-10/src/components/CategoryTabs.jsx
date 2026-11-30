function CategoryTabs({ categories, activeCategory, onSelectCategory, counts }) {
  return (
    <div className="category-tabs" role="tablist" aria-label="Категории рецептов">
      {categories.map((category) => {
        const isActive = category === activeCategory;
        const count = counts[category] ?? 0;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`tab-btn ${isActive ? 'active' : ''}`}
            onClick={() => onSelectCategory(category)}
          >
            <span>{category}</span>
            <span className="tab-count">{count}</span>
          </button>
        );
      })}
    </div>
  );
}

export default CategoryTabs;