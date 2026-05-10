# Test Strategy

## L1: Unit Test

Service層の業務ロジックを確認する。

- 過去日時登録禁止
- 終了日時未入力時の1時間補完
- 必須入力

## L2: Mock Integration Test

Express APIからService、InMemoryRepositoryまでの流れを確認する。
実DB・実外部APIは使わない。

## L3: Real Integration Test

今回の家デモでは対象外。ENV_REQUIREDとして後続化する。

## L4: Manual Acceptance

ブラウザで画面を開き、予定登録と一覧表示を手動確認する。
