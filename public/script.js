// public/script.js

const recipeForm = document.getElementById('recipeForm');
const recipeList = document.getElementById('recipeList');

// Fetch all recipes from the server and display
async function fetchRecipes() {
    try {
        const res = await fetch('/api/recipes');
        const recipes = await res.json();
        recipeList.innerHTML = ''; // clear the list
        recipes.forEach(recipe => {
            const li = document.createElement('li');
            li.innerHTML = `
                <strong>${recipe.title}</strong><br>
                <em>Ingredients:</em> ${recipe.ingredients}<br>
                <em>Instructions:</em> ${recipe.instructions}
            `;
            recipeList.appendChild(li);
        });
    } catch (err) {
        console.error('Error fetching recipes:', err);
    }
}

// Handle form submission to add a new recipe
recipeForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const title = document.getElementById('title').value;
    const ingredients = document.getElementById('ingredients').value;
    const instructions = document.getElementById('instructions').value;

    try {
        const res = await fetch('/api/recipes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, ingredients, instructions })
        });

        if (res.ok) {
            recipeForm.reset(); // clear the form
            fetchRecipes(); // refresh the recipe list
        } else {
            console.error('Failed to add recipe');
        }
    } catch (err) {
        console.error('Error adding recipe:', err);
    }
});

// Load recipes when page loads
fetchRecipes();
