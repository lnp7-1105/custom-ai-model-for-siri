import { DEFAULT_ACCOUNT_TEXT } from "./config.mjs";
import { DEFAULT_PROVIDER, PROVIDERS } from "./providers.mjs";

/**
 * 官方服务商的「密钥 + 模型名」两个参数。
 * @param {string} id PROVIDERS 里的名称
 * @returns {{name:string,value:string,desc:string[]}[]} 两个参数的定义
 */
const official = id => {
	const { arg, label, model } = PROVIDERS[id];
	return [
		{ name: `${arg}Key`, value: "", desc: [`[${label}] 密钥`, "在官方开发者平台创建，网页版的订阅登录不能用。"] },
		{ name: `${arg}Model`, value: model, desc: [`[${label}] 模型名称`, "改成你的账号能用的模型。"] },
	];
};

const ON_OFF = ["1", "0"];

/**
 * 模块参数表：名称、默认值、说明（desc 数组的每一项占一行）。
 * 模块文件里的 #!arguments、#!arguments-desc 和脚本的 argument 都由它生成，不会和代码对不上。
 * options 是只能从几个值里选的参数（Loon 的插件参数里做成下拉）。
 */
export const ARGUMENTS = [
	{
		name: "Provider",
		value: DEFAULT_PROVIDER,
		options: Object.keys(PROVIDERS),
		desc: ["[对话] 现在用哪一家", "    ├ grok: Grok（xAI）", "    ├ claude: Claude（Anthropic）", "    ├ openai: GPT（OpenAI）", "    ├ gemini: Gemini（Google）", "    ├ deepseek: DeepSeek", "    └ relay: 普通中转（OpenAI 兼容）", "想换一家，只改这一项。"],
	},
	...["grok", "claude", "openai", "gemini", "deepseek"].flatMap(official),
	{ name: "RelayURL", value: "", desc: ["[中转] 地址", "写到 /v1 为止，例如 https://example.com/v1。", "只写域名时会自动补上 /v1。"] },
	{ name: "RelayKey", value: "", desc: ["[中转] 密钥", "自己搭的中转不需要密钥时可以留空。"] },
	{ name: "RelayModel", value: "", desc: ["[中转] 模型名称", "按中转给的名称填写，必填。"] },
	{ name: "RelayFormat", value: "openai", options: ["openai", "anthropic"], desc: ["[中转] 接口格式", "    ├ openai: OpenAI 格式（绝大多数中转）", "    └ anthropic: Claude 格式", "不确定就保持 openai。"] },
	{ name: "CustomFeatureModels", value: "0", options: ON_OFF, desc: ["[模型] 自定义其他功能模型", "默认所有功能都跟随主对话模型。开启后可为识图、搜索整理单独选择模型。"] },
	{ name: "VisionProvider", value: "same", options: ["same", ...Object.keys(PROVIDERS)], desc: ["[视觉智能] 使用哪一家模型", "same: 跟随对话模型；也可以单独选择已配置密钥的服务商。"] },
	{ name: "VisionModel", value: "", desc: ["[视觉智能] 独立模型名称", "留空使用所选服务商的默认模型。密钥沿用对应服务商的 Key。"] },
	{ name: "VisionCustomModel", value: "0", options: ON_OFF, desc: ["[视觉智能] 自定义识图模型", "先开启 CustomFeatureModels，再单独选择识图服务商和模型。"] },
	{ name: "SearchModelProvider", value: "same", options: ["same", ...Object.keys(PROVIDERS)], desc: ["[联网搜索] 用哪一家模型整理结果", "same: 跟随对话模型；也可以单独选择已配置密钥的服务商。"] },
	{ name: "SearchModel", value: "", desc: ["[联网搜索] 整理结果的模型名称", "留空使用所选服务商的默认模型。密钥沿用对应服务商的 Key。"] },
	{ name: "SearchCustomModel", value: "0", options: ON_OFF, desc: ["[联网搜索] 自定义整理模型", "先开启 CustomFeatureModels，再单独选择整理服务商和模型。"] },
	{ name: "SearchProvider", value: "off", options: ["off", "tavily"], desc: ["[联网搜索] 搜索服务", "选择 tavily 后填写 SearchKey，支持联网搜索的问题会调用 Tavily。"] },
	{ name: "SearchKey", value: "", desc: ["[联网搜索] Tavily API Key", "在 Tavily 控制台创建。留空并关闭 SearchProvider 时不启用搜索。"] },
	{
		name: "ImageProvider",
		value: "",
		desc: ["[画图] 用哪一家画图", "    ├ grok", "    ├ openai", "    ├ gemini", "    └ relay: 用上面中转的地址和密钥", "留空表示不画图。", "密钥用上面对应那一家的。", "对话模型需要支持工具调用。"],
	},
	{ name: "ImageModel", value: "", desc: ["[画图] 模型名称", "留空用默认。用 relay 画图时必填。"] },
	{ name: "SystemPrompt", value: "", desc: ["[通用] 系统提示词", "留空用内置的。", "里面不要出现英文双引号。"] },
	{ name: "ComposePrompt", value: "", desc: ["[创作] 系统提示词", "写作工具里的「撰写」用。留空用内置的。", "里面不要出现英文双引号。", "输出格式的要求（正文加三条修改建议）会自动附在后面，不用写。"] },
	{ name: "VisionPrompt", value: "", desc: ["[视觉智能] 系统提示词", "相机识图用。留空用内置的。", "里面不要出现英文双引号。"] },
	{ name: "MaxTokens", value: "", desc: ["[通用] 回答最多多少 token", "留空由服务商决定（Claude 默认 4096）。"] },
	{ name: "Timeout", value: "60", desc: ["[通用] 最多等多少秒", "要等模型写完才会显示，画图更慢。", "范围 10 到 110，默认 60。"] },
	{ name: "Policy", value: "", desc: ["[通用] 请求模型时走哪个策略", "留空按你的规则自动选。", "连不上时，填你的代理策略组名称。"] },
	{
		name: "AccountText",
		value: DEFAULT_ACCOUNT_TEXT,
		desc: ["[设置页] 账号名处显示的文字", "可以用：{provider} 服务商、{model} 模型名、{balance} 余额。", "用「 · 」隔开成几段，哪一段的内容是空的，这一段就不显示。", "目前只有 DeepSeek 能查余额。"],
	},
	{ name: "EnableChat", value: "1", options: ON_OFF, desc: ["[接管] Siri 对话", "    ├ 1: 用你的模型回答（默认）", "    └ 0: 原样交给千问"] },
	{ name: "EnableCompose", value: "1", options: ON_OFF, desc: ["[接管] 写作工具里的「撰写」", "    ├ 1: 用你的模型来写（默认）", "    └ 0: 原样交给千问"] },
	{ name: "EnableVision", value: "1", options: ON_OFF, desc: ["[接管] 视觉智能（相机识图）", "    ├ 1: 用你的模型识图（默认），模型必须能识图", "    └ 0: 原样交给千问"] },
	{ name: "EnableAccount", value: "1", options: ON_OFF, desc: ["[接管] 设置页里的账号名", "    ├ 1: 显示「模型名 · 余额」（默认）", "    └ 0: 显示千问原来的账号"] },
	{ name: "LogLevel", value: "WARN", options: ["OFF", "ERROR", "WARN", "INFO", "DEBUG", "ALL"], desc: ["[调试] 日志等级", "    ├ OFF: 关闭", "    ├ ERROR: 只记录错误", "    ├ WARN: 警告及以上（默认）", "    ├ INFO: 信息及以上", "    ├ DEBUG: 调试", "    └ ALL: 全部"] },
];

/** Loon 插件页只保留常用开关和通用项；模型与凭据在网页设置页按功能配置。 */
const LOON_VISIBLE_NAMES = new Set(["EnableChat", "EnableCompose", "EnableVision", "EnableAccount", "Timeout", "Policy", "LogLevel"]);
export const LOON_ARGUMENTS = ARGUMENTS.filter(({ name }) => LOON_VISIBLE_NAMES.has(name));
