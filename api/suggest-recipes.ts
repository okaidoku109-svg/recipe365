import { GoogleGenerativeAI } from '@google/generative-ai';
import type { VercelRequest, VercelResponse } from '@vercel/node';

// 型定義（Vercel環境では相対パスが使えないため、インライン定義）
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
    const { ingredients } = req.body;

    if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
      return res.status(400).json({ error: 'Ingredients array is required' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'GEMINI_API_KEY is not configured' });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    // プロンプトの構築
    const prompt = buildPrompt(ingredients);

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // JSONをパース
    let recipes: Recipe[];
    try {
      // JSONコードブロックを除去
      const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/) || text.match(/```\s*([\s\S]*?)\s*```/);
      const jsonText = jsonMatch ? jsonMatch[1] : text;
      const parsed = JSON.parse(jsonText.trim());
      recipes = Array.isArray(parsed) ? parsed : parsed.recipes || [];
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      console.error('Response text:', text);
      return res.status(500).json({ 
        error: 'Failed to parse AI response',
        details: text.substring(0, 500)
      });
    }

    // バリデーション
    if (!Array.isArray(recipes) || recipes.length === 0) {
      return res.status(500).json({ 
        error: 'Invalid response format',
        details: 'Recipes array is missing or empty'
      });
    }

    // 各レシピにIDを追加（ない場合）
    recipes.forEach((recipe, index) => {
      if (!recipe.id) {
        recipe.id = `fridge-recipe-${index}-${Date.now()}`;
      }
    });

    return res.status(200).json(recipes);
  } catch (error: any) {
    console.error('Error suggesting recipes:', error);
    return res.status(500).json({ 
      error: 'Failed to suggest recipes',
      message: error.message 
    });
  }
}

function buildPrompt(ingredients: string[]): string {
  const ingredientsList = ingredients.join('、');

  return `あなたは料理の専門家です。以下の食材を使って作れるレシピを3-5個提案してください。

【使用可能な食材】
${ingredientsList}

【要件】
1. 提供された食材を中心に使ったレシピを提案してください
2. 基本的な調味料（塩、胡椒、醤油、みりん、砂糖、油など）は使用可能とします
3. 現実的で作りやすいレシピにしてください
4. 各レシピには以下の情報を含めてください

【出力形式】
以下のJSON形式で出力してください：

[
  {
    "id": "recipe-0-1234567890",
    "name": "料理名",
    "description": "簡単な説明（1-2文）",
    "cookingTime": 30,
    "costPerServing": 300,
    "ingredients": [
      {"name": "材料名", "amount": "分量"}
    ],
    "steps": [
      "手順1",
      "手順2",
      "手順3"
    ],
    "tags": ["簡単", "安い", "栄養満点"],
    "cuisineType": "和食"
  },
  ...
]

各レシピの情報：
- id: 一意のID
- name: 料理名（日本語）
- description: 簡単な説明
- cookingTime: 調理時間（分、数値）
- costPerServing: 1人あたりの材料費（円、数値）
- ingredients: 材料リスト（配列、各要素は {name: "材料名", amount: "分量"}）
- steps: 作り方（配列、各要素は手順の説明文）
- tags: タグ（配列、例: ["簡単", "安い", "栄養満点"]）
- cuisineType: 料理の種類（"和食", "洋食", "中華"のいずれか）

必ず有効なJSON形式で出力してください。説明文は不要です。`;
}

