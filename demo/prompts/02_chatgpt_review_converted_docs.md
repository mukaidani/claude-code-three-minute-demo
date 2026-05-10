# Prompt 02: 変換済みMarkdown設計書候補レビュー

`docs/_converted/` の設計書候補をレビューしてください。

確認観点:

1. AIの推測が本文の確定仕様に混ざっていないか
2. assumptions / spec-conflicts / open-questions が分離されているか
3. ACが受入条件として明確か
4. ACに対応するテスト観点があるか
5. Unit Test / Mock Integration Test / Real IT / E2E / Manual が混同されていないか
6. DB / S3 / internal API / EC2 / E2E が今回範囲外として正しく扱われているか
7. API設計とDB設計とテスト設計がつながっているか
8. 人間レビューが必要な論点が明確か

出力:

```text
review-report.md
```

出力内容:

- Verdict: PASS / PASS_WITH_HUMAN_CHECK / BLOCK
- 修正すべき点
- 人間確認が必要な点
- 正本Docsへ昇格してよい範囲
- 昇格してはいけない範囲
