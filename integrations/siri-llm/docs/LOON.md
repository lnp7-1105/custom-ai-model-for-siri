# Loon 使用说明

## 安装

1. 在 Loon 中安装 HTTPS 解密证书并在 iOS 系统中信任。
2. 启用 `prod-yabuli.qianwen.com`、`oauth2-open.qianwen.com` 和 `yabuli-sh-prod.oss-cn-shanghai.aliyuncs.com` 的 MITM。
3. 按仓库首页的安装说明，通过远程链接添加 `Siri.LLM.lpx` 并启用插件。
4. 在 iOS 设置 → 千问 → 反馈与申诉可打开网页设置页。该入口由插件拦截并跳转至本地设置页面。

## 快速配置

在插件参数页设置主对话模型、生图模型和 API Key。视觉识别、写作模型及联网搜索等高级项排列在常用项之后，并以「高级设置」标识。Loon 插件参数没有可折叠分组。视觉和写作默认跟随主模型，单独选择服务商或填写模型后使用独立配置。搜索通过 Tavily 检索，结果由主模型整理。

| 参数 | 说明 |
| --- | --- |
| `Provider`、`ChatModel`、`APIKey` | 对话服务商、模型名称和 API Key；模型名留空使用默认模型 |
| `ImageProvider`、`ImageModel`、`ImageAPIKey` | 生图服务商、模型和可选独立 Key；默认关闭，选择 `same` 可跟随对话服务商 |
| `VisionProvider`、`VisionModel`、`VisionAPIKey` | 高级设置中的视觉模型配置，留空跟随主模型 |
| `ComposeProvider`、`ComposeModel`、`ComposeAPIKey` | 高级设置中的写作模型配置，留空跟随主模型 |
| `SearchProvider`、`SearchKey` | 高级设置中的 Tavily 搜索；整理结果始终使用主模型 |
| `RelayURL`、`RelayFormat` | 使用中转时填写地址和接口格式，模型名填在 `ChatModel` |
| `EnableChat`、`EnableCompose`、`EnableVision`、`EnableAccount` | 高级设置中的功能接管开关，`1` 开启，`0` 交回千问 |
| `Timeout`、`Policy`、`LogLevel` | 高级设置中的等待时间、策略组和日志等级 |

模型名是服务商 API 中的模型 ID，需要与 Key 和 API 地址匹配。生图、识图和写作可以单独填写 Key，同服务商留空则复用主 Key。`ImageProvider` 默认为 `off`，搜索默认为关闭。更多提示词与网页设置页说明见[完整使用说明](USAGE.md)。

## 常见问题

- 请求超时：提高 `Timeout`，检查策略组能否连接服务商。
- 模型未响应或认证失败：核对服务商、API 密钥、模型名和中转接口格式。
- 插件找不到脚本：确认 `SCRIPT_BASE` 指向可公开读取的 raw `dist/` 地址，五个脚本都已上传。
- 设置页打不开：确认 `oauth2-open.qianwen.com` 已纳入 MITM，并从千问设置里的反馈与申诉入口打开。
