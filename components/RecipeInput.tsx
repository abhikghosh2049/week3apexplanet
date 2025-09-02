
import React from 'react';

interface RecipeInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const RecipeInput: React.FC<RecipeInputProps> = ({ value, onChange, onSubmit, isLoading }) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      onSubmit();
    }
  };
  
  return (
    <div className="flex flex-col gap-4">
      <label htmlFor="ingredients" className="text-lg font-semibold text-gray-700">
        What ingredients do you have?
      </label>
      <textarea
        id="ingredients"
        value={value}
        onChange={onChange}
        onKeyDown={handleKeyDown}
        placeholder="e.g., chicken breast, broccoli, garlic, rice, soy sauce"
        className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out text-base resize-none"
        disabled={isLoading}
      />
      <button
        onClick={onSubmit}
        disabled={isLoading}
        className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed flex items-center justify-center transition-colors duration-200"
      >
        {isLoading ? (
            <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
            </>
        ) : (
          'Generate Recipe'
        )}
      </button>
      <p className="text-center text-sm text-gray-500">
        Tip: Press Ctrl+Enter (or Cmd+Enter) to submit.
      </p>
    </div>
  );
};

export default RecipeInput;
