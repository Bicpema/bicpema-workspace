// 未取得のリポジトリをcloneし、依存パッケージを入れる。取得済みの作業内容には触れない。
import { existsSync } from "node:fs";
import { join } from "node:path";
import { repoDir, repos, run } from "./common.js";

for (const { name, url } of repos) {
  const dir = repoDir(name);

  if (existsSync(dir)) {
    console.log(`\n${name}: clone済みのためスキップします`);
  } else {
    run("git", ["clone", "--recurse-submodules", url, dir]);
  }

  if (!existsSync(join(dir, "node_modules"))) {
    run("npm", ["ci"], dir);
  }
}
