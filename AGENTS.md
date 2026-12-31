# AGENTS.md

Bicpemaの3リポジトリを横断して開発するためのワークスペースです。ここにはリポジトリをまたぐルールだけを書きます。各リポジトリの作業は、そのリポジトリの `AGENTS.md` とスキルに従ってください。

## リポジトリ

| フォルダー           | 役割                                | 依存先                         |
| -------------------- | ----------------------------------- | ------------------------------ |
| `repos/bicpema-lib/` | 共通部品・物理計算・Viteプラグイン  | なし                           |
| `repos/bicpema-cli/` | シミュレーションの雛形を生成するCLI | `@bicpema/lib`                 |
| `repos/bicpema/`     | サイトとシミュレーション            | `@bicpema/lib`・`@bicpema/cli` |

## 作業のルール

- `repos/` 配下はそれぞれ独立したgitリポジトリです。コミット・ブランチ・Pull Requestは対象のリポジトリで行います。`git` と `npm` は対象のリポジトリのディレクトリで実行してください。
- 変更は依存される側から順に進めます（`bicpema-lib` → `bicpema-cli` → `bicpema`）。
- `@bicpema/lib` の公開名やパスを変更する場合は、利用側の追従も同じ作業に含めます。
- 未リリースの変更は `npm run link` で利用側に反映して確認します。確認後は `npm run unlink` で戻してください。
- link中は `npm install <パッケージ>` を実行しないでください。linkが解除されます。
- 利用側のPull Requestは、依存先のタグをリリースして参照を更新してからマージします。手順は `cross-release` スキルを参照してください。
- 各リポジトリの `.claude/settings.json` は、ワークスペース直下で起動した場合は適用されません。

## IssueとPull Requestのメタデータ

IssueとPull Requestは、以下の項目をすべて設定します。作成時に設定し、作成後に `gh issue view` / `gh pr view` で空欄がないことを確認してください。値を決められない項目や、選べる値がない項目（オープンなMilestoneがないなど）は、空欄のままにせずユーザーに確認します。

| 項目             | 対象      | 値                                                                                                                               |
| ---------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Assignees        | Issue・PR | 作業者（`--assignee @me`）                                                                                                       |
| Labels           | Issue・PR | `gh label list` から選ぶ。PRは関連Issueと同じ値                                                                                  |
| Milestone        | Issue・PR | オープンなMilestoneから選ぶ。PRは関連Issueと同じ値                                                                               |
| Project          | Issue・PR | `Bicpema`（`--project Bicpema`）。Statusは作業状況に合わせる                                                                     |
| Reviewers        | PR        | `ohiaeni`（`--reviewer ohiaeni`）。作成者が `ohiaeni` の場合は指定できないため空欄                                               |
| Type             | Issue     | `Task` / `Bug` / `Feature`（`gh issue edit <番号> --type <値>`）                                                                 |
| Priority・Effort | Issue     | [Priority/Effortの設定](https://github.com/Bicpema/bicpema/blob/main/AGENTS.md#priorityeffortの設定issue-fields-api)の手順で設定 |
| Blocked by       | Issue     | 依存関係がある場合に[設定](https://github.com/Bicpema/bicpema/blob/main/AGENTS.md#blocked-by--blockingの設定)                    |

関連Issueに空欄がある場合は、先にIssueを設定してからPRに同じ値を付けます。
