import { UserProfile, WeeklyPlan, Recipe } from '../types';

// APIベースURL（開発環境と本番環境を自動判定）
const getApiBaseUrl = () => {
  // 開発環境の場合
  if (import.meta.env.DEV) {
    return 'http://localhost:3000';
  }
  // 本番環境の場合（Vercelなど）
  return '';
};

const API_BASE_URL = getApiBaseUrl();

import { getCurrentWeekKey, getWeekNumberForPrompt } from '../utils/weekUtils';

export const generateWeeklyMenu = async (profile: UserProfile, weekNumber?: number): Promise<WeeklyPlan> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/generate-menu`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...profile,
        weekNumber: weekNumber || getWeekNumberForPrompt(),
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to generate menu');
    }

    const data: WeeklyPlan = await response.json();
    return data;
  } catch (error: any) {
    console.error('Error generating weekly menu:', error);
    throw error;
  }
};

export const suggestRecipesFromFridge = async (ingredients: string[]): Promise<Recipe[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/suggest-recipes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ingredients }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to suggest recipes');
    }

    const data: Recipe[] = await response.json();
    return data;
  } catch (error: any) {
    console.error('Error suggesting recipes:', error);
    throw error;
  }
};
