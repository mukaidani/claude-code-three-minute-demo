# AC-Test Matrix

| AC | 内容 | UT | Mock IT | E2E/Human |
|---|---|---|---|---|
| AC-SCH-001 | 予定を登録できる | ScheduleService.test.ts | ScheduleApi.test.ts | ブラウザ手動確認 |
| AC-SCH-002 | 終了日時未入力なら+1時間 | ScheduleService.test.ts | ScheduleApi.test.ts | ブラウザ手動確認 |
| AC-SCH-003 | 過去日時は登録不可 | ScheduleService.test.ts | ScheduleApi.test.ts | ブラウザ手動確認 |
| AC-SCH-004 | 予定一覧を表示できる | - | ScheduleApi.test.ts | ブラウザ手動確認 |
