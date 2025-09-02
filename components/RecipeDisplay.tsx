
import React from 'react';
import type { Recipe } from '../types';

interface RecipeDisplayProps {
  recipe: Recipe;
}

const InfoPill: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <div className="text-center bg-gray-100 p-3 rounded-lg">
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <p className="text-base font-semibold text-gray-800">{value}</p>
    </div>
);


const RecipeDisplay: React.FC<RecipeDisplayProps> = ({ recipe }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden animate-fade-in">
      <div className="p-6 md:p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">{recipe.recipeName}</h2>
        <p className="text-gray-600 mb-6">{recipe.description}</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <InfoPill label="Servings" value={recipe.servings} />
            <InfoPill label="Prep Time" value={recipe.prepTime} />
            <InfoPill label="Cook Time" value={recipe.cookTime} />
            <InfoPill label="Total Time" value={recipe.totalTime} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b-2 border-indigo-200 pb-2">Ingredients</h3>
            <ul className="space-y-2 list-disc list-inside text-gray-700">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b-2 border-indigo-200 pb-2">Instructions</h3>
            <ol className="space-y-4 list-decimal list-inside text-gray-700">
              {recipe.instructions.map((instruction, index) => (
                <li key={index} className="pl-2">
                    <span className="font-semibold text-gray-800">Step {index + 1}:</span> {instruction}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDisplay;
