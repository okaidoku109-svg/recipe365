<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# かんたん献立365アプリ

AIを活用した週間献立提案アプリケーション。家族構成や予算、アレルギー情報に基づいて、最適な献立を自動生成します。

## 🚀 機能

- 週間献立の自動生成（月〜金の5日間）
- 家族構成・予算・アレルギー情報に基づいた提案
- シニア向けモード（文字を大きく、和食中心）
- 買い物リストの自動生成
- レシピ詳細表示
- 冷蔵庫にある食材からレシピを提案

## 📋 前提条件

- Node.js 18以上
- Gemini APIキー

## 🛠️ ローカル開発

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 環境変数の設定

`.env.local` ファイルを作成して、以下を追加：

```
GEMINI_API_KEY=あなたのGemini APIキー
VITE_UNSPLASH_ACCESS_KEY=あなたのUnsplash APIキー（オプション）
```

**画像について：**
- デフォルトでは、レシピ名に基づいて一貫性のある画像が表示されます
- より適切な画像を表示するには、[Unsplash](https://unsplash.com/developers)でAPIキーを取得して設定してください（無料）
- APIキーがない場合でも、レシピ名に基づいた画像が表示されます

### 3. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで `http://localhost:3000` を開きます。

**注意**: ローカル開発時は、Vercel CLIを使用してAPIエンドポイントをテストできます：

```bash
npm install -g vercel
vercel login
vercel env add GEMINI_API_KEY
vercel dev
```

これにより、`http://localhost:3000`でフロントエンドとAPIの両方が動作します。

## 🌐 デプロイ

### Vercelでのデプロイ

詳細な手順は [デプロイ手順.md](./デプロイ手順.md) を参照してください。

簡単な手順：

1. GitHubにリポジトリをプッシュ
2. [Vercel](https://vercel.com) でプロジェクトをインポート
3. 環境変数 `GEMINI_API_KEY` を設定
4. デプロイ完了！

## 📁 プロジェクト構造

```
かんたん献立365/
├── api/                    # バックエンドAPI（Vercelサーバーレス関数）
│   ├── generate-menu.ts    # 献立生成API
│   └── suggest-recipes.ts  # レシピ提案API
├── components/             # Reactコンポーネント
├── services/               # フロントエンドサービス
├── utils/                  # ユーティリティ関数
│   ├── imageUtils.ts       # 画像関連
│   └── weekUtils.ts        # 週管理関連
├── types.ts                # TypeScript型定義
├── vercel.json             # Vercel設定
└── データ保存方法.md       # データ保存の詳細ドキュメント
```

## 💾 データ保存について

このアプリケーションは、ブラウザの**LocalStorage**を使用してデータを保存します。

**保存されるデータ**:
- ユーザープロフィール（家族構成、予算、アレルギー情報など）
- 週間献立（現在の週の献立）
- 週のキー（週ごとの献立管理用）

詳細は [データ保存方法.md](./データ保存方法.md) を参照してください。

## 🔧 技術スタック

- **フロントエンド**: React 19, TypeScript, Vite, Tailwind CSS
- **バックエンド**: Vercel Serverless Functions
- **AI**: Google Gemini API
- **デプロイ**: Vercel

## 📝 ライセンス

このプロジェクトは個人利用・学習目的で自由に使用できます。

## 🤝 サポート

問題が発生した場合は、GitHubのIssuesで報告してください。
