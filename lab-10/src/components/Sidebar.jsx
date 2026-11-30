function Sidebar({ items, activeSection, onSelectSection, favoritesCount }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-logo" aria-hidden="true">🍳</span>
        <div>
          <div className="brand-title">MealPlanner</div>
          <div className="brand-subtitle">Вкусные идеи каждый день</div>
        </div>
      </div>

      <nav className="sidebar-nav" aria-label="Основная навигация">
        {items.map((item) => {
          const isActive = item.id === activeSection;
          return (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => onSelectSection(item.id)}
            >
              <span className="nav-icon" aria-hidden="true">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
              {item.id === 'favorites' && (
                <span className="nav-badge">{favoritesCount}</span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-profile">
        <div className="profile-avatar">АС</div>
        <div>
          <div className="profile-name">Анна Смирнова</div>
          <div className="profile-role">Пользователь</div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;