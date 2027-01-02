# bicpema-workspace

[bicpema](https://github.com/Bicpema/bicpema)・[bicpema-cli](https://github.com/Bicpema/bicpema-cli)・[bicpema-lib](https://github.com/Bicpema/bicpema-lib) を横断して開発するためのワークスペースです。

各リポジトリは `repos/` に独立してcloneします（git管理対象外）。履歴・CI・リリースは各リポジトリで管理します。

## はじめ方

Node.jsは `.nvmrc` のバージョンを使います。

```bash
npm run setup
```

## コマンド

| コマンド         | 内容                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------- |
| `npm run setup`  | 未取得のリポジトリをcloneし、依存パッケージを入れる                                         |
| `npm run dev`    | bicpemaのサイトとシミュレーションを起動する（<http://localhost:1313/>、`Ctrl+C` で終了）    |
| `npm run update` | ワークスペースと各リポジトリの `main` を最新化する（`main` 以外を開いている場合は取得のみ） |
| `npm run status` | ブランチ、未コミット変更、参照中のタグと最新タグ、linkの状態を表示する                      |
| `npm run link`   | 依存先を `repos/` 配下の作業中のソースに差し替える                                          |
| `npm run unlink` | lockfileに記録されたタグ版に戻す                                                            |

## Claude Codeでの利用

ワークスペース直下で起動します。各リポジトリの `CLAUDE.md` とスキルは、そのリポジトリのファイルを扱った時点で読み込まれます。
