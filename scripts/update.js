// ワークスペースと各リポジトリのmainを最新化する。main以外を開いているリポジトリは取得だけ行う。
import { existsSync } from "node:fs";
import { join } from "node:path";
import { capture, repoDir, repos, root, run } from "./common.js";

function update(name, dir) {
  if (!existsSync(dir)) {
    console.log(`\n${name}: 未取得です（npm run setup）`);
    return;
  }

  run("git", ["fetch", "--prune", "--tags", "origin"], dir);

  const branch = capture("git", ["branch", "--show-current"], dir);
  if (branch !== "main") {
    console.log(
      `${name}: ${branch || "detached HEAD"}を開いているため、取り込みをスキップします`
    );
    return;
  }

  const before = capture("git", ["rev-parse", "HEAD"], dir);
  // 分岐した場合や未コミットの変更と衝突する場合は、何も変更せずに失敗する
  run("git", ["merge", "--ff-only", "origin/main"], dir);
  run("git", ["submodule", "update", "--init", "--recursive"], dir);

  const changed = capture(
    "git",
    ["diff", "--name-only", before, "HEAD", "--", "package-lock.json"],
    dir
  );
  // npm ciはlinkを解除するため、lockfileが変わった場合だけ実行する
  if (changed) run("npm", ["ci"], dir);
}

const targets = [
  ["bicpema-workspace", root],
  ...repos.map(({ name }) => [name, repoDir(name)])
];
const failed = [];

for (const [name, dir] of targets) {
  try {
    update(name, dir);
  } catch (error) {
    console.error(`\n${name}: 失敗しました（${error.message}）`);
    failed.push(name);
  }
}

if (failed.length > 0) {
  console.error(`\n最新化に失敗したリポジトリ: ${failed.join("、")}`);
  process.exitCode = 1;
}
