import React, { useState, useEffect } from 'react';
import { WeeklyPlan } from '../types';
import { CheckSquare, Square, Trash2 } from 'lucide-react';

interface ShoppingListProps {
  plan: WeeklyPlan | null;
  isSeniorMode: boolean;
}

interface ShoppingItem {
  name: string;
  amount: string; // simplified, just aggregating by displaying all amounts for now
  checked: boolean;
}

const ShoppingList: React.FC<ShoppingListProps> = ({ plan, isSeniorMode }) => {
  const [items, setItems] = useState<ShoppingItem[]>([]);

  useEffect(() => {
    if (plan) {
      // Very simple aggregation logic for demonstration
      const allIngredients: ShoppingItem[] = [];
      plan.menus.forEach(menu => {
        [menu.mainDish, menu.sideDish, menu.soup].forEach(dish => {
          dish.ingredients.forEach(ing => {
            allIngredients.push({
              name: ing.name,
              amount: ing.amount,
              checked: false
            });
          });
        });
      });
      // In a real app, we would merge duplicates here
      setItems(allIngredients);
    }
  }, [plan]);

  const toggleCheck = (index: number) => {
    const newItems = [...items];
    newItems[index].checked = !newItems[index].checked;
    setItems(newItems);
  };

  if (!plan || items.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-stone-100 animate-fade-in">
        <div className="text-6xl mb-4">🛒</div>
        <p className="text-stone-600 font-medium mb-2">献立を作成すると、自動でリストが作成されます。</p>
        <p className="text-stone-400 text-sm">週間献立から必要な食材をまとめて確認できます</p>
      </div>
    );
  }

  const checkedCount = items.filter(i => i.checked).length;
  const totalCount = items.length;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-stone-100 animate-fade-in">
       <div className="flex items-center justify-between mb-6">
         <h2 className={`font-bold flex items-center gap-3 ${isSeniorMode ? 'text-2xl' : 'text-xl'}`}>
            <div className="p-2 bg-orange-100 rounded-lg">
              <CheckSquare className="text-orange-600" size={24} />
            </div>
            <span>買い物リスト</span>
         </h2>
         {checkedCount > 0 && (
           <div className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-bold">
             {checkedCount}/{totalCount} 完了
           </div>
         )}
       </div>
       
       <div className="space-y-2 mb-6">
         {items.map((item, idx) => (
           <div 
            key={idx} 
            onClick={() => toggleCheck(idx)}
            className={`flex items-center justify-between p-4 rounded-xl cursor-pointer transition-all button-press ${
              item.checked 
                ? 'bg-stone-50 border-2 border-stone-200' 
                : 'bg-white border-2 border-stone-100 hover:border-orange-200 hover:bg-orange-50/50 shadow-sm'
            }`}
           >
             <div className="flex items-center gap-4 flex-grow">
               <div className={`flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center transition-all ${
                 item.checked 
                   ? 'bg-orange-500 text-white' 
                   : 'bg-stone-200 border-2 border-stone-300'
               }`}>
                 {item.checked && (
                   <CheckSquare size={16} className="text-white" />
                 )}
               </div>
               <div className="flex-grow min-w-0">
                 <span className={`${isSeniorMode ? 'text-lg' : 'text-base'} font-medium ${
                   item.checked 
                     ? 'line-through text-stone-400' 
                     : 'text-stone-800'
                 }`}>
                   {item.name}
                 </span>
               </div>
             </div>
             <span className={`text-sm font-bold px-3 py-1 rounded-lg flex-shrink-0 ${
               item.checked 
                 ? 'text-stone-400 bg-stone-100' 
                 : 'text-orange-700 bg-orange-50'
             }`}>
               {item.amount}
             </span>
           </div>
         ))}
       </div>
       
       {checkedCount > 0 && (
         <div className="pt-4 border-t-2 border-stone-100 flex justify-end">
            <button 
              onClick={() => setItems(items.filter(i => !i.checked))}
              className="text-stone-500 text-sm flex items-center gap-2 hover:text-red-600 font-medium bg-stone-50 px-4 py-2 rounded-full hover:bg-red-50 transition-all button-press"
            >
              <Trash2 size={16} /> チェック済みを削除 ({checkedCount})
            </button>
         </div>
       )}
    </div>
  );
};

export default ShoppingList;