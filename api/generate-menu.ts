import { GoogleGenerativeAI } from '@google/generative-ai';
import type { VercelRequest, VercelResponse } from '@vercel/node';

// 型定義（Vercel環境では相対パスが使えないため、インライン定義）
interface UserProfile {
  familySize: number;
  userGender: string;
  userAgeGroup: string;
  childAgeGroup: string;
  childGender: string;
  allergies: string;
  dislikes: string;
  budgetPerWeek: number;
  isSeniorMode: boolean;
}

interface Ingredient {
  name: string;
  amount: string;
}

interface Recipe {
  id: string;
  name: string;
  description: string;
  cookingTime: number;
  costPerServing: number;
  imageUrl?: string;
  ingredients: Ingredient[];
  steps: string[];
  tags: string[];
  isFavorite?: boolean;
  cuisineType?: string;
}

interface DailyMenu {
  day: string;
  cuisineType: string;
  mainDish: Recipe;
  sideDish: Recipe;
  soup: Recipe;
}

interface WeeklyPlan {
  menus: DailyMenu[];
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  // CORS設定
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const profile: UserProfile = req.body;

    if (!profile) {
      return res.status(400).json({ error: 'Profile is required' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'GEMINI_API_KEY is not configured' });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    // 週番号を取得（リクエストボディから取得、または現在の週）
    const weekNumber = (req.body as any).weekNumber || getWeekNumber(new Date());
    
    // プロンプトの構築
    const prompt = buildPrompt(profile, weekNumber);

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // JSONをパース
    let weeklyPlan: WeeklyPlan;
    try {
      // JSONコードブロックを除去
      const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/) || text.match(/```\s*([\s\S]*?)\s*```/);
      const jsonText = jsonMatch ? jsonMatch[1] : text;
      weeklyPlan = JSON.parse(jsonText.trim());
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      console.error('Response text:', text);
      return res.status(500).json({ 
        error: 'Failed to parse AI response',
        details: text.substring(0, 500)
      });
    }

    // バリデーション
    if (!weeklyPlan.menus || !Array.isArray(weeklyPlan.menus) || weeklyPlan.menus.length === 0) {
      return res.status(500).json({ 
        error: 'Invalid response format',
        details: 'Menus array is missing or empty'
      });
    }

    // 各レシピにIDを追加（ない場合）
    weeklyPlan.menus.forEach((menu, menuIndex) => {
      [menu.mainDish, menu.sideDish, menu.soup].forEach((dish, dishIndex) => {
        if (!dish.id) {
          dish.id = `recipe-${menuIndex}-${dishIndex}-${Date.now()}`;
        }
      });
    });

    return res.status(200).json(weeklyPlan);
  } catch (error: any) {
    console.error('Error generating menu:', error);
    return res.status(500).json({ 
      error: 'Failed to generate menu',
      message: error.message 
    });
  }
}

function buildPrompt(profile: UserProfile, weekNumber?: number): string {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const cuisineTypes = ['和食', '洋食', '中華'];
  
  // 週情報を取得
  const now = new Date();
  const year = now.getFullYear();
  const weekNum = weekNumber || getWeekNumber(now);
  const month = now.getMonth() + 1;
  
  // 季節に応じた食材の提案
  const season = getSeason(month);
  const seasonText = getSeasonText(season);
  
  const genderText = profile.userGender === 'male' ? '男性' : 
                     profile.userGender === 'female' ? '女性' : 'その他';
  const ageText = profile.userAgeGroup === '20s' ? '20代' :
                  profile.userAgeGroup === '30s' ? '30代' :
                  profile.userAgeGroup === '40s' ? '40代' :
                  profile.userAgeGroup === '50s' ? '50代' :
                  profile.userAgeGroup === '60s' ? '60代' : '70代以上';
  
  const childInfo = profile.childAgeGroup !== 'none' 
    ? `お子様: ${profile.childAgeGroup === 'infant' ? '幼児(1-5歳)' : 
                 profile.childAgeGroup === 'elementary' ? '小学生(6-12歳)' : 
                 '中高生(13-18歳)'}`
    : 'お子様: いない';
  
  const allergyText = profile.allergies ? `アレルギー: ${profile.allergies}` : 'アレルギー: なし';
  const dislikeText = profile.dislikes ? `苦手なもの: ${profile.dislikes}` : '苦手なもの: なし';
  
  const seniorModeText = profile.isSeniorMode 
    ? 'シニア向けモード: 文字を大きく、和食中心の優しい献立を優先' 
    : '通常モード';

  return `あなたは栄養士と料理の専門家です。以下の条件に基づいて、${year}年の第${weekNum}週の週間献立（月曜日から金曜日、5日分）を作成してください。

【重要】この週は${seasonText}です。季節に合った食材や料理を積極的に取り入れてください。また、前週とは異なる献立になるよう、バラエティ豊かで新鮮なメニューを提案してください。

【家族構成】
- 家族人数: ${profile.familySize}人
- 利用者: ${genderText}、${ageText}
- ${childInfo}
- ${seniorModeText}

【予算】
- 1週間の予算: 約${profile.budgetPerWeek.toLocaleString()}円

【食事の制約】
- ${allergyText}
- ${dislikeText}

【要件】
1. 月曜日から金曜日まで、5日分の献立を作成してください
2. 各日の献立は「一汁二菜」形式（主菜、副菜、汁物）にしてください
3. 料理の種類（和食、洋食、中華）をバランスよく配置してください
4. 予算内で現実的な献立にしてください
5. アレルギー食材は絶対に使用しないでください
6. 苦手なものはなるべく避けてください
7. ${profile.isSeniorMode ? '和食中心で、柔らかく消化しやすい料理を優先してください。' : 'バラエティ豊かな献立にしてください。'}

【出力形式】
以下のJSON形式で出力してください。各レシピには以下の情報を含めてください：
- id: 一意のID（例: "recipe-0-main-1234567890"）
- name: 料理名（日本語）
- description: 簡単な説明（1-2文）
- cookingTime: 調理時間（分、数値）
- costPerServing: 1人あたりの材料費（円、数値）
- ingredients: 材料リスト（配列、各要素は {name: "材料名", amount: "分量"}）
- steps: 作り方（配列、各要素は手順の説明文）
- tags: タグ（配列、例: ["簡単", "安い", "栄養満点"]）
- cuisineType: 料理の種類（"和食", "洋食", "中華"のいずれか）

{
  "menus": [
    {
      "day": "Mon",
      "cuisineType": "和食",
      "mainDish": {
        "id": "recipe-0-main-1234567890",
        "name": "料理名",
        "description": "説明",
        "cookingTime": 30,
        "costPerServing": 300,
        "ingredients": [
          {"name": "材料名", "amount": "分量"}
        ],
        "steps": [
          "手順1",
          "手順2"
        ],
        "tags": ["簡単", "安い"],
        "cuisineType": "和食"
      },
      "sideDish": { ... },
      "soup": { ... }
    },
    ...
  ]
}

必ず有効なJSON形式で出力してください。説明文は不要です。`;
}

/**
 * ISO 8601形式の週番号を取得
 */
function getWeekNumber(date: Date): number {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
}

/**
 * 月から季節を取得
 */
function getSeason(month: number): 'spring' | 'summer' | 'autumn' | 'winter' {
  if (month >= 3 && month <= 5) return 'spring';
  if (month >= 6 && month <= 8) return 'summer';
  if (month >= 9 && month <= 11) return 'autumn';
  return 'winter';
}

/**
 * 季節の説明文を取得
 */
function getSeasonText(season: 'spring' | 'summer' | 'autumn' | 'winter'): string {
  switch (season) {
    case 'spring':
      return '春（3-5月）で、新緑の野菜や春キャベツ、新じゃがいも、アスパラガス、たけのこ、さやえんどうなどが旬の時期';
    case 'summer':
      return '夏（6-8月）で、トマト、きゅうり、なす、ピーマン、オクラ、とうもろこし、かぼちゃ、枝豆などが旬の時期';
    case 'autumn':
      return '秋（9-11月）で、さつまいも、里芋、きのこ類、れんこん、ごぼう、大根、白菜などが旬の時期';
    case 'winter':
      return '冬（12-2月）で、白菜、大根、にんじん、ブロッコリー、ほうれん草、小松菜、かぶなどが旬の時期';
  }
}

