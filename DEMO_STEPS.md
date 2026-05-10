# Demo Steps

## 今日、家で確認する最短ルート

```bash
npm install
npm test
npm run build
npm start
```

ブラウザで `http://localhost:3000` を開く。

## 明日見せる順番

1. `docs/03_acceptance_criteria.md` を見せる
2. `docs/16_ac_test_matrix.md` を見せる
3. `src/services/ScheduleService.ts` を見せる
4. `test/ScheduleService.test.ts` と `test/ScheduleApi.test.ts` を見せる
5. `npm test` を実行する
6. `npm run build` を実行する
7. `npm start` で画面を開く
8. GitHub ActionsのCI画面を見せる
9. わざと壊してCIが落ちる例を説明する
10. AIに失敗ログを渡して直す流れを説明する

## 口頭説明

このデモではCopilotを使っていません。
家ではCopilot Freeが止まっているため、Copilotが担当する小さな実装補助はChatGPTのファイル生成で代替しています。

見せたい本体は、Copilotそのものではなく、

```text
設計Docs
→ 実装
→ Unit Test / Mock Integration Test
→ GitHub Actions CI
→ CI失敗時のAI修正
```

という開発の流れです。
