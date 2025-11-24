
import React, { useState } from 'react';
import { suggestRecipesFromFridge } from '../services/geminiService';
import { Recipe } from '../types';
import { Search, Plus, X, Loader2, ChefHat, Utensils, Clock } from 'lucide-react';
import { getRecipeImage } from '../utils/imageUtils';

interface FridgeSearchProps {
  onSelectRecipe: (recipe: Recipe) => void;
  isSeniorMode: boolean;
}

const CATEGORIES = [
  { name: '豚肉', emoji: '🐷' },
  { name: '鶏肉', emoji: '🐔' },
  { name: '卵', emoji: '🥚' },
  { name: '魚', emoji: '🐟' },
  { name: '野菜', emoji: '🥬' },
  { name: '麺', emoji: '🍜' },
  { name: 'ごはん', emoji: '🍚' },
  { name: 'レンチン', emoji: '⚡' },
];

const FridgeSearch: React.FC<FridgeSearchProps> = ({ onSelectRecipe, isSeniorMode }) => {
  const [input, setInput] = useState('');
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleAdd = () => {
    if (input.trim()) {
      setIngredients([...ingredients, input.trim()]);
      setInput('');
    }
  };

  const fetchRecipes = async (items: string[]) => {
    if (items.length === 0) return;
    setIsLoading(true);
    try {
      const results = await suggestRecipesFromFridge(items);
      setRecipes(results);
    } catch (error) {
      console.error(error);
      alert("レシピの検索に失敗しました。");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = () => {
    fetchRecipes(ingredients);
  };

  const handleCategorySelect = (categoryName: string) => {
    const newIngredients = [categoryName];
    setIngredients(newIngredients);
    fetchRecipes(newIngredients);
  };

  const removeIngredient = (index: number) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const getCuisineBadgeStyle = (type?: string) => {
    switch (type) {
      case '洋食':
        return 'bg-yellow-100 text-yellow-800';
      case '中華':
        return 'bg-red-100 text-red-800';
      case '和食':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-stone-100 text-stone-600';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-stone-100 animate-fade-in">
        <h2 className={`font-bold mb-6 flex items-center gap-3 ${isSeniorMode ? 'text-2xl' : 'text-xl'}`}>
          <div className="p-2 bg-orange-100 rounded-lg">
            <Utensils className="text-orange-600" size={24} />
          </div>
          <span>食材からレシピを探す</span>
        </h2>

        {/* Quick Categories */}
        <div className="mb-6">
          <p className="text-sm text-stone-600 mb-3 font-bold flex items-center gap-2">
            <span>🔥</span>
            <span>人気の食材・カテゴリー</span>
          </p>
          <div className="grid grid-cols-4 gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                onClick={() => handleCategorySelect(cat.name)}
                className="flex flex-col items-center justify-center p-3 bg-gradient-to-br from-stone-50 to-white border-2 border-stone-200 rounded-xl hover:bg-orange-50 hover:border-orange-400 transition-all button-press shadow-sm hover:shadow-md"
              >
                <span className="text-3xl mb-2">{cat.emoji}</span>
                <span className="text-xs font-bold text-stone-700 whitespace-nowrap">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
        
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-stone-200"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="bg-white px-3 text-stone-400 text-xs">または</span>
          </div>
        </div>

        <p className="text-sm text-stone-600 mb-3 font-bold">冷蔵庫の中身を入力して検索</p>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            placeholder="例：大根、豚肉、卵"
            className="flex-grow p-3.5 border-2 border-stone-200 rounded-xl focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none bg-white shadow-sm transition-all"
          />
          <button 
            onClick={handleAdd}
            className="bg-stone-800 text-white p-3.5 rounded-xl hover:bg-stone-700 shadow-md transition-all button-press"
          >
            <Plus size={22} />
          </button>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6 min-h-[40px] p-3 bg-stone-50 rounded-xl border border-stone-100">
          {ingredients.length > 0 ? (
            ingredients.map((ing, idx) => (
              <span key={idx} className="bg-gradient-to-r from-orange-100 to-orange-50 text-orange-800 px-4 py-2 rounded-full flex items-center gap-2 animate-fade-in font-medium shadow-sm border border-orange-200">
                {ing}
                <button 
                  onClick={() => removeIngredient(idx)} 
                  className="hover:text-orange-600 hover:bg-orange-200 rounded-full p-0.5 transition-colors"
                >
                  <X size={14} />
                </button>
              </span>
            ))
          ) : (
             <span className="text-stone-400 text-sm flex items-center w-full justify-center py-2">食材を入力するか、上のボタンから選択してください</span>
          )}
        </div>

        <button
          onClick={handleSearch}
          disabled={ingredients.length === 0 || isLoading}
          className="w-full gradient-orange text-white py-4 rounded-xl font-bold shadow-lg disabled:bg-stone-300 disabled:cursor-not-allowed flex justify-center items-center gap-2 hover:shadow-xl transition-all button-press disabled:hover:shadow-lg"
        >
          {isLoading ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              <span>検索中...</span>
            </>
          ) : (
            <>
              <Search size={20} />
              <span>レシピを検索する</span>
            </>
          )}
        </button>
      </div>

      {/* Results */}
      <div className="space-y-4">
        {recipes.length > 0 && (
          <div className="flex items-center gap-3 mb-4 animate-fade-in">
            <div className="p-2 bg-orange-100 rounded-lg">
              <ChefHat className="text-orange-600" size={20} />
            </div>
            <h3 className={`font-bold text-stone-800 ${isSeniorMode ? 'text-xl' : 'text-lg'}`}>
              提案レシピ ({recipes.length}件)
            </h3>
          </div>
        )}
        
        {recipes.map((recipe, index) => (
          <div 
            key={recipe.id}
            onClick={() => onSelectRecipe(recipe)}
            className="bg-white rounded-xl overflow-hidden shadow-md border border-stone-100 cursor-pointer card-hover button-press animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="h-48 bg-stone-200 relative overflow-hidden">
               <img 
                src={getRecipeImage(recipe, 400, 200)}
                alt={recipe.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                loading="lazy"
                onError={(e) => {
                  // フォールバック: エラー時はデフォルト画像を表示
                  (e.target as HTMLImageElement).src = `https://loremflickr.com/400/200/food,dish?random=${encodeURIComponent(recipe.name)}`;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-3 right-3 glass text-white px-3 py-1.5 rounded-lg text-xs font-bold backdrop-blur-sm flex items-center gap-1.5">
                <Clock size={14} />
                {recipe.cookingTime}分
              </div>
              {recipe.cuisineType && (
                <div className={`absolute top-3 left-3 px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg ${getCuisineBadgeStyle(recipe.cuisineType)}`}>
                  {recipe.cuisineType}
                </div>
              )}
            </div>
            <div className="p-5">
              <h3 className={`font-bold mb-2 text-stone-800 group-hover:text-orange-600 transition-colors ${isSeniorMode ? 'text-xl' : 'text-lg'}`}>
                {recipe.name}
              </h3>
              <p className="text-stone-500 text-sm line-clamp-2 mb-4 leading-relaxed">{recipe.description}</p>
              <div className="flex items-center gap-2 text-orange-600 text-sm font-bold bg-orange-50 px-3 py-2 rounded-lg inline-flex">
                 <ChefHat size={16} />
                 <span>材料費目安: ¥{recipe.costPerServing}/人</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FridgeSearch;
