# GitHubデモ用コマンド

## 1. 最初のpush

VS Codeでこのフォルダを開いた状態で実行します。

```powershell
git init
git add .
git commit -m "add claude code development process demo"
git branch -M main
git remote remove origin 2>$null
git remote add origin https://github.com/mukaidani/claude-code-dev-process-demo.git
git push -u origin main
```

## 2. devブランチを作る

```powershell
git checkout -b dev
git push -u origin dev
git checkout main
```

## 3. Copilot Agent用の単一故障ブランチを作る

```powershell
git checkout dev
git checkout -b demo/copilot-single-break
git apply demo/scenarios/patches/break_single_for_copilot.diff
git add .
git commit -m "break past-date validation for copilot demo"
git push -u origin demo/copilot-single-break
```

その後、GitHub上で `demo/copilot-single-break` から `dev` へのPRを作ります。
Issue文は以下を使います。

```text
demo/scenarios/issues/01_copilot_fix_single_failure_issue.md
```

## 4. Claude Code用の複数ファイル故障ブランチを作る

```powershell
git checkout dev
git checkout -b demo/claude-multi-break
git apply demo/scenarios/patches/break_multi_for_claude.diff
git add .
git commit -m "break multi-file behaviour for claude demo"
git push -u origin demo/claude-multi-break
```

その後、GitHub上で `demo/claude-multi-break` から `dev` へのPRを作ります。
Claude Codeに投げるプロンプトは以下です。

```text
demo/prompts/08_claude_fix_multi_file_ci_failure.md
```

## 5. patchを戻したい場合

```powershell
git reset --hard
git clean -fd
```
