# Prompt 08: Claude Codeで複数ファイルCI失敗を修正

GitHub Actions / npm test が失敗しています。

目的:

複数ファイルにまたがって壊れた予定メモアプリを、ACを満たす形に戻してください。

想定している失敗:

- AC-SCH-004: 終了日時未入力時は開始日時+1時間になる、が壊れている
- APIの一覧レスポンス形式がテスト期待値とずれている
- Unit TestとMock Integration Testの両方が失敗する可能性がある

制約:

- テストを削除しない
- テストの期待値を弱めない
- docsのACに反する修正をしない
- 変更前に原因を説明する
- 修正後に `npm test` と `npm run build` を実行する
- 必要ならAC-Test Matrixとの関係も説明する

確認してほしいもの:

- docs/03_acceptance_criteria.md
- docs/16_ac_test_matrix.md
- src/services/ScheduleService.ts
- src/app.ts
- test/ScheduleService.test.ts
- test/ScheduleApi.test.ts

出力:

1. 失敗原因の分類
2. 修正対象ファイル
3. 修正内容
4. ACとの対応
5. 実行したコマンド
6. 結果
7. 人間が見るべき点
