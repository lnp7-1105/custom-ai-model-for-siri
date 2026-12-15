# Siri 大模型 · Loon 专版

让 Siri 使用你自己的大模型，支持对话、生图、视觉识别、写作工具「撰写」、联网搜索和设置页账号名。支持 Grok、Claude、GPT、Gemini、DeepSeek，以及 OpenAI 兼容中转。

## 安装

### 1. 添加 Loon 插件

在 Loon 的插件页面添加远程插件，填入：

```text
https://raw.githubusercontent.com/lnp7-1105/custom-ai-model-for-siri/main/integrations/siri-llm/Siri.LLM.lpx
```

添加后启用插件。

### 2. 开启 HTTPS 解密

在 Loon 中安装并信任 HTTPS 解密证书，然后开启以下主机的 MITM：

```text
prod-yabuli.qianwen.com
oauth2-open.qianwen.com
yabuli-sh-prod.oss-cn-shanghai.aliyuncs.com
```

这些主机也已列在插件的 `[MitM]` 配置段。确认 Loon 全局 HTTPS 解密已启用，并在 iOS 系统中信任证书。

### 3. 配置模型

打开 **iOS 设置 → 千问 → 反馈与申诉 → 模型**，选择对话服务商，填写 API Key 和模型名，测试连接后保存。使用中转时，填写中转地址、接口格式和模型名。

- 生图默认关闭，在「绘图」中选择服务商和模型即可开启。
- 识图、写作和搜索结果整理默认跟随主对话。打开「自定义其他功能模型」可分别设置，关闭后隐藏独立选项并保留选择。识图模型需要支持图片输入。
- 联网搜索默认关闭。在「联网搜索」中选择 Tavily 并填写 Tavily API Key 即可启用。

同一服务商共用密钥和地址。旧版仅填在插件参数里的配置不会自动转存，更新后请在网页重新填写并保存。已在网页保存的设置会保留。

### 4. 试用

用 Siri 发起普通对话，在网页「概览」查看运行记录。插件默认接管对话、写作、视觉识别和账号名，可在「接管」页分别关闭。

## 常见问题

- **Siri 仍由千问回答**：检查插件是否启用、MITM 证书是否信任，以及请求主机是否走 Loon。
- **提示密钥错误或模型不存在**：检查 API Key、模型名、接口地址和 `RelayFormat`。
- **请求超时**：提高 `Timeout`，确认当前策略能连接所选服务商。
- **插件无法加载脚本**：确认仓库公开可访问，并检查插件中的脚本链接和 `integrations/siri-llm/dist/` 下五个脚本是否存在。
- **设置页打不开**：确认 `oauth2-open.qianwen.com` 已解密，并从千问设置里的反馈与申诉入口打开。

更多参数说明见[完整使用说明](integrations/siri-llm/docs/USAGE.md)，维护和构建说明见[专版 README](integrations/siri-llm/README.md)。

## 来源与许可

本项目以 baby 的 [siri-llm](https://github.com/githubdulong/Script/tree/master/BabyBackup/siri-llm) 为基础进行 Loon 专版维护，遵循 MIT License。第三方依赖许可见 [NOTICE](integrations/siri-llm/NOTICE)。
