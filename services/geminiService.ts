
import { GoogleGenAI, Type } from "@google/genai";

// Assume process.env.API_KEY is available in the environment
const API_KEY = process.env.API_KEY as string;
if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const recipeSchema = {
  type: Type.OBJECT,
  properties: {
    recipeName: {
      type: Type.STRING,
      description: 'The creative and appealing name of the recipe.'
    },
    description: {
      type: Type.STRING,
      description: 'A brief, enticing description of the dish.'
    },
    servings: {
      type: Type.STRING,
      description: 'The number of servings this recipe makes, e.g., "4 servings".'
    },
    prepTime: {
        type: Type.STRING,
        description: 'The preparation time, e.g., "15 minutes".'
    },
    cookTime: {
        type: Type.STRING,
        description: 'The cooking time, e.g., "30 minutes".'
    },
    totalTime: {
        type: Type.STRING,
        description: 'The total time from start to finish, e.g., "45 minutes".'
    },
    ingredients: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING
      },
      description: 'A list of all ingredients with quantities, e.g., "1 cup of flour".'
    },
    instructions: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING
      },
      description: 'A list of step-by-step instructions for preparing the dish.'
    },
  },
  required: ['recipeName', 'description', 'servings', 'prepTime', 'cookTime', 'totalTime', 'ingredients', 'instructions']
};


export const generateRecipe = async (ingredients: string): Promise<string> => {
  const prompt = `
    You are a creative and experienced chef. Your task is to generate a delicious recipe based on a list of ingredients provided by the user. 
    You must only use the provided ingredients, but you can assume standard pantry items like salt, pepper, oil, and water are available.
    The recipe should be clear, concise, and easy for a home cook to follow.

    Ingredients provided by the user: ${ingredients}

    Generate a complete recipe.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
        temperature: 0.8,
        topP: 0.95,
      },
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate recipe from the API.");
  }
};
