// 各リポジトリのブランチ・未コミット変更と、リポジトリ間の依存の状態を表示する。
import { existsSync, lstatSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { capture, repoDir, repos } from "./common.js";

/** リモートの正式版タグ（vX.Y.Z）のうち最新のものを返す */
function latestTag(url) {
  const tags = capture("git", [
    "ls-remote",
    "--tags",
    "--refs",
    "--sort=-v:refname",
    url
  ]);
  return tags.match(/refs\/tags\/(v\d+\.\d+\.\d+)$/m)?.[1] ?? "なし";
}

const latest = new Map();

for (const { name, dependsOn } of repos) {
  const dir = repoDir(name);
  if (!existsSync(dir)) {
    console.log(`\n${name}: 未取得です（npm run setup）`);
    continue;
  }

  const branch = capture("git", ["branch", "--show-current"], dir);
  const changes = capture("git", ["status", "--porcelain"], dir);
  const count = changes ? changes.split("\n").length : 0;
  console.log(`\n${name}: ${branch || "detached HEAD"}（未コミット ${count}件）`);

  const manifest = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
  const specs = { ...manifest.dependencies, ...manifest.devDependencies };

  for (const depName of dependsOn) {
    const dep = repos.find((repo) => repo.name === depName);
    if (!latest.has(depName)) latest.set(depName, latestTag(dep.url));

    const installed = join(dir, "node_modules", dep.package);
    let state = "未インストール";
    if (existsSync(installed)) {
      state = lstatSync(installed).isSymbolicLink() ? "link中" : "タグ版";
    }

    const pinned = specs[dep.package]?.split("#")[1] ?? "指定なし";
    console.log(
      `  ${dep.package}: 参照 ${pinned} / 最新 ${latest.get(depName)} / ${state}`
    );
  }
}
