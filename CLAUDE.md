# CLAUDE.md

AIハブの動作確認用サンプルアプリ（Expo SDK 58 / TypeScript / Expo Router）。Web・Android・iOS（Expo Go）で動く構成。
Expo固有の開発ガイドは `AGENTS.md` を参照。

## ルール（必ず守ること）

- **`main` ブランチに直接 push しない。** 作業は必ず別ブランチで行い、プルリクエストを出す。
- **プルリクエストのマージは人が行う。** エージェントはマージしない（自動マージの設定も含む）。
- **APIキーやパスワードなどの秘密情報をコミットしない。** このリポジトリは公開されている。秘密情報は `.env`（git管理外）に置き、`.env.example` にはキー名だけを書く。
- **`@digital-archi.com` のアカウントやデータを扱わない。**
- **変更後は `npx expo export -p web` が通ることを確認する。**

## 役割分担

| 担当 | やること | やらないこと |
|---|---|---|
| Claude Code | 企画（仕様・設計）とコードの実装 | マージ |
| Google Antigravity | 動作テストと改善点の発見 | コードの変更 |
| 人 | 対応する Issue の選択、PR のマージ | — |

- **企画（仕様・設計）とコードの実装は Claude Code が担当する。**
- **動作テストと改善点の発見は Google Antigravity が担当し、コードは変更しない。**
- **Antigravity の発見事項は GitHub Issue に `test-finding` ラベルを付けて登録する。**
- **Claude Code は、人が選んだ Issue を元に修正し、PR の説明に Issue 番号を書く**（例：`Closes #12`）。
- **マージは人が行う。**

## 構成

- `src/app/` — Expo Router のルート（`_layout.tsx` がレイアウト、`index.tsx` がトップ画面）
- `assets/` — アイコン・スプラッシュ画像
- `app.json` — Expo の設定

## コマンド

```bash
npm install                 # 依存関係のインストール
npx expo start              # 開発サーバー（Expo Go / Web）
npx expo export -p web      # Web ビルドの確認（変更後に必ず実行）
npx tsc --noEmit            # 型チェック
npx expo install <package>  # パッケージ追加（SDK互換のバージョンを選ぶ）
```
