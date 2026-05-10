# Prompt 04: ChatGPTで初期v0 scaffoldを作る

あなたはWebアプリの初期v0実装を行うAI開発者です。

目的は完成品を一撃で作ることではありません。
後続のGitHub Copilot Agent / Claude Code / GitHub Actionsによる開発プロセスPoCに耐える、最小のv0 scaffoldを作ることです。

正本Docsとして以下を前提にしてください。

```text
docs/00_project_overview.md
docs/03_acceptance_criteria.md
docs/10_test_strategy.md
docs/11_mock_test_plan.md
docs/16_ac_test_matrix.md
```

技術構成:

- Node.js
- TypeScript
- Express
- Vitest
- supertest
- in-memory repository
- FakeClock
- GitHub Actions

実装する機能:

- 予定一覧API
- 予定登録API
- 予定タイトル
- 開始日時
- 終了日時
- 過去日時登録禁止
- 終了日時未入力なら開始日時+1時間
- 最小の予定一覧/予定登録画面

出力してほしいもの:

1. ファイルツリー
2. package.json
3. tsconfig.json
4. vitest.config.ts
5. Expressアプリ本体
6. Service層
7. Repository interface
8. InMemoryRepository
9. FakeClock
10. Unit Test
11. Mock Integration Test
12. public/index.html
13. GitHub Actions workflow
14. README
15. CLAUDE.md
16. DEMO_STEPS.md

制約:

- 外部APIは使わない
- DBは使わない
- S3は使わない
- EC2 deployは今回は範囲外
- controllerを太らせない
- 業務ロジックはserviceに置く
- 外部依存はinterface越しにする
- Unit Testは外部サービスなしで動く
- Mock Integration Testも実外部APIなしで動く
- Real IT / E2Eは後続Issueに分離する
- 本番secretや実接続情報は置かない
- まず動く骨格を優先する
