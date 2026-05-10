# デモ全体フロー

## 0. デモの位置づけ

これは、Claude Codeを使った開発環境・開発プロセスPoCです。
本番業務アプリそのもののPoCではありません。

今回のデモでは、EC2へ持っていく手前までを見せます。
EC2上のReal Integration Test、DB/S3/internal API、self-hosted runner、本格E2Eは次段階です。

## 1. 事前生成済みとして見せるもの

### 1.1 Word / Excel資料

```text
demo/raw/schedule_requirements_demo.docx
demo/raw/schedule_external_design_demo.xlsx
demo/raw/schedule_db_design_demo.xlsx
```

### 1.2 ChatGPT変換プロンプト

```text
demo/prompts/01_chatgpt_convert_word_excel_to_markdown_docs.md
```

### 1.3 変換済みMarkdown設計書候補

```text
demo/converted/
```

これは3分クッキング用です。
当日は「本来はChatGPTで生成しますが、今日は事前生成済みを見せます」と説明します。

### 1.4 初期アプリrepo

このrepo自体が、ChatGPTで初期v0 scaffoldを作った前提のアプリです。
初期生成プロンプトは以下です。

```text
demo/prompts/04_chatgpt_generate_v0_scaffold.md
```

## 2. 当日デモで実際に動かすもの

### 2.1 通常CI

```powershell
npm test
npm run build
```

GitHub Actionsでも同じ流れを見せます。

### 2.2 画面確認

```powershell
npm start
```

```text
http://localhost:3000
```

### 2.3 GitHub Copilot Agentデモ

小さい故障を入れたPRに対して、GitHub Copilot Agentで修正PRを作る流れを見せます。
Issue文は以下です。

```text
demo/scenarios/issues/01_copilot_fix_single_failure_issue.md
```

### 2.4 Claude Codeデモ

複数ファイルにまたがる故障を入れたPRに対して、Claude Codeで原因分析・修正を行う流れを見せます。
プロンプトは以下です。

```text
demo/prompts/08_claude_fix_multi_file_ci_failure.md
```

## 3. 人間が入る場所

```text
PR作成
  ↓
GitHub Actions CI
  ↓
人間がPR確認
  ↓
merge
```

self-hosted runnerやEC2上Real ITは、merge後の次段階です。

## 4. 失敗時の3分クッキング切り替え

ライブで長引いた場合は、以下のpatchや事前説明に切り替えます。

```text
demo/scenarios/patches/break_single_for_copilot.diff
demo/scenarios/patches/fix_single_expected.diff
demo/scenarios/patches/break_multi_for_claude.diff
demo/scenarios/patches/fix_multi_expected.diff
```
