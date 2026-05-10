# Claude Code Three-Minute Demo: Next Chat Handoff and Repository Runbook

## 0. このファイルの目的

このMarkdownは、別アカウントのChatGPTチャットへ引き継ぎ、会話しながら作業を続けるための引き継ぎ資料です。

同時に、現在のローカルフォルダをVS CodeからGitHubリポジトリへpushし、会社デモで使える状態にするための手順書でもあります。

このファイルをリポジトリに追加しておけば、以後は別チャットで次のように依頼できます。

```text
このリポジトリにある NEXT_CHAT_HANDOFF_AND_REPO_RUNBOOK.md を読んでください。
この内容を前提に、Claude Codeを使った開発環境・開発プロセスのデモ準備を続けたいです。
まず現在の構成、目的、次にやるべきことを整理してください。
```

---

## 1. 現在の位置づけ

これは、本番業務アプリそのもののPoCではありません。

正確には、次の位置づけです。

```text
Claude Codeを使った開発環境・開発プロセスのPoC
または
AI支援開発プロセスの現場導入パイロット
```

目的は、予定メモアプリを本番投入することではなく、以下の開発フローを小さく実演できるようにすることです。

```text
Word / Excel資料
  ↓
ChatGPTでMarkdown設計書候補へ変換
  ↓
変換済みDocsを3分クッキングで見せる
  ↓
ChatGPTで初期repoを作った前提を見せる
  ↓
GitHub ActionsでUnit Test / Mock Integration Test / build / coverageを実行
  ↓
GitHub Copilot Agentで小さいIssue修正PRを作る流れを見せる
  ↓
Claude Codeで複数ファイル横断のCI失敗修正を見せる
  ↓
AI Review Packetで人間レビューを圧縮する流れを見せる
```

---

## 2. 今回のデモで見せる範囲

### 2.1 見せる範囲

```text
- Word / Excelの未整理資料
- ChatGPTへ投げる変換プロンプト
- 変換済みMarkdown設計書候補
- 予定メモアプリの初期ソースコード
- Unit Test
- Mock Integration Test
- code coverage
- GitHub Actions CI
- GitHub Copilot Agent用Issue
- Claude Code用修正プロンプト
- AI Review Packetサンプル
- 人間がPRを確認してmergeする前提
```

### 2.2 今回は見せない範囲

```text
- EC2へのdeploy
- self-hosted runner
- DB / S3 / internal APIのReal Integration Test
- 本格的なPlaywright E2E
- 本番リリース判断
- 本番IAM / Security Group / Secrets設計
```

EC2以降は次段階として説明します。
今回の範囲は「EC2に持っていく手前まで」です。

---

## 3. 現在のローカルフォルダ前提

現在の作業フォルダは以下です。

```powershell
C:\Users\nmuka\Downloads\claude_code_three_minute_demo_bundle\cc3demo
```

このフォルダをVS Codeで開いて作業します。

VS Code左側に、最低限以下が見えていれば正しいフォルダを開いています。

```text
cc3demo/
  .github/
  demo/
  docs/
  public/
  src/
  test/
  package.json
  README.md
  DEMO_FLOW.md
  GITHUB_DEMO_COMMANDS.md
```

---

## 4. GitHubリポジトリ前提

GitHub上に作る、または作成済みのリポジトリは以下です。

```text
https://github.com/mukaidani/claude-code-three-minute-demo
```

remote URLは以下です。

```text
https://github.com/mukaidani/claude-code-three-minute-demo.git
```

リポジトリ作成時は、GitHub側でREADME、.gitignore、licenseを追加しないでください。
空リポジトリとして作成します。

---

## 5. npm installで発生した注意点

一度、`npm install` または `npm ci` 実行時に、以下のような内部registry URLが出ました。

```text
packages.applied-caas-gateway1.internal.api.openai.org
```

これは、以前のZIPに含まれていた `package-lock.json` に、生成環境側の内部npm registry URLが残っていたことが原因です。

そのため、現在の作業では以下を実行して、ローカル環境で `package-lock.json` を作り直すのが安全です。

```powershell
Remove-Item package-lock.json -Force -ErrorAction SilentlyContinue
Remove-Item node_modules -Recurse -Force -ErrorAction SilentlyContinue
npm config set registry https://registry.npmjs.org/
npm install --no-audit --no-fund
```

その後、以下を確認します。

```powershell
npm test
npm run build
```

---

## 6. ローカルでの基本確認手順

VS Codeで `cc3demo` を開いた状態で、ターミナルに以下を実行します。

```powershell
cd "C:\Users\nmuka\Downloads\claude_code_three_minute_demo_bundle\cc3demo"

npm config set registry https://registry.npmjs.org/
npm install --no-audit --no-fund
npm test
npm run build
```

画面まで確認する場合は、続けて以下を実行します。

```powershell
npm start
```

ブラウザで以下を開きます。

```text
http://localhost:3000
```

確認内容は以下です。

```text
- 予定一覧画面が開く
- 予定登録ができる
- 過去日時を入れるとエラーになる
- 終了日時未入力の場合、開始日時+1時間になる
```

終了する場合は、VS Codeターミナルで `Ctrl + C` を押します。

---

## 7. GitHubへpushする手順

VS Codeで `cc3demo` を開いた状態で、ターミナルに以下を貼ります。

```powershell
cd "C:\Users\nmuka\Downloads\claude_code_three_minute_demo_bundle\cc3demo"

$RepoUrl = "https://github.com/mukaidani/claude-code-three-minute-demo.git"

Write-Host "現在のフォルダ:" (Get-Location)

@"
node_modules/
dist/
coverage/
.env
*.log
"@ | Set-Content -Encoding UTF8 .gitignore

git init

git config user.name "Naohisa Mukaidani"
git config user.email "mukaidani@example.com"

git remote remove origin 2>$null
git remote add origin $RepoUrl

git add .
git commit -m "add claude code three minute demo materials"

git branch -M main

git push -u origin main
```

もし `nothing to commit` と出た場合は、すでにcommit済みの可能性があります。
その場合は以下だけ実行します。

```powershell
git branch -M main
git remote remove origin 2>$null
git remote add origin https://github.com/mukaidani/claude-code-three-minute-demo.git
git push -u origin main
```

---

## 8. このMarkdownファイルをリポジトリに追加する手順

このファイル自体をrepoに追加する場合、repo直下に置くのがおすすめです。

ファイル名は以下にします。

```text
NEXT_CHAT_HANDOFF_AND_REPO_RUNBOOK.md
```

VS Codeでrepoを開いている状態で、このファイルをrepo直下へコピーし、以下を実行します。

```powershell
cd "C:\Users\nmuka\Downloads\claude_code_three_minute_demo_bundle\cc3demo"

git add NEXT_CHAT_HANDOFF_AND_REPO_RUNBOOK.md
git commit -m "add next chat handoff runbook"
git push
```

---

## 9. GitHub Actions確認手順

GitHubリポジトリを開きます。

```text
https://github.com/mukaidani/claude-code-three-minute-demo
```

上部の `Actions` タブを開きます。

期待するworkflowは以下です。

```text
CI
  test-and-build
    Checkout
    Setup Node.js
    Install dependencies
    Run tests with coverage
    Build
    Docs check
    Upload coverage report
```

緑のチェックになっていればOKです。

Actionsで見るポイントは以下です。

```text
- npm install が通っている
- npm run test:coverage が通っている
- npm run build が通っている
- docs-check が通っている
- coverage artifact が残っている
```

---

## 10. デモ当日に見る順番

### 10.1 最初に全体説明

言うことは以下です。

```text
これは本番アプリのPoCではなく、Claude Codeを使った開発環境・開発プロセスのPoCです。
EC2に持っていく手前までを対象にしています。
```

---

### 10.2 Word / Excel資料を見せる

見る場所:

```text
demo/raw/
  schedule_requirements_demo.docx
  schedule_external_design_demo.xlsx
  schedule_db_design_demo.xlsx
```

説明:

```text
最初の入力はWordやExcelに分散しています。
これをそのままClaude Codeに実装させるのではなく、まずChatGPTでMarkdown設計書候補へ変換します。
```

---

### 10.3 ChatGPT変換プロンプトを見せる

見る場所:

```text
demo/prompts/01_chatgpt_convert_word_excel_to_markdown_docs.md
```

説明:

```text
このプロンプトで、Word / Excel資料を要件、AC、外部設計、API設計、DB設計、テスト設計へ分解します。
```

---

### 10.4 変換済みMarkdownを見せる

見る場所:

```text
demo/converted/
```

説明:

```text
本来はChatGPTに投げて生成しますが、デモでは時間短縮のため、事前生成済みのMarkdownを見せます。
```

---

### 10.5 初期repoを見せる

見るファイル:

```text
package.json
src/
test/
docs/
.github/workflows/ci.yml
```

説明:

```text
ChatGPTで初期v0 scaffoldを作った前提です。
業務ロジックはService層に置き、Unit TestとMock Integration Testを用意しています。
```

---

### 10.6 ACとTest Matrixを見る

見るファイル:

```text
docs/03_acceptance_criteria.md
docs/16_ac_test_matrix.md
```

説明:

```text
ACごとに、Unit Test、Mock Integration Test、Real IT、E2E、Human Checkを対応づけます。
今回のデモではEC2手前までなので、Real ITとE2Eは次段階として残しています。
```

---

### 10.7 ローカルテストを実行する

```powershell
npm test
npm run build
```

説明:

```text
AIが作ったコードを信用するのではなく、実際にテストとbuildを通します。
```

---

### 10.8 GitHub Actionsを見る

見る場所:

```text
GitHub repo > Actions
```

説明:

```text
ローカルだけでなく、GitHub Actions上でもtest、coverage、build、docs-checkを実行します。
```

---

### 10.9 Copilot Agentシナリオを見せる

見る場所:

```text
demo/scenarios/issues/01_copilot_fix_single_failure_issue.md
demo/prompts/05_github_copilot_agent_issue_prompt.md
```

説明:

```text
GitHub Copilot Agentは、小さいIssueからPRを作る自動化に使います。
たとえば単一ファイルの不具合修正やテスト追加に向いています。
```

---

### 10.10 Claude Codeシナリオを見せる

見る場所:

```text
demo/prompts/06_claude_project_read_prompt.md
demo/prompts/08_claude_fix_multi_file_ci_failure.md
demo/scenarios/patches/break_multi_for_claude.diff
```

説明:

```text
Claude Codeは、CI失敗修正、複数ファイル横断修正、レビュー圧縮に使います。
Copilot AgentでPRを作った後の失敗解析や、複雑な修正に使う位置づけです。
```

---

## 11. Claude Codeを使うデモ手順

### 11.1 プロジェクトを読ませる

Claude Codeに以下を投げます。

```text
このプロジェクトを読んで、何をするアプリか、主要ファイル、テスト構成を簡潔に説明してください。
まだファイルは変更しないでください。
```

期待する内容:

```text
- 予定メモアプリ
- Express + TypeScript
- Service層に業務ロジック
- Unit TestとMock Integration Test
- AC-Test Matrixあり
```

---

### 11.2 単一故障を作る場合

使うpatch:

```text
demo/scenarios/patches/break_single_for_copilot.diff
```

これはCopilot Agent用シナリオです。

---

### 11.3 複数ファイル故障を作る場合

使うpatch:

```text
demo/scenarios/patches/break_multi_for_claude.diff
```

Claude Codeに以下を投げます。

```text
npm test が失敗しています。

目的:
AC-SCH-003「過去日時は登録できない」と、AC-SCH-004「終了日時未入力時は開始日時+1時間」を満たすように修正してください。

制約:
- テストを削除しない
- テストの期待値を弱めない
- ACを満たす実装に戻す
- 複数ファイルにまたがる原因を切り分ける
- 変更前に原因を説明する
- 修正後に npm test と npm run build を実行して結果を確認してください

確認してほしいもの:
- docs/03_acceptance_criteria.md
- docs/16_ac_test_matrix.md
- src/services/ScheduleService.ts
- src/app.ts
- test/ScheduleService.test.ts
- test/ScheduleApi.test.ts
```

---

## 12. AI Review Packet作成手順

Claude CodeまたはChatGPTに以下を投げます。

```text
現在の差分、docs、テスト結果を前提に、人間レビュー用のAI Review Packetを作成してください。

出力:
1. Verdict
2. 変更概要
3. 関連AC
4. ACごとのテスト対応
5. Unit Test / Mock Integration Test結果
6. Real IT / E2Eは今回範囲外であること
7. Human Review Requests
8. merge前に人間が見るべき点

制約:
- 不明点を勝手にOKにしない
- Real IT / E2Eで未確認のものは未確認として明示する
- 人間判断が必要なものはHuman Review Requestsに入れる
```

見るサンプル:

```text
demo/scenarios/expected_outputs/ai_review_packet_sample.md
```

---

## 13. 別アカウントChatGPTでこの続きをやるときの依頼文

別アカウントのChatGPTに、このファイルをアップロードまたは貼り付けて、以下を依頼します。

```text
このMarkdownは、Claude Codeを使った開発環境・開発プロセスPoCの引き継ぎ資料です。

目的は、EC2に持っていく手前までのデモを会社で行うことです。
Word/Excel資料からChatGPTでMarkdown設計書候補を作り、
初期repo、Unit Test、Mock Integration Test、GitHub Actions、Copilot Agent、Claude Code修正デモまでを見せます。

このMarkdownを前提に、以下を手伝ってください。

1. 現在のrepo構成を理解する
2. 会社デモで見せる順番を整理する
3. GitHub Actionsが通らない場合の原因切り分けをする
4. Copilot Agent用Issueを改善する
5. Claude Code用プロンプトを改善する
6. AI Review Packetを作る
7. 必要ならREADMEやDEMO_FLOWを修正する

まず、このファイルの内容を要約し、次にやるべき作業を5つ以内で提案してください。
```

---

## 14. 今後の追加段階

今回のデモ後に追加する本番寄り要素は以下です。

```text
- devブランチへのmerge後にself-hosted runnerを起動
- EC2上でnpm test / build / health check
- DB接続Real IT
- S3接続Real IT
- internal API接続Real IT
- Playwright E2E
- Manual Acceptance Test
- staging / productionへの昇格判断
```

今回のrepoでは、ここまでは実施しません。
次段階として説明します。

---

## 15. 重要な説明文

会社デモで最後に言うべきことは以下です。

```text
今回のデモは、本番業務アプリそのもののPoCではありません。
Claude Codeを使った開発環境・開発プロセスのPoCです。

EC2に持っていく手前までを対象に、
Word / Excel資料からMarkdown設計書候補を作り、
Unit Test、Mock Integration Test、GitHub Actions、Copilot Agent、Claude Code失敗修正までを見せます。

EC2上のReal Integration Test、DB/S3/internal API接続、E2Eは次段階で追加します。
```
