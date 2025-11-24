# GitHubリポジトリのセットアップ手順

このドキュメントでは、かんたん献立365アプリをGitHubにプッシュする手順を詳しく説明します。

## 📋 前提条件

- GitHubアカウントを持っていること
- Gitがインストールされていること
- プロジェクトのファイルが準備されていること

## 🚀 セットアップ手順

### ステップ1: GitHubでリポジトリを作成

1. [GitHub](https://github.com)にログイン
2. 右上の「+」アイコンをクリック
3. 「New repository」を選択
4. リポジトリ情報を入力：
   - **Repository name**: `kantan-menu365`（任意の名前）
   - **Description**: 「AIを活用した週間献立提案アプリ」（任意）
   - **Public** または **Private** を選択
   - ⚠️ **「Add a README file」はチェックしない**（既にREADMEがあるため）
   - ⚠️ **「Add .gitignore」はチェックしない**（既に.gitignoreがあるため）
   - ⚠️ **「Choose a license」は任意**
5. 「Create repository」をクリック

### ステップ2: ローカルでGitを初期化

プロジェクトのルートディレクトリで以下のコマンドを実行：

```bash
# Gitリポジトリを初期化（まだの場合）
git init

# 現在の状態を確認
git status
```

### ステップ3: ファイルをステージング

```bash
# すべてのファイルを追加
git add .

# または、特定のファイルのみ追加
git add .gitignore
git add package.json
git add README.md
# ... など
```

### ステップ4: 初回コミット

```bash
git commit -m "Initial commit: かんたん献立365アプリ"
```

**コミットメッセージの例**:
- `"Initial commit: かんたん献立365アプリ"`
- `"Add かんたん献立365 application"`
- `"Initial commit"`

### ステップ5: ブランチ名を設定

```bash
# ブランチ名をmainに設定（GitHubのデフォルト）
git branch -M main
```

**注意**: 古いGitHubリポジトリの場合は`master`を使用する場合があります。

### ステップ6: リモートリポジトリを追加

```bash
# リモートリポジトリを追加
git remote add origin https://github.com/あなたのユーザー名/リポジトリ名.git
```

**例**:
```bash
git remote add origin https://github.com/username/kantan-menu365.git
```

**既にリモートが設定されている場合**:
```bash
# リモートを確認
git remote -v

# 必要に応じてURLを変更
git remote set-url origin https://github.com/あなたのユーザー名/リポジトリ名.git
```

### ステップ7: コードをプッシュ

```bash
# コードをプッシュ
git push -u origin main
```

**初回プッシュ時の認証**:
- GitHubのユーザー名とパスワード（またはPersonal Access Token）を入力
- 2要素認証を有効にしている場合は、Personal Access Tokenが必要

## 🔐 GitHub認証の設定

### Personal Access Tokenの作成

1. GitHubにログイン
2. 右上のプロフィールアイコンをクリック
3. 「Settings」を選択
4. 左側メニューの「Developer settings」をクリック
5. 「Personal access tokens」→「Tokens (classic)」を選択
6. 「Generate new token」→「Generate new token (classic)」をクリック
7. 以下を設定：
   - **Note**: `Vercel Deployment`（任意の名前）
   - **Expiration**: 適切な期間を選択
   - **Scopes**: `repo`にチェック
8. 「Generate token」をクリック
9. **トークンをコピーして保存**（一度しか表示されません）

### トークンを使用してプッシュ

```bash
# プッシュ時にユーザー名とトークンを入力
git push -u origin main

# Username: あなたのGitHubユーザー名
# Password: Personal Access Token（パスワードではない）
```

## ✅ 確認方法

### GitHubで確認

1. GitHubのリポジトリページを開く
2. ファイルが表示されているか確認
3. ブランチが`main`（または`master`）であることを確認

### ローカルで確認

```bash
# リモートリポジトリを確認
git remote -v

# ブランチを確認
git branch -a

# 最新のコミットを確認
git log --oneline -5
```

## 🔄 更新をプッシュする

コードを変更した後：

```bash
# 変更を確認
git status

# 変更をステージング
git add .

# コミット
git commit -m "Update: 変更内容の説明"

# プッシュ
git push
```

## ⚠️ よくあるエラーと対処法

### エラー: "fatal: remote origin already exists"

**原因**: リモートリポジトリが既に設定されている

**対処法**:
```bash
# 既存のリモートを削除
git remote remove origin

# 再度追加
git remote add origin https://github.com/あなたのユーザー名/リポジトリ名.git
```

### エラー: "error: failed to push some refs"

**原因**: リモートに既にコミットがある（READMEなど）

**対処法**:
```bash
# リモートの変更を取得
git pull origin main --allow-unrelated-histories

# コンフリクトを解決（必要に応じて）

# 再度プッシュ
git push -u origin main
```

### エラー: "Authentication failed"

**原因**: 認証情報が間違っている

**対処法**:
- Personal Access Tokenを使用しているか確認
- トークンに`repo`スコープが含まれているか確認
- トークンの有効期限を確認

### エラー: "branch 'main' does not exist"

**原因**: ブランチ名が間違っている

**対処法**:
```bash
# 現在のブランチを確認
git branch

# ブランチ名を変更
git branch -M main

# または、masterを使用
git branch -M master
git push -u origin master
```

## 📝 チェックリスト

デプロイ前に以下を確認：

- [ ] GitHubリポジトリが作成されている
- [ ] ローカルで`git init`を実行した
- [ ] すべてのファイルが`git add .`で追加された
- [ ] 初回コミットが作成された
- [ ] ブランチ名が`main`（または`master`）に設定された
- [ ] リモートリポジトリが正しく設定された
- [ ] コードが`git push`でプッシュされた
- [ ] GitHubでファイルが表示されている
- [ ] ブランチが存在することを確認した

## 🆘 サポート

問題が解決しない場合：

1. [GitHub Documentation](https://docs.github.com)を参照
2. [Git Documentation](https://git-scm.com/doc)を参照
3. エラーメッセージを検索して解決策を探す



