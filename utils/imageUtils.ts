/**
 * レシピ名に基づいて適切な画像URLを生成するユーティリティ
 */

// Unsplash APIキー（環境変数から取得、オプション）
const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

/**
 * Unsplash APIを使用してレシピ画像を取得（推奨方法）
 * APIキーが必要です。https://unsplash.com/developers で取得できます
 */
const getUnsplashImageUrl = async (recipeName: string, width: number = 800, height: number = 600): Promise<string | null> => {
  if (!UNSPLASH_ACCESS_KEY) {
    return null; // APIキーがない場合はnullを返す
  }

  try {
    // レシピ名を英語の料理名に変換
    const searchQuery = translateRecipeName(recipeName);
    const encodedQuery = encodeURIComponent(searchQuery);
    
    const response = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodedQuery}&per_page=1&orientation=landscape&client_id=${UNSPLASH_ACCESS_KEY}`
    );
    
    if (!response.ok) {
      return null;
    }
    
    const data = await response.json();
    if (data.results && data.results.length > 0) {
      // 指定サイズにリサイズしたURLを返す
      return `${data.results[0].urls.raw}&w=${width}&h=${height}&fit=crop`;
    }
  } catch (error) {
    console.warn('Unsplash API error:', error);
  }
  
  return null;
};

/**
 * レシピ名を英語の料理名に翻訳
 */
const translateRecipeName = (recipeName: string): string => {
  // レシピ名を英語の料理名に変換（主要な和食・洋食・中華料理）
  const recipeNameMap: { [key: string]: string } = {
    // 和食
    '味噌汁': 'miso soup',
    'ご飯': 'rice',
    'おにぎり': 'onigiri',
    '寿司': 'sushi',
    '刺身': 'sashimi',
    '天ぷら': 'tempura',
    'とんかつ': 'tonkatsu',
    'から揚げ': 'karaage',
    '親子丼': 'oyakodon',
    '牛丼': 'gyudon',
    'うどん': 'udon',
    'そば': 'soba',
    'ラーメン': 'ramen',
    '焼き魚': 'grilled fish',
    '煮物': 'nimono',
    'サラダ': 'salad',
    '漬物': 'pickles',
    '味噌汁': 'miso soup',
    'スープ': 'soup',
    
    // 洋食
    'パスタ': 'pasta',
    'スパゲッティ': 'spaghetti',
    'ピザ': 'pizza',
    'ハンバーグ': 'hamburger steak',
    'オムレツ': 'omelet',
    'サンドイッチ': 'sandwich',
    'サラダ': 'salad',
    'スープ': 'soup',
    'シチュー': 'stew',
    'グラタン': 'gratin',
    'ドリア': 'doria',
    'リゾット': 'risotto',
    
    // 中華
    '麻婆豆腐': 'mapo tofu',
    '餃子': 'gyoza',
    'チャーハン': 'fried rice',
    '春巻き': 'spring roll',
    '酢豚': 'sweet and sour pork',
    '回鍋肉': 'twice cooked pork',
    '青椒肉絲': 'pepper steak',
    'エビチリ': 'shrimp chili',
  };

  // マッピングがある場合は英語に変換
  for (const [key, value] of Object.entries(recipeNameMap)) {
    if (recipeName.includes(key)) {
      return value;
    }
  }

  // マッピングがない場合は、レシピ名をそのまま使用（英語の場合）
  // 日本語の場合は "japanese food" を追加
  if (/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/.test(recipeName)) {
    return `${recipeName} japanese food`;
  }
  
  return recipeName;
};

/**
 * レシピ名から画像URLを生成（簡易版、APIキー不要）
 * フォールバック用
 */
export const getRecipeImageUrl = (recipeName: string, width: number = 800, height: number = 600): string => {
  const searchQuery = translateRecipeName(recipeName);
  const encodedQuery = encodeURIComponent(searchQuery);
  
  // Picsum Photos（ランダムだが安定した画像サービス）を使用
  // より適切な画像を取得するため、ハッシュベースで一貫性のある画像を表示
  const hash = recipeName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return `https://picsum.photos/seed/${hash}/${width}/${height}`;
};

/**
 * フォールバック用の画像URL（現在のloremflickr方式）
 */
export const getFallbackImageUrl = (recipeName: string, width: number = 800, height: number = 600): string => {
  return `https://loremflickr.com/${width}/${height}/food,meal,dish?random=${encodeURIComponent(recipeName)}`;
};

/**
 * レシピ画像URLを取得（フォールバック付き）
 * 同期版：即座にURLを返す（Picsum Photosを使用）
 */
export const getRecipeImage = (recipe: { name: string; imageUrl?: string }, width: number = 800, height: number = 600): string => {
  // 既にimageUrlが設定されている場合はそれを使用
  if (recipe.imageUrl) {
    return recipe.imageUrl;
  }
  
  // レシピ名から画像URLを生成
  try {
    return getRecipeImageUrl(recipe.name, width, height);
  } catch (error) {
    console.warn('Failed to generate recipe image URL, using fallback:', error);
    return getFallbackImageUrl(recipe.name, width, height);
  }
};

/**
 * レシピ画像URLを非同期で取得（Unsplash API使用、推奨）
 * APIキーが設定されている場合のみ使用
 */
export const getRecipeImageAsync = async (recipe: { name: string; imageUrl?: string }, width: number = 800, height: number = 600): Promise<string> => {
  // 既にimageUrlが設定されている場合はそれを使用
  if (recipe.imageUrl) {
    return recipe.imageUrl;
  }
  
  // Unsplash APIを試す（APIキーがある場合）
  const unsplashUrl = await getUnsplashImageUrl(recipe.name, width, height);
  if (unsplashUrl) {
    return unsplashUrl;
  }
  
  // フォールバック: 同期版の画像URLを返す
  return getRecipeImage(recipe, width, height);
};

