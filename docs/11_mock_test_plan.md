# Mock Test Plan

| Mock/Fake | 用途 | 前提 | 実環境確認要否 |
|---|---|---|---|
| FakeClock | 現在時刻固定 | 2026-05-06T10:00:00.000Zを現在時刻として扱う | 不要 |
| InMemoryScheduleRepository | DB代替 | プロセス内配列に保存する | 本格DB化時に要確認 |

## ENV_REQUIRED

| Test ID | 内容 | 理由 | 後続対応 |
|---|---|---|---|
| RIT-DB-001 | 実DB migration確認 | 家デモではDB未使用 | 会社PoCで検討 |
| RIT-EXT-001 | 実外部API疎通 | 外部API未使用 | 後続Issue |
