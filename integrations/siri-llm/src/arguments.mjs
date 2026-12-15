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
	{ name: "ChatModel", value: "", desc: ["[对话] 模型名称", "留空使用服务商默认模型；自定义中转时填写该接口提供的模型名。"] },
	{ name: "APIKey", value: "", desc: ["[对话] API 密钥", "填写所选服务商的开发者 API Key。中转可留空。"] },
	{
		name: "ImageProvider",
		value: "off",
		options: ["off", "same", "grok", "openai", "gemini", "relay"],
		desc: ["[生图] 图片生成服务商", "off: 不启用；same: 使用对话服务商的生图接口；也可选 Grok、GPT、Gemini 或中转。"],
	},
	{ name: "ImageModel", value: "", desc: ["[生图] 图片模型", "留空使用默认生图模型。中转生图时必填。"] },
	{ name: "ImageAPIKey", value: "", desc: ["[生图] API 密钥", "与对话使用同一服务商时留空即可复用主密钥。"] },
	...["grok", "claude", "openai", "gemini", "deepseek"].flatMap(official),
	{ name: "RelayURL", value: "", desc: ["[高级设置] 中转地址", "写到 /v1 为止，例如 https://example.com/v1。", "只写域名时会自动补上 /v1。"] },
	{ name: "RelayKey", value: "", desc: ["[高级设置] 中转密钥", "自己搭的中转不需要密钥时可以留空。"] },
	{ name: "RelayModel", value: "", desc: ["[高级设置] 中转模型名称", "按中转给的名称填写，必填。"] },
	{ name: "RelayFormat", value: "openai", options: ["openai", "anthropic"], desc: ["[高级设置] 中转接口格式", "openai: OpenAI 格式（绝大多数中转）；anthropic: Claude 格式。", "不确定就保持 openai。"] },
	{ name: "VisionProvider", value: "same", options: ["same", ...Object.keys(PROVIDERS)], desc: ["[高级设置] 识图服务商", "留空或 same 跟随对话；也可选其他已配置密钥的服务商。"] },
	{ name: "VisionModel", value: "", desc: ["[高级设置] 识图模型", "留空跟随对话模型；单独选择服务商时留空使用其默认模型。"] },
	{ name: "VisionAPIKey", value: "", desc: ["[高级设置] 识图 API 密钥", "与对话使用同一服务商时留空即可复用主密钥。"] },
	{ name: "CustomFeatureModels", value: "0", options: ON_OFF, desc: ["[模型] 自定义其他功能模型", "旧版网页设置兼容项。"] },
	{ name: "VisionCustomModel", value: "0", options: ON_OFF, desc: ["[视觉智能] 自定义识图模型", "旧版网页设置兼容项。"] },
	{ name: "SearchCustomModel", value: "0", options: ON_OFF, desc: ["[联网搜索] 自定义整理模型", "旧版网页设置兼容项。"] },
	{ name: "SearchModelProvider", value: "same", options: ["same", ...Object.keys(PROVIDERS)], desc: ["[联网搜索] 整理模型服务商", "旧版网页设置兼容项。"] },
	{ name: "SearchModel", value: "", desc: ["[联网搜索] 整理模型名称", "旧版网页设置兼容项。"] },
	{ name: "ComposeProvider", value: "same", options: ["same", ...Object.keys(PROVIDERS)], desc: ["[高级设置] 写作服务商", "留空或 same 跟随对话；也可选其他已配置密钥的服务商。"] },
	{ name: "ComposeModel", value: "", desc: ["[高级设置] 写作模型", "同主服务商时留空跟随对话模型；单独选择服务商时留空使用其默认模型。"] },
	{ name: "ComposeAPIKey", value: "", desc: ["[高级设置] 写作 API 密钥", "与对话使用同一服务商时留空即可复用主密钥。"] },
	{ name: "SearchProvider", value: "off", options: ["off", "tavily"], desc: ["[高级设置] 联网搜索", "选 tavily 后填写 Tavily Key；搜索结果默认由主对话模型整理。"] },
	{ name: "SearchKey", value: "", desc: ["[高级设置] Tavily API Key", "在 Tavily 控制台创建。"] },
	{ name: "SystemPrompt", value: "", desc: ["[通用] 系统提示词", "留空用内置的。", "里面不要出现英文双引号。"] },
	{ name: "ComposePrompt", value: "", desc: ["[高级设置] 写作提示词", "写作工具里的「撰写」用。留空用内置的。", "里面不要出现英文双引号。", "输出格式的要求（正文加三条修改建议）会自动附在后面，不用写。"] },
	{ name: "VisionPrompt", value: "", desc: ["[高级设置] 识图提示词", "相机识图用。留空用内置的。", "里面不要出现英文双引号。"] },
	{ name: "MaxTokens", value: "", desc: ["[高级设置] 回答长度上限", "留空由服务商决定（Claude 默认 4096）。"] },
	{ name: "Timeout", value: "60", desc: ["[高级设置] 最多等待秒数", "范围 10 到 110，默认 60。"] },
	{ name: "Policy", value: "", desc: ["[高级设置] 请求策略", "留空按你的规则自动选。连不上时填代理策略组名称。"] },
	{
		name: "AccountText",
		value: DEFAULT_ACCOUNT_TEXT,
		desc: ["[设置页] 账号名处显示的文字", "可以用：{provider} 服务商、{model} 模型名、{balance} 余额。", "用「 · 」隔开成几段，哪一段的内容是空的，这一段就不显示。", "目前只有 DeepSeek 能查余额。"],
	},
	{ name: "EnableChat", value: "1", options: ON_OFF, desc: ["[高级设置] 接管 Siri 对话", "1 开启，0 原样交给千问。"] },
	{ name: "EnableCompose", value: "1", options: ON_OFF, desc: ["[高级设置] 接管写作工具", "1 开启，0 原样交给千问。"] },
	{ name: "EnableVision", value: "1", options: ON_OFF, desc: ["[高级设置] 接管视觉智能", "1 开启，0 原样交给千问。"] },
	{ name: "EnableAccount", value: "1", options: ON_OFF, desc: ["[高级设置] 自定义账号名", "1 开启，0 显示千问原来的账号。"] },
	{ name: "LogLevel", value: "WARN", options: ["OFF", "ERROR", "WARN", "INFO", "DEBUG", "ALL"], desc: ["[高级设置] 日志等级", "OFF: 关闭；ERROR: 只记录错误；WARN: 警告及以上（默认）。", "INFO: 信息及以上；DEBUG: 调试；ALL: 全部。"] },
];

/** Loon 原生页按基础配置和高级配置分组。 */
const LOON_VISIBLE_NAMES = new Set([
	"Provider", "ChatModel", "APIKey", "ImageProvider", "ImageModel", "ImageAPIKey",
	"VisionProvider", "VisionModel", "VisionAPIKey", "ComposeProvider", "ComposeModel", "ComposeAPIKey",
	"SearchProvider", "SearchKey", "RelayURL", "RelayFormat", "MaxTokens", "Timeout", "Policy",
	"EnableChat", "EnableCompose", "EnableVision", "EnableAccount", "LogLevel",
]);
export const LOON_ARGUMENTS = ARGUMENTS.filter(({ name }) => LOON_VISIBLE_NAMES.has(name));
