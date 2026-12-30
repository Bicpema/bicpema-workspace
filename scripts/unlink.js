// linkを解除し、lockfileに記録されたタグ版へ戻す。
import { repoDir, repos, run } from "./common.js";

for (const { name, dependsOn } of repos) {
  if (dependsOn.length > 0) run("npm", ["ci"], repoDir(name));
}
