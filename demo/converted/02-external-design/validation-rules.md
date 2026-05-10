# 入力チェック

| Rule ID | 対象 | 条件 | 期待結果 | AC |
|---|---|---|---|---|
| VAL-SCH-001 | title | 空 | 登録不可 | AC-SCH-001 |
| VAL-SCH-002 | start_at | 空 | 登録不可 | AC-SCH-001 |
| VAL-SCH-003 | start_at | 現在時刻より過去 | 登録不可 | AC-SCH-003 |
| VAL-SCH-004 | end_at | 空 | start_at+1hで補完 | AC-SCH-004 |
