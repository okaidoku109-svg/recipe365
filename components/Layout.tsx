import React from 'react';
import { Home, ShoppingCart, Heart, User } from 'lucide-react';
import { ViewState } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  isSeniorMode: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, currentView, onChangeView, isSeniorMode }) => {
  const textSize = isSeniorMode ? 'text-lg' : 'text-base';

  return (
    <div className={`min-h-screen flex flex-col bg-gradient-to-br from-stone-50 via-orange-50/30 to-stone-50 text-stone-800 ${textSize}`}>
      {/* Header */}
      <header className="gradient-orange text-white p-4 sticky top-0 z-10 shadow-lg backdrop-blur-sm">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-xl">
              <span className="text-2xl">🍱</span>
            </div>
            <h1 className={`font-bold ${isSeniorMode ? 'text-3xl' : 'text-2xl'} drop-shadow-sm`}>
              かんたん献立365
            </h1>
          </div>
          <div className="bg-white/20 px-3 py-1.5 rounded-full text-orange-50 text-xs font-medium backdrop-blur-sm">
            {isSeniorMode ? '見やすいモード' : '通常モード'}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-4 pb-24 max-w-4xl mx-auto w-full">
        <div className="animate-fade-in">
          {children}
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 glass border-t border-stone-200/50 pb-safe shadow-lg backdrop-blur-md">
        <div className="flex justify-around max-w-4xl mx-auto">
          <button 
            onClick={() => onChangeView(ViewState.DASHBOARD)}
            className={`flex flex-col items-center p-3 w-full transition-all duration-200 ${
              currentView === ViewState.DASHBOARD 
                ? 'text-orange-600 scale-105' 
                : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <div className={`p-2 rounded-xl transition-all ${
              currentView === ViewState.DASHBOARD 
                ? 'bg-orange-100' 
                : 'bg-transparent'
            }`}>
              <Home size={24} strokeWidth={currentView === ViewState.DASHBOARD ? 2.5 : 2} />
            </div>
            <span className={`text-xs font-medium mt-1 ${currentView === ViewState.DASHBOARD ? 'font-bold' : ''}`}>
              ホーム
            </span>
          </button>
          
          <button 
            onClick={() => onChangeView(ViewState.SHOPPING)}
            className={`flex flex-col items-center p-3 w-full transition-all duration-200 ${
              currentView === ViewState.SHOPPING 
                ? 'text-orange-600 scale-105' 
                : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <div className={`p-2 rounded-xl transition-all ${
              currentView === ViewState.SHOPPING 
                ? 'bg-orange-100' 
                : 'bg-transparent'
            }`}>
              <ShoppingCart size={24} strokeWidth={currentView === ViewState.SHOPPING ? 2.5 : 2} />
            </div>
            <span className={`text-xs font-medium mt-1 ${currentView === ViewState.SHOPPING ? 'font-bold' : ''}`}>
              買い物
            </span>
          </button>

          <button 
            onClick={() => onChangeView(ViewState.FAVORITES)}
            className={`flex flex-col items-center p-3 w-full transition-all duration-200 ${
              currentView === ViewState.FAVORITES 
                ? 'text-orange-600 scale-105' 
                : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <div className={`p-2 rounded-xl transition-all ${
              currentView === ViewState.FAVORITES 
                ? 'bg-orange-100' 
                : 'bg-transparent'
            }`}>
              <Heart size={24} strokeWidth={currentView === ViewState.FAVORITES ? 2.5 : 2} />
            </div>
            <span className={`text-xs font-medium mt-1 ${currentView === ViewState.FAVORITES ? 'font-bold' : ''}`}>
              保存
            </span>
          </button>

          <button 
            onClick={() => onChangeView(ViewState.PROFILE)}
            className={`flex flex-col items-center p-3 w-full transition-all duration-200 ${
              currentView === ViewState.PROFILE 
                ? 'text-orange-600 scale-105' 
                : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <div className={`p-2 rounded-xl transition-all ${
              currentView === ViewState.PROFILE 
                ? 'bg-orange-100' 
                : 'bg-transparent'
            }`}>
              <User size={24} strokeWidth={currentView === ViewState.PROFILE ? 2.5 : 2} />
            </div>
            <span className={`text-xs font-medium mt-1 ${currentView === ViewState.PROFILE ? 'font-bold' : ''}`}>
              マイプロフィール
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Layout;