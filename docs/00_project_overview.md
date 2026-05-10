# Project Overview

予定メモアプリの最小PoC。

目的は完成品アプリではなく、以下の流れを家で短時間に確認すること。

```text
ChatGPTで初期実装
→ ローカルテスト
→ GitHub Actions CI
→ わざと失敗
→ AIで修正
```

## Scope In

- 予定一覧API
- 予定登録API
- 過去日時登録禁止
- 終了日時未入力時の開始日時+1時間補完
- FakeClock
- Unit Test
- Mock Integration Test
- 最小Web画面
- GitHub Actions

## Scope Out

- 認証
- 外部API実接続
- 本格DB
- 全画面E2E
- 本番運用
