# Prompt 01: Word / Excel からMarkdown設計書候補へ変換

以下のWord / Excel資料を、Claude CodeやGitHub Copilot Agentが実装時に参照しやすいMarkdown設計書候補へ変換してください。

対象資料:

- schedule_requirements_demo.docx
- schedule_external_design_demo.xlsx
- schedule_db_design_demo.xlsx

目的:

- 未整理のWord / Excel資料から、AIが扱いやすいMarkdown設計書候補を作る
- まだ正本Docsにはしない
- AIが推測した内容、矛盾、未確定事項を分離する

出力先想定:

```text
docs/_converted/
  01-requirements/
    requirements.md
    acceptance-criteria.md
    scope.md
  02-external-design/
    screens/
      schedule-list.md
      schedule-create.md
    validation-rules.md
    messages.md
  04-api-design/
    openapi.yaml
  05-db-design/
    schema.sql
    db-notes.md
  06-test-design/
    test-strategy.md
    ac-test-matrix.md
    manual-acceptance-test-spec.md
  assumptions.md
  spec-conflicts.md
  open-questions.md
  conversion-report.md
```

制約:

- 原文にない仕様を勝手に確定仕様として補完しない
- 推測した内容は `assumptions.md` に分離する
- 資料間の矛盾は `spec-conflicts.md` に分離する
- 未確定事項は `open-questions.md` に分離する
- 要件、AC、外部設計、API設計、DB設計、テスト設計に分類する
- EC2、DB実接続、S3、internal API、E2Eは今回は範囲外として記録する
- テストはUnit Test、Mock Integration Test、Real Integration Test、E2E、Manual Acceptanceに分ける
- Real IT / E2Eが必要なものは、今回未実施または後続確認として明記する

最後に以下を出してください。

1. 生成したファイル一覧
2. 仕様として確定できるもの
3. assumptions
4. spec-conflicts
5. open-questions
6. AC-Test Matrixの概要
7. 人間レビューが必要な点
