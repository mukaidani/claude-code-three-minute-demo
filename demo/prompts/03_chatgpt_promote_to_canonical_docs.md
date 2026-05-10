# Prompt 03: 正本Docs昇格

人間レビュー済みの `docs/_converted/` を、実装エージェントが読んでよい正本Docsへ昇格する案を作ってください。

出力先想定:

```text
docs/
  00_project_overview.md
  03_acceptance_criteria.md
  10_test_strategy.md
  11_mock_test_plan.md
  16_ac_test_matrix.md
```

制約:

- 未解決の assumptions / spec-conflicts / open-questions は確定仕様へ混入させない
- EC2 / DB / S3 / internal API / E2E は今回のデモ範囲外として明記する
- 実装対象は、予定一覧API、予定登録API、過去日時登録禁止、終了日時未入力時の+1時間設定、Unit Test、Mock Integration Testまでとする

出力:

- 正本Docs案
- 昇格しなかった項目一覧
- 人間確認が必要な項目一覧
