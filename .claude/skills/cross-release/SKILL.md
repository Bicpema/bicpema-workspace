---
name: cross-release
description: "bicpema-lib・bicpema-cliの変更を利用側へ届ける標準ワークフローを提供するスキルです。依存順にリリースし、参照タグを更新するPRを作成します。使用例: libの部品変更をbicpemaに反映する。1つのリポジトリだけのリリースには各リポジトリの手順を使います。"
argument-hint: "起点のリポジトリ（bicpema-lib または bicpema-cli）"
---

# 横断リリーススキル

## 前提

- タグのpushとPRのマージは、実行前にユーザーの承認を得ます。
- `npm run unlink` でlinkを解除してから始めます。
- 依存先のタグがない状態で、利用側のPRをマージしません。

## 手順

1. `npm run status` で各リポジトリの状態と、参照タグと最新タグの差を確認します。
1. 起点が `bicpema-lib` の場合は、`repos/bicpema-lib/.claude/skills/release/SKILL.md` に従ってリリースします。
1. `repos/bicpema-cli` で参照タグを更新するPRを作成し、マージします。

    ```bash
    npm install --save-dev github:Bicpema/bicpema-lib#<libのタグ>
    ```

1. `repos/bicpema-cli/README.md` の「リリース」に従い、`version` を更新してタグを作成します。READMEのインストール例のタグも合わせて更新します。
1. `repos/bicpema` で参照タグをまとめて更新するPRを作成します。

    ```bash
    npm install --save-dev github:Bicpema/bicpema-lib#<libのタグ> github:Bicpema/bicpema-cli#<cliのタグ>
    ```

1. サイトのリリースが必要な場合は、`repos/bicpema/.claude/skills/release/SKILL.md` に従います。

起点が `bicpema-cli` の場合は手順4から始めます。`bicpema-cli` が `bicpema-lib` を参照するのは `devDependencies` のため、雛形に影響しないlibの変更では、`bicpema` の参照タグの更新だけで足りるかをユーザーに確認します。

## 完了条件

- [ ] `npm run status` で、利用側の参照タグが意図したタグになっている
- [ ] 各PRのCIが成功している
