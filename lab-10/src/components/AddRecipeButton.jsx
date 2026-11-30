function AddRecipeButton({ onClick }) {
  return (
    <button type="button" className="btn-add-recipe" onClick={onClick}>
      <span aria-hidden="true">+</span>
      <span>Добавить рецепт</span>
    </button>
  );
}

export default AddRecipeButton;