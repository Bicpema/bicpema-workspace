// 依存先をrepos/配下の作業中のソースへ差し替える。package.jsonとlockfileは変更しない。
import { repoDir, repos, run } from "./common.js";

for (const { name, dependsOn } of repos) {
  if (dependsOn.length === 0) continue;

  // --no-saveの指定は次のnpm installで戻るため、依存先は1回のコマンドでまとめて指定する
  run(
    "npm",
    ["install", ...dependsOn.map((dep) => `../${dep}`), "--no-save"],
    repoDir(name)
  );
}
