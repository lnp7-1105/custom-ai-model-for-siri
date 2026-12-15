# Siri 大模型 · Loon 专版

把 Siri 的问答改用你自己的大模型。支持联网搜索、单独选择视觉识别模型、画图、写作工具「撰写」和设置页账号名。支持 Grok、Claude、GPT、Gemini、DeepSeek、OpenAI 兼容中转及自定义服务商。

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

打开插件参数，选择 `Provider`，填入对应服务商的 API Key 和模型名。首次可以先只配置对话：

- `Provider` 选择服务商，例如 `openai`、`claude`、`deepseek` 或 `relay`
- 填写对应的 `...Key` 和 `...Model`
- `EnableChat` 保持 `1`
- `Timeout` 默认 60 秒，可按服务商响应速度调整
- `Policy` 留空时按 Loon 规则选择策略，也可以填写要使用的策略组名称

API Key 在对应服务商的开发者平台创建。ChatGPT、Claude 等网页订阅账号通常不能代替 API Key。中转服务选择 `relay`，并填写 `RelayURL`、`RelayKey`、`RelayModel` 和接口格式。

### 4. 试用

打开 Siri，问一个普通问题。成功后再按需启用其他功能：

- 画图需要填写 `ImageProvider`，对话模型也需要支持工具调用
- 写作工具「撰写」由 `EnableCompose` 控制
- 视觉识别由 `EnableVision` 控制，所选模型需要支持图片输入
- 视觉识别模型可在网页设置页单独选服务商和模型，密钥沿用对应服务商的 Key
- 联网搜索在网页设置页选择 Tavily 并填写 Tavily API Key，模型会按问题需要调用搜索
- 设置页账号名由 `EnableAccount` 控制

默认情况下这些功能均启用。对应插件参数设为 `0` 可以把该功能交回千问。

## 设置面板

插件启用且 MITM 工作后，在 iOS 设置 → 千问 → 反馈与申诉打开设置页。可以在网页设置页中测试连接、管理模型、自定义服务商和提示词。插件参数也可以直接配置模型。

## 常见问题

- **Siri 仍由千问回答**：检查插件是否启用、MITM 证书是否信任，以及请求主机是否走 Loon。
- **提示密钥错误或模型不存在**：检查 API Key、模型名、接口地址和 `RelayFormat`。
- **请求超时**：提高 `Timeout`，确认当前策略能连接所选服务商。
- **插件无法加载脚本**：确认仓库公开可访问，并检查插件中的脚本链接和 `integrations/siri-llm/dist/` 下五个脚本是否存在。
- **设置页打不开**：确认 `oauth2-open.qianwen.com` 已解密，并从千问设置里的反馈与申诉入口打开。

更多参数说明见[完整使用说明](integrations/siri-llm/docs/USAGE.md)，维护和构建说明见[专版 README](integrations/siri-llm/README.md)。

## 来源与许可

本项目以 baby 的 [siri-llm](https://github.com/githubdulong/Script/tree/master/BabyBackup/siri-llm) 为基础进行 Loon 专版维护，遵循 MIT License。第三方依赖许可见 [NOTICE](integrations/siri-llm/NOTICE)。
