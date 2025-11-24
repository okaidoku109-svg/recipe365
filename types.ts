
export enum ViewState {
  LANDING = 'LANDING',
  ONBOARDING = 'ONBOARDING',
  DASHBOARD = 'DASHBOARD',
  SHOPPING = 'SHOPPING',
  RECIPE_DETAIL = 'RECIPE_DETAIL',
  FAVORITES = 'FAVORITES',
  PROFILE = 'PROFILE'
}

export interface UserProfile {
  familySize: number;
  userGender: string; // 'male', 'female', 'other'
  userAgeGroup: string; // '20s', '30s', '40s', '50s', '60s', '70s'
  childAgeGroup: string; // 'infant', 'elementary', 'teen', 'none'
  childGender: string; // 'boy', 'girl', 'none'
  allergies: string;
  dislikes: string;
  budgetPerWeek: number;
  isSeniorMode: boolean;
}

export interface Ingredient {
  name: string;
  amount: string;
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  cookingTime: number; // in minutes
  costPerServing: number; // in yen
  imageUrl?: string;
  ingredients: Ingredient[];
  steps: string[];
  tags: string[]; // e.g., 'quick', 'cheap', 'nutritious'
  isFavorite?: boolean;
  cuisineType?: string; // '和食', '洋食', '中華'
}

export interface DailyMenu {
  day: string; // 'Mon', 'Tue', etc.
  cuisineType: string; // '和食', '洋食', '中華'
  mainDish: Recipe;
  sideDish: Recipe;
  soup: Recipe;
}

export interface WeeklyPlan {
  menus: DailyMenu[];
}