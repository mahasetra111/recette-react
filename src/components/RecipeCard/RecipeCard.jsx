import './RecipeCard.css';

function RecipeCard({ recipe }) {
  return (
    <div className="recipe-card">
      <img 
        src={recipe.image} 
        alt={recipe.name} 
        className="recipe-image" 
      />
      
      <div className="recipe-content">
        <div className="recipe-header">
          <h3>{recipe.name}</h3>
          <span className="category">{recipe.category}</span>
        </div>

        <div className="recipe-info">
          <span className="duration">⏱ {recipe.duration} min</span>
        </div>

        <div className="ingredients">
          <h4>Ingrédients :</h4>
          <ul>
            {recipe.ingredients.slice(0, 5).map((ing, index) => (
              <li key={index}>• {ing}</li>
            ))}
            {recipe.ingredients.length > 5 && <li className="more">...</li>}
          </ul>
        </div>

        <button className="view-btn">Voir la recette complète</button>
      </div>
    </div>
  );
}

export default RecipeCard;