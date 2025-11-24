
import React, { useState, useEffect, useCallback } from 'react';
import { UserProfile, WeeklyPlan, ViewState, Recipe } from './types';
import Layout from './components/Layout';
import LandingPage from './components/LandingPage';
import Onboarding from './components/Onboarding';
import WeeklyMenu from './components/WeeklyMenu';
import RecipeDetail from './components/RecipeDetail';
import ShoppingList from './components/ShoppingList';
import { generateWeeklyMenu } from './services/geminiService';
import { getCurrentWeekKey } from './utils/weekUtils';

const App: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [view, setView] = useState<ViewState>(ViewState.ONBOARDING);
  const [weeklyPlan, setWeeklyPlan] = useState<WeeklyPlan | null>(null);
  const [isLoadingPlan, setIsLoadingPlan] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  // Load profile and weekly plan from local storage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      setProfile(profile);
      setView(ViewState.DASHBOARD);
      
      // 週ごとの献立をチェック
      const currentWeekKey = getCurrentWeekKey();
      const savedWeekKey = localStorage.getItem('weeklyPlanWeekKey');
      const savedPlan = localStorage.getItem('weeklyPlan');
      
      // 同じ週の献立がある場合はそれを使用、違う週の場合は新規生成
      if (savedWeekKey === currentWeekKey && savedPlan) {
        try {
          setWeeklyPlan(JSON.parse(savedPlan));
        } catch (e) {
          console.error('Failed to load saved plan:', e);
          generateMenu(profile);
        }
      } else {
        // 週が変わったか、献立がない場合は新規生成
        generateMenu(profile);
      }
    } else {
      // プロフィールがない場合はランディングページを表示
      setView(ViewState.LANDING);
    }
  }, []);

  // Save profile and move to dashboard
  const handleProfileComplete = (newProfile: UserProfile) => {
    setProfile(newProfile);
    localStorage.setItem('userProfile', JSON.stringify(newProfile));
    setView(ViewState.DASHBOARD);
    generateMenu(newProfile);
  };

  const generateMenu = useCallback(async (userProfile: UserProfile) => {
    setIsLoadingPlan(true);
    try {
      const plan = await generateWeeklyMenu(userProfile);
      setWeeklyPlan(plan);
      
      // 週ごとの献立をローカルストレージに保存
      const currentWeekKey = getCurrentWeekKey();
      localStorage.setItem('weeklyPlan', JSON.stringify(plan));
      localStorage.setItem('weeklyPlanWeekKey', currentWeekKey);
    } catch (e) {
      console.error("Failed to generate menu", e);
      alert("献立の作成に失敗しました。もう一度お試しください。");
    } finally {
      setIsLoadingPlan(false);
    }
  }, []);

  const handleSelectRecipe = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setView(ViewState.RECIPE_DETAIL);
  };

  const handleStartOnboarding = () => {
    setView(ViewState.ONBOARDING);
  };

  const renderContent = () => {
    // ランディングページ
    if (view === ViewState.LANDING && !profile) {
      return <LandingPage onStart={handleStartOnboarding} />;
    }

    // オンボーディング（プロフィール設定）
    if (view === ViewState.ONBOARDING && !profile) {
      return <Onboarding onComplete={handleProfileComplete} />;
    }

    if (!profile) return <LandingPage onStart={handleStartOnboarding} />;

    switch (view) {
      case ViewState.DASHBOARD:
        return (
          <WeeklyMenu 
            plan={weeklyPlan} 
            isLoading={isLoadingPlan} 
            onRegenerate={() => generateMenu(profile)} 
            onSelectRecipe={handleSelectRecipe}
            isSeniorMode={profile.isSeniorMode}
          />
        );
      case ViewState.SHOPPING:
        return <ShoppingList plan={weeklyPlan} isSeniorMode={profile.isSeniorMode} />;
      case ViewState.RECIPE_DETAIL:
        if (!selectedRecipe) return <div>レシピが見つかりません</div>;
        return (
          <RecipeDetail 
            recipe={selectedRecipe} 
            onBack={() => setView(ViewState.DASHBOARD)}
            isSeniorMode={profile.isSeniorMode}
          />
        );
      case ViewState.FAVORITES:
        return (
            <div className="text-center py-10 text-stone-500">
                <h2 className="text-xl font-bold mb-2">お気に入り</h2>
                <p>まだ保存されたレシピはありません。</p>
            </div>
        );
      case ViewState.PROFILE:
        return <Onboarding onComplete={handleProfileComplete} initialProfile={profile || undefined} />;
      case ViewState.ONBOARDING:
        // Should not happen here usually as top level handles no-profile case
        return <Onboarding onComplete={handleProfileComplete} initialProfile={profile || undefined} />;
      default:
        return <Onboarding onComplete={handleProfileComplete} />;
    }
  };

  // ランディングページまたはオンボーディング（プロフィール未設定時）はレイアウトなしで表示
  if ((view === ViewState.LANDING || view === ViewState.ONBOARDING) && !profile) {
    return renderContent();
  }

  // For everything else (including editing profile via bottom tab), use Layout
  return (
    <Layout 
      currentView={view === ViewState.RECIPE_DETAIL ? ViewState.DASHBOARD : view} 
      onChangeView={setView}
      isSeniorMode={profile?.isSeniorMode || false}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;