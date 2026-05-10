# Test Strategy

## 今回実施

- Unit Test
- Mock Integration Test
- GitHub Actions
- Claude Codeによる失敗修正

## 今回対象外

- Real Integration Test
- EC2上テスト
- DB / S3 / internal API接続
- 本格E2E

## 方針

PR段階では、GitHub-hosted runnerでUnit Test / Mock IT / buildを行う。
EC2以降は、次段階でself-hosted runnerにより確認する。
