# Vercel エラー対処法

## エラー: "Project already exists"

### エラーメッセージ
```
Project "recipe365" already exists, please use a new name.
```

### 原因
Vercel上に既に同じ名前のプロジェクトが存在しているため、新しいプロジェクトを作成できません。

## 🔧 対処方法

### 方法1: プロジェクト名を変更する（推奨）

**最も簡単で安全な方法です。**

1. Vercelのプロジェクトインポート画面で、プロジェクト名の入力欄を見つける
2. 別の名前に変更する

**推奨される命名規則**:
- `kantan-menu365`
- `recipe365-app`
- `my-recipe365`
- `recipe365-v2`
- `kantan-menu365-production`

**例**:
```
元の名前: recipe365
新しい名前: kantan-menu365
```

3. 変更後、「Deploy」ボタンをクリック

**メリット**:
- 既存のプロジェクトに影響しない
- 簡単で安全
- 複数の環境（本番、ステージングなど）を管理しやすい

---

### 方法2: 既存のプロジェクトを削除する

**既存のプロジェクトが不要な場合のみ使用してください。**

#### 手順

1. **Vercelダッシュボードにアクセス**
   - [https://vercel.com/dashboard](https://vercel.com/dashboard)

2. **既存のプロジェクトを選択**
   - プロジェクト一覧から `recipe365` をクリック

3. **設定画面を開く**
   - プロジェクトページで「Settings」タブをクリック

4. **プロジェクトを削除**
   - 左側メニューの「General」を選択
   - ページを下にスクロール
   - 「Delete Project」セクションを見つける
   - 「Delete」ボタンをクリック
   - 確認ダイアログでプロジェクト名を入力して削除を確認

5. **再度インポート**
   - 削除後、改めてプロジェクトをインポート

**⚠️ 注意**:
- 削除すると、既存のデプロイ履歴や設定がすべて失われます
- 本番環境で使用中の場合は、削除前に確認してください

---

### 方法3: 既存のプロジェクトに接続する

**既存のプロジェクトが同じリポジトリを指している場合**

1. **既存のプロジェクトを確認**
   - Vercelダッシュボードで `recipe365` プロジェクトを開く
   - 「Settings」→「Git」で接続されているリポジトリを確認

2. **同じリポジトリの場合**
   - 既存のプロジェクトを使用してデプロイ
   - コードをプッシュすると自動的に再デプロイされます

3. **異なるリポジトリの場合**
   - 「Settings」→「Git」でリポジトリを変更
   - または、方法1で新しいプロジェクト名を使用

---

## 📝 推奨される対処方法

**初めてデプロイする場合**: **方法1（プロジェクト名を変更）**を推奨します。

理由:
- 安全で簡単
- 既存のプロジェクトに影響しない
- 後から名前を変更することも可能

**既存のプロジェクトが不要な場合**: **方法2（削除）**を使用できます。

---

## 🔄 プロジェクト名の変更（デプロイ後）

デプロイ後にプロジェクト名を変更したい場合:

1. Vercelダッシュボードでプロジェクトを選択
2. 「Settings」→「General」
3. 「Project Name」セクションで名前を変更
4. 「Save」をクリック

**注意**: プロジェクト名を変更すると、デプロイURLも変更されます。

---

## 💡 その他のエラー

### "Repository not found"
- GitHubリポジトリが存在しない、またはアクセス権限がない
- リポジトリが正しく作成されているか確認

### "The provided GitHub repository does not contain the requested branch or commit reference"
**エラーメッセージ**:
```
The provided GitHub repository does not contain the requested branch or commit reference. 
Please ensure the repository is not empty.
```

**原因**:
- GitHubリポジトリが空（ファイルがコミット・プッシュされていない）
- ブランチ名が間違っている（mainではなくmasterなど）
- コミットがプッシュされていない

**対処方法**:

1. **リポジトリが空でないことを確認**
   ```bash
   # ローカルで確認
   git status
   git log
   ```
   - コミットがあることを確認
   - ブランチ名を確認（通常は`main`）

2. **GitHubにプッシュされているか確認**
   - GitHubのリポジトリページを開く
   - ファイルが表示されているか確認
   - ブランチが存在するか確認（通常は`main`）

3. **正しくプッシュする**
   ```bash
   # すべてのファイルを追加
   git add .
   
   # コミット（まだの場合）
   git commit -m "Initial commit"
   
   # ブランチ名を確認・設定
   git branch -M main
   
   # リモートを確認
   git remote -v
   
   # プッシュ
   git push -u origin main
   ```

4. **Vercelでブランチ名を確認**
   - Vercelのインポート画面で「Root Directory」と「Branch」を確認
   - ブランチ名が`main`になっているか確認
   - 必要に応じて`master`に変更（古いリポジトリの場合）

5. **リポジトリを再インポート**
   - Vercelで一度キャンセル
   - GitHubリポジトリにファイルが表示されていることを確認
   - 再度インポートを試す

### "Build failed"
- ビルドエラーが発生している
- Vercelのログを確認してエラー内容を確認
- 環境変数が正しく設定されているか確認

### "Environment variable not found"
- 環境変数が設定されていない
- 「Settings」→「Environment Variables」で設定を確認

---

## 🆘 サポートが必要な場合

1. Vercelのログを確認
   - プロジェクトページの「Deployments」タブ
   - 各デプロイのログを確認

2. [Vercel Documentation](https://vercel.com/docs)を参照

3. [Vercel Community](https://github.com/vercel/vercel/discussions)で質問

