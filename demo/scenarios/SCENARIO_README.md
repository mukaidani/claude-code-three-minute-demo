# デモシナリオ

## シナリオ1: 初期PR CI

目的:

- base repoで `npm test`, `npm run build`, GitHub Actionsが通ることを見せる

## シナリオ2: GitHub Copilot Agentで単一故障修正

目的:

- 小さいIssueであればCopilot Agentが修正PRを作れることを見せる

準備:

```powershell
git checkout dev
git checkout -b demo/copilot-single-break
git apply demo/scenarios/patches/break_single_for_copilot.diff
git add .
git commit -m "break past-date validation for copilot demo"
git push -u origin demo/copilot-single-break
```

GitHubでPRを作成し、`demo/scenarios/issues/01_copilot_fix_single_failure_issue.md` の内容をIssue/PR説明に使う。

## シナリオ3: Claude Codeで複数ファイル故障修正

目的:

- Copilot AgentよりClaude Codeを使う価値が出やすい、複数ファイル横断修正を見せる

準備:

```powershell
git checkout dev
git checkout -b demo/claude-multi-break
git apply demo/scenarios/patches/break_multi_for_claude.diff
git add .
git commit -m "break multi-file behaviour for claude demo"
git push -u origin demo/claude-multi-break
```

Claude Codeには `demo/prompts/08_claude_fix_multi_file_ci_failure.md` を投げる。

## 3分クッキング用

ライブ修正が長引いたら、expected patchを見せる。

```text
patches/fix_single_expected.diff
patches/fix_multi_expected.diff
```
