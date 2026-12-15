import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { build } from "esbuild";
import { bundleOptions } from "./bundle-options.mjs";
import { renderLoon } from "./src/module.mjs";

/**
 * 构建 Loon 维护版：打包脚本并生成 Siri.LLM.lpx。
 *
 * 环境变量 SCRIPT_BASE：脚本所在网址的前缀，例如 https://raw.githubusercontent.com/你/仓库/main/dist
 *   - 设置了：配置里的脚本路径是完整网址，装的时候各个工具自动下载脚本；
 *   - 没设置：脚本路径是文件名，把 Surge 模块和 dist 里的 .js 放进 Surge 配置目录即可（其余三个工具要用网址）。
 */
const { version } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));
const scriptBase = process.env.SCRIPT_BASE ?? "";

mkdirSync("dist", { recursive: true });
await build({ ...bundleOptions, logLevel: "info" });

const pad = n => String(n).padStart(2, "0");
const now = new Date();
const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
const options = { version, date, scriptBase };
writeFileSync("Siri.LLM.lpx", renderLoon(options));
console.log(`Loon 插件：Siri.LLM.lpx（脚本路径：${scriptBase ? `${scriptBase}/…` : "相对文件名，仅供本地检查"}）`);
if (!scriptBase) console.warn("发布提示：请设置 SCRIPT_BASE 为你托管的 dist raw URL 后重新构建，Loon 才能下载脚本。");
