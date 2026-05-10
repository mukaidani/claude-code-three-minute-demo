# Issue: 複数ファイルにまたがるCI失敗をClaude Codeで修正する

## Goal

複数ファイルにまたがる故障を、docsのACに合わせて修正する。

## Known failures

- 終了日時未入力時のデフォルトが開始日時+1時間ではなくなっている
- APIの一覧レスポンス形式が `{ schedules: [...] }` ではなくなっている

## Scope In

- `src/services/ScheduleService.ts` の終了日時デフォルトを修正する
- `src/app.ts` の一覧APIレスポンス形式を修正する
- Unit Testを通す
- Mock Integration Testを通す
- buildを通す

## Scope Out

- DB実接続
- S3接続
- internal API接続
- EC2 deploy
- E2E

## Claude Codeへの依頼

`demo/prompts/08_claude_fix_multi_file_ci_failure.md` を使って、原因分析と修正を行う。
