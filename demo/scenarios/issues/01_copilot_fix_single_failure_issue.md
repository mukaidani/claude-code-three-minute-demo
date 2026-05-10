# Issue: AC-SCH-003 過去日時登録禁止のCI失敗を修正する

## Goal

予定登録時、開始日時が現在時刻より過去の場合は登録できないようにする。
現在、デモ用に過去日時チェックが壊れており、Unit Testが失敗する。

## Scope In

- `src/services/ScheduleService.ts` の過去日時チェックを修正する
- `test/ScheduleService.test.ts` を通す
- `test/ScheduleApi.test.ts` を通す
- `npm run build` を通す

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
- buildが通る

## Copilot Agentへの依頼文

このIssueを解決するPRを作成してください。
テストを削除せず、テストの期待値も弱めず、AC-SCH-003を満たす実装修正を行ってください。
