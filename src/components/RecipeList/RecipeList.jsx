import RecipeCard from '../RecipeCard/RecipeCard';

function RecipeList({ recipes }) {
  return (
    <div className="recipe-list">
      {recipes.length > 0 ? (
        recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))
      ) : (
        <p className="no-results">Aucune recette trouvée...</p>
      )}
    </div>
  );
}

export default RecipeList;