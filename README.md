# Claude Code Development Process Demo

これは、Claude Codeを使った開発環境・開発プロセスPoCのデモ用リポジトリです。

## 位置づけ

これは本番業務アプリそのもののPoCではありません。
EC2へ持っていく手前までの開発フローを見せるための、開発環境・開発プロセスPoCです。

## デモで見せる範囲

- Word / Excel の未整理資料をChatGPTでMarkdown設計書候補に変換する
- 変換済みMarkdownを3分クッキング形式で見せる
- ChatGPTで初期v0 scaffoldを作った前提のアプリを見せる
- Unit Test / Mock Integration Testを実行する
- GitHub ActionsでCIを実行する
- GitHub Copilot Agentで小さいIssue修正PRを作る流れを見せる
- Claude Codeで複数ファイル横断のCI失敗修正を見せる
- 人間がPRを確認してmergeする流れを説明する

## デモで見せない範囲

- EC2 deploy
- DB / S3 / internal API の実接続
- self-hosted runner
- 本格E2E
- 本番リリース判断

これらは次段階で追加します。

## ローカル実行

```powershell
npm install
npm test
npm run build
npm start
```

ブラウザで開きます。

```text
http://localhost:3000
```

## GitHub Actions

`.github/workflows/ci.yml` により、push / pull request時に以下を実行します。

- `npm install`
- `npm run test:coverage`
- `npm run build`
- docs-check
- coverage artifact upload

## デモ素材

```text
demo/raw/        Word / Excel の元資料
demo/prompts/    ChatGPT / Copilot / Claude Code 用プロンプト
demo/converted/  3分クッキング用の変換済みMarkdown設計書候補
demo/scenarios/  Copilot / Claude Code 用の故障シナリオとpatch
```

## 一番重要な説明

AIにいきなり全部実装させるのではなく、以下の流れを見せます。

```text
Word / Excel
  ↓
ChatGPTでMarkdown設計書候補
  ↓
人間レビューで正本Docsへ
  ↓
初期v0 scaffold
  ↓
GitHub ActionsでCI
  ↓
GitHub Copilot Agentで小さいPR修正
  ↓
Claude Codeで横断修正・CI失敗修正
  ↓
人間がmerge判断
```
