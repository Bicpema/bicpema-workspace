import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";

export const root = resolve(import.meta.dirname, "..");

/** repos.jsonの定義（依存される側から順に並ぶ） */
export const repos = JSON.parse(readFileSync(join(root, "repos.json"), "utf8"));

export const repoDir = (name) => join(root, "repos", name);

/** 出力をそのまま表示してコマンドを実行する。失敗した場合は例外を投げる */
export function run(command, args, cwd = root) {
  console.log(`\n$ ${command} ${args.join(" ")}  (${cwd})`);
  execFileSync(command, args, { cwd, stdio: "inherit" });
}

/** コマンドの標準出力を返す */
export function capture(command, args, cwd) {
  return execFileSync(command, args, {
    cwd,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"]
  }).trim();
}
