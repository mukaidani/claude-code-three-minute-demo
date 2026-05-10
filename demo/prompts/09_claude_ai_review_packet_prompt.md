# Prompt 09: Claude CodeでAI Review Packet作成

現在の差分、docs、テスト結果を前提に、人間レビュー用のAI Review Packetを作成してください。

目的:

人間が全部のコードを読むのではなく、merge判断に必要な点を短く確認できるようにすることです。

出力形式:

```markdown
# AI Review Packet

## Verdict
PASS / PASS_WITH_HUMAN_CHECK / BLOCK

## Summary

## Changed Files

## Related AC

## AC Coverage
| AC | Implemented | Tested | Evidence | Concern |
|---|---:|---:|---|---|

## Test Result
| Test | Type | Result | Evidence |
|---|---|---|---|

## Scope Check

## Real IT / E2E Status

## Human Review Requests
| Priority | Item | Why human must check |
|---|---|---|

## Merge Recommendation
```

制約:

- 不明点を勝手にOKにしない
- Real IT / E2E未実施を完了扱いしない
- EC2 / DB / S3 / internal API は今回範囲外または次段階と明記する
- 人間判断が必要な点は必ずHuman Review Requestsに入れる
