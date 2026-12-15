# Siri 大模型 · Loon 专版

把 Siri 的问答改用你自己的大模型。支持联网搜索、视觉识别、画图、写作工具「撰写」和设置页账号名。视觉和写作默认跟随主对话模型，可在高级设置中单独指定；搜索结果固定由主模型整理。支持 Grok、Claude、GPT、Gemini、DeepSeek 和 OpenAI 兼容中转。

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

打开插件参数，先选 `Provider`，填写 `APIKey`。按需填写 `ChatModel`，留空使用服务商默认模型。API Key 在对应服务商的开发者平台创建，网页订阅账号通常不能代替 API Key。选择 `relay` 时还要在高级设置填写 `RelayURL` 和接口格式，并用 `ChatModel` 填中转模型名。

### 4. 试用

打开 Siri，问一个普通问题。成功后再按需启用其他功能：

- 生图在 `ImageProvider` 中按需开启，选择 `same` 可沿用对话服务商
- 写作工具「撰写」由 `EnableCompose` 控制
- 视觉识别由 `EnableVision` 控制，所选模型需要支持图片输入
- 视觉和写作默认跟随对话模型，高级设置可单独指定
- 联网搜索在高级设置中选择 Tavily，搜索结果固定由对话模型整理
- 设置页账号名由 `EnableAccount` 控制

默认情况下这些功能均启用。对应插件参数设为 `0` 可以把该功能交回千问。

## 设置面板

插件启用且 MITM 工作后，在 iOS 设置 → 千问 → 反馈与申诉打开网页设置页，可查看状态、测试连接和管理运行记录。主模型及高级功能模型在 Loon 插件参数中配置。

## 常见问题

- **Siri 仍由千问回答**：检查插件是否启用、MITM 证书是否信任，以及请求主机是否走 Loon。
- **提示密钥错误或模型不存在**：检查 API Key、模型名、接口地址和 `RelayFormat`。
- **请求超时**：提高 `Timeout`，确认当前策略能连接所选服务商。
- **插件无法加载脚本**：确认仓库公开可访问，并检查插件中的脚本链接和 `integrations/siri-llm/dist/` 下五个脚本是否存在。
- **设置页打不开**：确认 `oauth2-open.qianwen.com` 已解密，并从千问设置里的反馈与申诉入口打开。

更多参数说明见[完整使用说明](integrations/siri-llm/docs/USAGE.md)，维护和构建说明见[专版 README](integrations/siri-llm/README.md)。

## 来源与许可

本项目以 baby 的 [siri-llm](https://github.com/githubdulong/Script/tree/master/BabyBackup/siri-llm) 为基础进行 Loon 专版维护，遵循 MIT License。第三方依赖许可见 [NOTICE](integrations/siri-llm/NOTICE)。
