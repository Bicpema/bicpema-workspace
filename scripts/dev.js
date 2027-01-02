// bicpemaのHugoサーバーとシミュレーションの監視ビルドをまとめて起動する。片方が終了したらもう片方も止める。
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { repoDir } from "./common.js";

const cwd = repoDir("bicpema");

if (!existsSync(join(cwd, "node_modules"))) {
  console.error(
    "bicpemaの準備ができていません。npm run setup を実行してください"
  );
  process.exit(1);
}

// 追加の引数はHugoに渡す（例: npm run dev -- --port 1314）
const commands = [
  ["hugo", ["server", "-D", ...process.argv.slice(2)]],
  ["npm", ["run", "dev"]]
];
const children = [];
let stopping = false;

function stop(exitCode) {
  if (stopping) return;
  stopping = true;
  process.exitCode = exitCode;
  for (const child of children) child.kill("SIGTERM");
}

for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) {
  process.on(signal, () => stop(0));
}

for (const [command, args] of commands) {
  console.log(`$ ${command} ${args.join(" ")}  (${cwd})`);
  const child = spawn(command, args, { cwd, stdio: "inherit" });
  children.push(child);

  child.on("error", (error) => {
    console.error(
      error.code === "ENOENT"
        ? `${command} が見つかりません。インストールしてください`
        : `${command} を起動できませんでした（${error.message}）`
    );
    stop(1);
  });
  child.on("exit", (code) => stop(code ?? 1));
}
