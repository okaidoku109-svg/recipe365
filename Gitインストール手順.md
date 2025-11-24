# Gitのインストール手順（Windows）

このドキュメントでは、WindowsでGitをインストールする方法を説明します。

## 🔍 Gitがインストールされているか確認

まず、Gitがインストールされているか確認しましょう。

### 確認方法

1. **コマンドプロンプト**または**PowerShell**を開く
2. 以下のコマンドを実行：

```bash
git --version
```

- **Gitがインストールされている場合**: バージョン番号が表示されます（例: `git version 2.40.0`）
- **Gitがインストールされていない場合**: 「'git' は、コマンドレット、関数...として認識されません」というエラーが表示されます

## 📥 Gitのインストール方法

### 方法1: Git for Windowsをダウンロード（推奨）

1. **Git公式サイトにアクセス**
   - [https://git-scm.com/download/win](https://git-scm.com/download/win)
   - 自動的に最新版のダウンロードが開始されます

2. **インストーラーを実行**
   - ダウンロードした `.exe` ファイルをダブルクリック
   - インストールウィザードに従って進める

3. **インストール設定（推奨設定）**
   - **エディタの選択**: お好みのエディタを選択（デフォルトのままでOK）
   - **デフォルトブランチ名**: `main` を選択（推奨）
   - **PATH環境変数**: 「Git from the command line and also from 3rd-party software」を選択（推奨）
   - **改行コード**: 「Checkout Windows-style, commit Unix-style line endings」を選択（推奨）
   - **その他**: デフォルト設定のままでOK

4. **インストール完了**
   - 「Finish」をクリック

5. **再起動**
   - コマンドプロンプトまたはPowerShellを**閉じて再度開く**
   - これにより、環境変数が更新されます

6. **確認**
   ```bash
   git --version
   ```
   - バージョン番号が表示されれば成功です

### 方法2: wingetを使用（Windows 10/11）

Windows 10/11でwingetが利用可能な場合：

```bash
winget install --id Git.Git -e --source winget
```

インストール後、コマンドプロンプトまたはPowerShellを再起動してください。

### 方法3: Chocolateyを使用

Chocolateyがインストールされている場合：

```bash
choco install git
```

## ✅ インストール後の確認

### 1. Gitのバージョン確認

```bash
git --version
```

### 2. Gitの設定（初回のみ）

```bash
# ユーザー名を設定
git config --global user.name "あなたの名前"

# メールアドレスを設定
git config --global user.email "your.email@example.com"
```

**例**:
```bash
git config --global user.name "Tokuko Kobayashi"
git config --global user.email "tokuko@example.com"
```

### 3. 設定の確認

```bash
git config --list
```

## 🔧 トラブルシューティング

### エラー: "git は認識されません"

**原因**: 環境変数が更新されていない、またはGitが正しくインストールされていない

**対処法**:

1. **コマンドプロンプト/PowerShellを再起動**
   - 完全に閉じて、再度開く

2. **環境変数を確認**
   - Windowsキー + R を押す
   - `sysdm.cpl` と入力してEnter
   - 「詳細設定」タブ → 「環境変数」をクリック
   - 「システム環境変数」の「Path」を選択 → 「編集」
   - `C:\Program Files\Git\cmd` が含まれているか確認
   - 含まれていない場合は追加

3. **Gitのインストールパスを確認**
   - 通常は `C:\Program Files\Git\` にインストールされます
   - このフォルダが存在するか確認

4. **再インストール**
   - 一度アンインストールしてから再インストール

### エラー: "Permission denied"

**原因**: 管理者権限が必要

**対処法**:
- コマンドプロンプトまたはPowerShellを「管理者として実行」で開く

## 📝 次のステップ

Gitのインストールが完了したら、以下の手順でGitHubにコードをアップロードできます：

1. **GitHubでリポジトリを作成**
   - [GitHub](https://github.com)にログイン
   - 新しいリポジトリを作成

2. **プロジェクトフォルダでGitを初期化**
   ```bash
   cd "C:\Users\tokukokobayashi\Desktop\らくらく献立"
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/あなたのユーザー名/リポジトリ名.git
   git push -u origin main
   ```

詳細は `GitHubセットアップ手順.md` を参照してください。

## 🔗 参考リンク

- [Git公式サイト](https://git-scm.com/)
- [Git for Windows](https://git-scm.com/download/win)
- [Git Documentation](https://git-scm.com/doc)



