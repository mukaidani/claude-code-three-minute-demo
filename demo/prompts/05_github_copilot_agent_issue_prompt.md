# Prompt 05: GitHub Copilot Agentに渡すIssue文

## Title

AC-SCH-003: 過去日時登録禁止のCI失敗を修正する

## Goal

予定登録時、開始日時が現在時刻より過去の場合は登録できないようにする。
現在、意図的に過去日時チェックが壊れており、Unit Testが失敗している。

## Scope In

- `src/services/ScheduleService.ts` の過去日時チェックを修正する
- `test/ScheduleService.test.ts` の既存テストを通す
- `test/ScheduleApi.test.ts` の既存テストを通す
- テストを削除しない
- テストの期待値を弱めない

## Scope Out

- DB実接続
- S3接続
- internal API接続
- EC2 deploy
- E2E
- UI redesign

## Acceptance Criteria

- AC-SCH-003: 過去日時の予定は登録できない
- Unit Testが通る
- Mock Integration Testが通る
- `npm run build` が通る

## Notes

このIssueは、GitHub Copilot Agentが小さいCI失敗修正PRを作れることを見せるためのデモ用Issueです。
