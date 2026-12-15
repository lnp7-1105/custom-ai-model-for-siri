import { fetch } from "./deps.mjs";
import { UpstreamError, errorMessage } from "./llm.mjs";

/** Tavily Search API endpoint. */
const TAVILY_URL = "https://api.tavily.com/search";

/**
 * Model tool declaration for web search.
 */
export const WEB_SEARCH_TOOL = {
	name: "web_search",
	description: "搜索当前网页资料。用户询问最新消息、时效性事实、需要来源的资料，或明确要求联网搜索时使用。",
	parameters: {
		type: "object",
		properties: { query: { type: "string", description: "简洁明确的搜索关键词，尽量包含地区、时间和对象。" } },
		required: ["query"],
	},
};

/**
 * Search Tavily and return a small set of source snippets. Never log the API key or request body.
 * @param {{key:string}} cfg resolved search config
 * @param {string} query search query
 * @param {{timeout:number,policy?:string}} options request limits
 */
export async function searchWeb(cfg, query, { timeout, policy } = {}) {
	const text = String(query ?? "").trim().slice(0, 400);
	if (!text) throw new UpstreamError("模型没有给出搜索关键词。");
	let response;
	try {
		response = await fetch({
			url: TAVILY_URL,
			method: "POST",
			headers: { "Content-Type": "application/json", Accept: "application/json" },
			body: JSON.stringify({ api_key: cfg.key, query: text, search_depth: "basic", max_results: 5, include_answer: false }),
			timeout,
			...(policy && { policy }),
		});
	} catch (error) {
		throw new UpstreamError(`联网搜索请求失败：${error?.message ?? String(error)}`);
	}
	if (response.status < 200 || response.status >= 300) {
		const reason = errorMessage(typeof response.body === "string" ? response.body : "").replaceAll(cfg.key, "[密钥]");
		throw new UpstreamError(`联网搜索服务返回 ${response.status}：${reason}`, response.status);
	}
	let json;
	try {
		json = JSON.parse(typeof response.body === "string" ? response.body : "");
	} catch {
		throw new UpstreamError("联网搜索服务返回的数据格式不正确。");
	}
	if (json.error) throw new UpstreamError(`联网搜索服务报错：${errorMessage(JSON.stringify(json.error)).replaceAll(cfg.key, "[密钥]")}`);
	return (Array.isArray(json.results) ? json.results : [])
		.slice(0, 5)
		.map(item => ({
			title: String(item.title ?? "网页来源").slice(0, 160),
			url: /^https?:\/\//i.test(String(item.url ?? "")) ? String(item.url).slice(0, 1000) : "",
			content: String(item.content ?? "").replace(/\s+/g, " ").slice(0, 1200),
		}))
		.filter(item => item.url && item.content);
}
