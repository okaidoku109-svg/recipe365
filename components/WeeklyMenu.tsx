
import React, { useState } from 'react';
import { WeeklyPlan, DailyMenu, Recipe } from '../types';
import { Clock, Wallet, ChevronRight, RefreshCw, UtensilsCrossed } from 'lucide-react';
import FridgeSearch from './FridgeSearch';
import { getWeekInfoString } from '../utils/weekUtils';
import { getRecipeImage } from '../utils/imageUtils';

interface WeeklyMenuProps {
  plan: WeeklyPlan | null;
  isLoading: boolean;
  onRegenerate: () => void;
  onSelectRecipe: (recipe: Recipe) => void;
  isSeniorMode: boolean;
}

const WeeklyMenu: React.FC<WeeklyMenuProps> = ({ plan, isLoading, onRegenerate, onSelectRecipe, isSeniorMode }) => {
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-6 animate-fade-in">
        <div className="relative">
          <div className="absolute inset-0 bg-orange-200 rounded-full blur-xl opacity-50 animate-pulse"></div>
          <RefreshCw className="animate-spin text-orange-500 relative" size={56} />
        </div>
        <div className="text-center space-y-2">
          <p className="text-xl text-stone-700 font-bold">献立を考えています...</p>
          <p className="text-sm text-stone-500">栄養バランスと予算を計算中</p>
        </div>
        <div className="w-64 h-1 bg-stone-200 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-orange-400 to-orange-600 rounded-full animate-pulse" style={{ width: '60%' }}></div>
        </div>
      </div>
    );
  }

  const RecipeCompactCard = ({ recipe, type }: { recipe: Recipe, type: string }) => (
    <div 
      onClick={() => onSelectRecipe(recipe)}
      className="bg-white rounded-xl p-4 shadow-sm border border-stone-100 flex gap-4 items-center cursor-pointer card-hover button-press group"
    >
      <div className="w-20 h-20 bg-stone-200 rounded-xl overflow-hidden flex-shrink-0 relative shadow-md group-hover:shadow-lg transition-shadow">
        <img 
          src={getRecipeImage(recipe, 200, 200)}
          alt={recipe.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          loading="lazy"
          onError={(e) => {
            // フォールバック: エラー時はデフォルト画像を表示
            (e.target as HTMLImageElement).src = `https://loremflickr.com/200/200/food,meal,dish?random=${encodeURIComponent(recipe.name)}`;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </div>
      <div className="flex-grow min-w-0">
        <div className="text-xs font-bold text-orange-600 uppercase tracking-wider mb-1.5 px-2 py-0.5 bg-orange-50 rounded-md inline-block">
          {type}
        </div>
        <h3 className={`font-bold text-stone-800 mb-2 group-hover:text-orange-600 transition-colors ${isSeniorMode ? 'text-xl' : 'text-lg'}`}>
          {recipe.name}
        </h3>
        <div className="flex items-center gap-4 text-stone-500 text-sm">
          <span className="flex items-center gap-1.5 bg-stone-50 px-2 py-1 rounded-md">
            <Clock size={14} className="text-orange-500" /> 
            <span className="font-medium">{recipe.cookingTime}分</span>
          </span>
          <span className="flex items-center gap-1.5 bg-stone-50 px-2 py-1 rounded-md">
            <Wallet size={14} className="text-orange-500" /> 
            <span className="font-medium">¥{recipe.costPerServing}</span>
          </span>
        </div>
      </div>
      <ChevronRight className="text-stone-300 group-hover:text-orange-500 group-hover:translate-x-1 transition-all flex-shrink-0" />
    </div>
  );

  const MenuSet = ({ menu, title, subtitle, cuisineType }: { menu: DailyMenu, title: string, subtitle: string, cuisineType: string }) => {
    let bgColor = "bg-orange-100";
    let titleColor = "text-orange-900";
    
    if (cuisineType === "洋食") {
      bgColor = "bg-yellow-100";
      titleColor = "text-yellow-900";
    } else if (cuisineType === "中華") {
      bgColor = "bg-red-100";
      titleColor = "text-red-900";
    } else if (cuisineType === "和食") {
      bgColor = "bg-green-100";
      titleColor = "text-green-900";
    }

    return (
      <div className="animate-fade-in mb-10">
         <div className={`${bgColor} rounded-2xl p-6 mb-6 shadow-lg relative overflow-hidden`}>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                  <div>
                      <h2 className={`font-bold ${titleColor} mb-2 ${isSeniorMode ? 'text-2xl' : 'text-xl'} drop-shadow-sm`}>
                          {title}
                      </h2>
                      <p className={`${titleColor} opacity-90 font-medium`}>
                          {subtitle}
                      </p>
                  </div>
                  <span className={`px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-sm font-bold text-sm ${titleColor} shadow-md`}>
                      {cuisineType}
                  </span>
              </div>
              
              <div className={`flex items-center gap-4 ${titleColor} font-medium bg-white/70 backdrop-blur-sm p-4 rounded-xl inline-flex shadow-sm`}>
                <div className="flex items-center gap-2">
                  <Clock size={18} className="text-orange-600" /> 
                  <span className="font-bold">合計 {menu.mainDish.cookingTime + menu.sideDish.cookingTime + menu.soup.cookingTime}分</span>
                </div>
                <div className={`w-px h-5 bg-current opacity-30`}></div>
                <div className="flex items-center gap-2">
                  <Wallet size={18} className="text-orange-600" /> 
                  <span className="font-bold">約 {menu.mainDish.costPerServing + menu.sideDish.costPerServing + menu.soup.costPerServing}円/人</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <RecipeCompactCard recipe={menu.mainDish} type="主菜" />
            <RecipeCompactCard recipe={menu.sideDish} type="副菜" />
            <RecipeCompactCard recipe={menu.soup} type="汁物" />
          </div>
      </div>
    );
  };

  const renderMenu = () => {
    if (!plan) {
      return (
        <div className="text-center py-12 bg-white rounded-2xl shadow-md border border-stone-100 mb-8 relative overflow-hidden animate-fade-in">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-400"></div>
          <div className="text-6xl mb-4">🍽️</div>
          <p className="text-stone-600 mb-2 font-bold text-lg">まだ献立がありません</p>
          <p className="text-stone-400 text-sm mb-8">ボタンを押して、あなたにぴったりの献立を作成しましょう</p>
          <button 
            onClick={onRegenerate}
            className="gradient-orange text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105 button-press"
          >
            <span className="flex items-center gap-2">
              <UtensilsCrossed size={20} />
              献立を作成する
            </span>
          </button>
        </div>
      );
    }

    const currentMenu = plan.menus[selectedDayIndex];

    return (
      <div>
        {/* Week Info */}
        <div className="mb-4 text-center">
          <p className="text-sm text-stone-500 font-medium">
            {getWeekInfoString()}の献立
          </p>
        </div>

        {/* Weekly Tabs */}
        <div className="flex overflow-x-auto no-scrollbar gap-3 pb-3 pt-2 mb-6">
          {plan.menus.map((menu, index) => (
            <button
              key={index}
              onClick={() => setSelectedDayIndex(index)}
              className={`flex-shrink-0 px-6 py-3 rounded-xl font-bold transition-all button-press ${
                selectedDayIndex === index 
                  ? 'gradient-orange text-white shadow-lg transform scale-105' 
                  : 'bg-white text-stone-600 border-2 border-stone-200 hover:border-orange-300 hover:bg-orange-50'
              }`}
            >
              <div className="flex flex-col items-center gap-1">
                  <span className={selectedDayIndex === index ? 'text-base' : 'text-sm'}>{menu.day}</span>
                  <span className={`text-[10px] font-normal ${selectedDayIndex === index ? 'text-orange-100' : 'text-stone-400'}`}>
                    {menu.cuisineType}
                  </span>
              </div>
            </button>
          ))}
        </div>

        {/* Standard Weekly Menu Display */}
        <MenuSet 
          menu={currentMenu} 
          title={`${currentMenu.day}曜日の献立`} 
          subtitle="一汁二菜のバランス献立"
          cuisineType={currentMenu.cuisineType}
        />

        {/* Actions */}
        <div className="pt-6 flex justify-center">
          <button 
            onClick={onRegenerate}
            className="text-stone-500 text-sm flex items-center gap-2 hover:text-orange-600 font-medium bg-stone-50 px-4 py-2 rounded-full hover:bg-orange-50 transition-all button-press"
          >
            <RefreshCw size={16} className="hover:rotate-180 transition-transform duration-500" />
            献立を作り直す
          </button>
        </div>
      </div>
    );
  };

  return (
    <div>
       {renderMenu()}
       
       <div className="relative my-10">
         <div className="absolute inset-0 flex items-center">
           <div className="w-full border-t-2 border-stone-200"></div>
         </div>
         <div className="relative flex justify-center">
           <span className="bg-gradient-to-br from-stone-50 via-orange-50/30 to-stone-50 px-4 text-stone-400 text-sm">または</span>
         </div>
       </div>

       {/* Embedded Fridge Search */}
       <FridgeSearch onSelectRecipe={onSelectRecipe} isSeniorMode={isSeniorMode} />
    </div>
  );
};

export default WeeklyMenu;
