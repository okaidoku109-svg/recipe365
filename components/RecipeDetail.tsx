import React from 'react';
import { Recipe } from '../types';
import { Clock, Wallet, ArrowLeft, Heart, Utensils } from 'lucide-react';
import { getRecipeImage } from '../utils/imageUtils';

interface RecipeDetailProps {
  recipe: Recipe;
  onBack: () => void;
  isSeniorMode: boolean;
}

const RecipeDetail: React.FC<RecipeDetailProps> = ({ recipe, onBack, isSeniorMode }) => {
  const textSize = isSeniorMode ? 'text-xl' : 'text-base';
  
  return (
    <div className="bg-gradient-to-br from-stone-50 to-white min-h-full pb-10 animate-fade-in">
      <div className="relative h-72 w-full overflow-hidden">
        <img 
          src={getRecipeImage(recipe, 800, 600)} 
          alt={recipe.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            // フォールバック: エラー時はデフォルト画像を表示
            (e.target as HTMLImageElement).src = `https://loremflickr.com/800/600/food,cooking,dish?random=${encodeURIComponent(recipe.name)}`;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
        <button 
          onClick={onBack}
          className="absolute top-4 left-4 glass p-3 rounded-full shadow-lg text-stone-800 hover:bg-white/95 transition-all button-press"
        >
          <ArrowLeft size={22} />
        </button>
        <button 
          className="absolute top-4 right-4 glass p-3 rounded-full shadow-lg text-pink-500 hover:bg-white/95 hover:text-pink-600 transition-all button-press"
        >
          <Heart size={22} />
        </button>
      </div>

      <div className="p-6 -mt-8 bg-white rounded-t-3xl relative shadow-lg">
        <div className="flex flex-wrap gap-2 mb-4">
            {recipe.tags.map((tag, i) => (
                <span key={i} className="px-3 py-1.5 bg-gradient-to-r from-orange-100 to-orange-50 text-orange-800 text-xs font-bold rounded-full shadow-sm border border-orange-200">
                    {tag}
                </span>
            ))}
        </div>
        
        <h2 className={`font-bold text-stone-800 mb-5 ${isSeniorMode ? 'text-3xl' : 'text-2xl'} leading-tight`}>
          {recipe.name}
        </h2>
        
        <div className="flex items-center gap-4 mb-8">
          <div className="flex items-center gap-2 bg-orange-50 px-4 py-2.5 rounded-xl border border-orange-100">
            <Clock className="text-orange-600" size={20} />
            <span className="font-bold text-stone-700">{recipe.cookingTime}分</span>
          </div>
          <div className="flex items-center gap-2 bg-orange-50 px-4 py-2.5 rounded-xl border border-orange-100">
            <Wallet className="text-orange-600" size={20} />
            <span className="font-bold text-stone-700">約{recipe.costPerServing}円</span>
          </div>
        </div>

        <div className="mb-8 bg-gradient-to-br from-stone-50 to-white p-5 rounded-2xl border border-stone-100 shadow-sm">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-stone-800">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Utensils size={18} className="text-orange-600" />
            </div>
            <span>材料 (2人分)</span>
          </h3>
          <ul className={`space-y-3 ${textSize}`}>
            {recipe.ingredients.map((ing, idx) => (
              <li key={idx} className="flex justify-between items-center bg-white p-3 rounded-lg border border-stone-100 shadow-sm hover:border-orange-200 transition-colors">
                <span className="font-medium text-stone-800">{ing.name}</span>
                <span className="font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-md">{ing.amount}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-gradient-to-br from-stone-50 to-white p-5 rounded-2xl border border-stone-100 shadow-sm">
          <h3 className="font-bold text-lg mb-5 flex items-center gap-2 text-stone-800">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Utensils size={18} className="text-orange-600" />
            </div>
            <span>作り方</span>
          </h3>
          <div className="space-y-5">
            {recipe.steps.map((step, idx) => (
              <div key={idx} className="flex gap-4 items-start animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="flex-shrink-0 w-10 h-10 gradient-orange text-white rounded-xl flex items-center justify-center font-bold shadow-md">
                  {idx + 1}
                </div>
                <div className="flex-grow bg-white p-4 rounded-xl border border-stone-100 shadow-sm">
                  <p className={`text-stone-700 leading-relaxed ${textSize}`}>
                    {step}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;