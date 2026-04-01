import { useState, useEffect } from 'react';
import RecipeList from './components/RecipeList/RecipeList';
import './App.css';

function App() {
  const [recipes, setRecipes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/data/recipes.json')
      .then(response => {
        if (!response.ok) {
          throw new Error(`Fichier non trouvé (status ${response.status})`);
        }
        return response.json();
      })
      .then(data => {
        // Supporte les deux formats : {recipes: [...]} ou tableau direct
        const recipeList = data.recipes || data;
        setRecipes(recipeList);
        setLoading(false);
        setError(null);
      })
      .catch(err => {
        console.error("Erreur fetch :", err);
        setError("Impossible de charger les recettes.\n\nVérifie que :\n• Le fichier existe dans public/data/recipes.json\n• Le JSON est valide");
        setLoading(false);
      });
  }, []);

  // Filtrage
  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Tous' || recipe.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['Tous', ...new Set(recipes.map(r => r.category))];

  if (loading) {
    return <div className="loading">Chargement des recettes...</div>;
  }

  if (error) {
    return (
      <div className="error">
        <h2>❌ Erreur</h2>
        <pre>{error}</pre>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🍳 Mon Livre de Recettes</h1>
        
        <div className="filters">
          <input
            type="text"
            placeholder="Rechercher une recette..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="category-select"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </header>

      <RecipeList recipes={filteredRecipes} />
    </div>
  );
}

export default App;