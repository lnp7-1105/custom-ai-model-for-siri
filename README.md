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

打开 Loon 插件参数，选择 `Provider`，填写 `APIKey`。`ChatModel` 可留空以使用服务商默认模型。API Key 需在对应服务商的开发者平台创建，网页订阅账号通常不能代替 API Key。使用 `relay` 时，在高级设置项中填写 `RelayURL`、`RelayFormat`，并在 `ChatModel` 中填写中转模型名。

### 4. 试用

先用 Siri 发起普通对话。插件默认接管对话、写作、视觉识别和账号名。生图默认关闭，在 `ImageProvider` 选择服务商启用，选 `same` 可沿用对话服务商。联网搜索默认关闭，在高级设置项中选择 Tavily 并填写 `SearchKey`；搜索结果由主对话模型整理。

视觉与写作默认跟随主对话模型。需要单独选择服务商、模型或密钥时，在相应的高级设置项中填写。视觉模型需要支持图片输入。将 `EnableChat`、`EnableCompose`、`EnableVision` 或 `EnableAccount` 设为 `0`，可将对应功能交回千问。

Loon 插件参数没有可折叠的分组功能。常用的对话和生图参数排在前面，其余参数连续排列并以「高级设置」标识。

## 设置面板

插件启用且 MITM 工作后，在 iOS 设置 → 千问 → 反馈与申诉打开网页设置页，可查看状态、测试连接和管理运行记录。模型和密钥在 Loon 插件参数中配置。

## 常见问题

- **Siri 仍由千问回答**：检查插件是否启用、MITM 证书是否信任，以及请求主机是否走 Loon。
- **提示密钥错误或模型不存在**：检查 API Key、模型名、接口地址和 `RelayFormat`。
- **请求超时**：提高 `Timeout`，确认当前策略能连接所选服务商。
- **插件无法加载脚本**：确认仓库公开可访问，并检查插件中的脚本链接和 `integrations/siri-llm/dist/` 下五个脚本是否存在。
- **设置页打不开**：确认 `oauth2-open.qianwen.com` 已解密，并从千问设置里的反馈与申诉入口打开。

更多参数说明见[完整使用说明](integrations/siri-llm/docs/USAGE.md)，维护和构建说明见[专版 README](integrations/siri-llm/README.md)。

## 来源与许可

本项目以 baby 的 [siri-llm](https://github.com/githubdulong/Script/tree/master/BabyBackup/siri-llm) 为基础进行 Loon 专版维护，遵循 MIT License。第三方依赖许可见 [NOTICE](integrations/siri-llm/NOTICE)。
