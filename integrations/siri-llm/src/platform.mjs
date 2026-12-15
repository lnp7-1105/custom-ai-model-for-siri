import { $app } from "./deps.mjs";

/** 当前运行的代理工具；认不出来（Node 里跑测试、本地预览）时按 Surge */
export const APP = ["Loon", "Stash", "Quantumult X"].includes($app) ? $app : "Surge";

export const PARAMS = APP === "Surge" ? "模块参数" : "设置面板";

/** 缺配置时告诉用户去哪里补 */
export const FIX_HINT = APP === "Surge" ? "请在 Surge 的模块参数里补上。" : "请在设置面板里补上（iOS 设置 > 千问 > 反馈与申诉）。";
