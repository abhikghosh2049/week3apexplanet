
import React, { useState, useCallback } from 'react';
import type { Recipe } from './types';
import { generateRecipe } from './services/geminiService';
import RecipeInput from './components/RecipeInput';
import RecipeDisplay from './components/RecipeDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';

const App: React.FC = () => {
  const [ingredients, setIngredients] = useState<string>('');
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateRecipe = useCallback(async () => {
    if (!ingredients.trim()) {
      setError('Please enter some ingredients.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setRecipe(null);

    try {
      const recipeJsonString = await generateRecipe(ingredients);
      if (!recipeJsonString) {
          throw new Error("Received an empty response from the API.");
      }
      const parsedRecipe: Recipe = JSON.parse(recipeJsonString);
      setRecipe(parsedRecipe);
    } catch (err) {
      console.error('Error generating or parsing recipe:', err);
      setError('Sorry, we couldn\'t generate a recipe. The AI might be busy, or the ingredients were too unusual. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [ingredients]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
            AI Recipe Generator
          </h1>
          <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
            Have ingredients but no ideas? Let AI be your sous-chef.
          </p>
        </header>

        <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-lg border border-gray-200">
          <RecipeInput
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            onSubmit={handleGenerateRecipe}
            isLoading={isLoading}
          />
        </div>

        <div className="mt-10 max-w-3xl mx-auto">
          {isLoading && <LoadingSpinner />}
          {error && <ErrorMessage message={error} />}
          {recipe && !isLoading && <RecipeDisplay recipe={recipe} />}
        </div>
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>Powered by Gemini API</p>
      </footer>
    </div>
  );
};

export default App;
