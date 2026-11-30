function SearchBar({
  searchQuery,
  onSearchChange,
  selectedCuisine,
  onCuisineChange,
  cuisines,
}) {
  return (
    <div className="search-bar">
      <div className="search-input-wrap">
        <span className="search-icon" aria-hidden="true">🔍</span>
        <input
          type="text"
          className="search-input"
          placeholder="Поиск рецептов, ингредиентов..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button
            type="button"
            className="clear-search-btn"
            onClick={() => onSearchChange('')}
            aria-label="Очистить поиск"
          >
            ✕
          </button>
        )}
      </div>

      <select
        className="cuisine-select"
        aria-label="Выбор кухни"
        value={selectedCuisine}
        onChange={(e) => onCuisineChange(e.target.value)}
      >
        {cuisines.map((cuisine) => (
          <option key={cuisine} value={cuisine}>
            {cuisine}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SearchBar;