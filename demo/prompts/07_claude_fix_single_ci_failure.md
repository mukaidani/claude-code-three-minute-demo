# Prompt 07: Claude Codeで単一ファイルCI失敗を修正

npm test が失敗しています。

目的:

AC-SCH-003「過去日時は登録できない」を満たすように修正してください。

制約:

- テストを削除しない
- テストの期待値を弱めない
- ACを満たす実装に戻す
- 変更前に原因を説明する
- 修正後に npm test を実行して結果を確認してください

確認してほしいもの:

- docs/03_acceptance_criteria.md
- docs/16_ac_test_matrix.md
- src/services/ScheduleService.ts
- test/ScheduleService.test.ts
- test/ScheduleApi.test.ts

出力:

1. 原因
2. 修正対象ファイル
3. 修正内容
4. 実行したテスト
5. 結果
