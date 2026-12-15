# Loon 使用说明

## 安装

1. 在 Loon 中安装 HTTPS 解密证书并在 iOS 系统中信任。
2. 启用 `prod-yabuli.qianwen.com`、`oauth2-open.qianwen.com` 和 `yabuli-sh-prod.oss-cn-shanghai.aliyuncs.com` 的 MITM。
3. 按仓库首页的安装说明，通过远程链接添加 `Siri.LLM.lpx`，启用插件并填写插件参数。
4. 在 iOS 设置 → 千问 → 反馈与申诉可打开网页设置页。该入口由插件拦截并跳转至本地设置页面。

## 快速配置

在插件参数中设置 `Provider`，再填写该服务商对应的 API 密钥。首次建议只开启 Siri 对话，确认文字问答可用后再启用其他功能。

| 参数 | 说明 |
| --- | --- |
| `Provider` | `grok`、`claude`、`openai`、`gemini`、`deepseek` 或 `relay` |
| 服务商 `Key` 与 `Model` | 填写开发者平台签发的 API 密钥及账号可用的模型名 |
| `RelayURL`、`RelayKey`、`RelayModel` | OpenAI 或 Claude 格式中转的地址、密钥和模型 |
| `EnableChat` | 接管 Siri 对话，`1` 开启，`0` 交回千问 |
| `EnableCompose` | 接管写作工具里的「撰写」 |
| `EnableVision` | 接管视觉识别，所选模型必须支持图片输入 |
| `VisionProvider`、`VisionModel` | 视觉识别可选独立服务商和模型；`same` 跟随对话模型，密钥使用对应服务商的 Key |
| `SearchProvider`、`SearchKey` | 选择 `tavily` 并填入 Tavily API Key 后，模型可按需联网搜索 |
| `ImageProvider` | 画图服务商，留空时关闭画图 |
| `Timeout` | 请求等待时间，范围 10 到 110 秒 |
| `Policy` | 请求模型时使用的 Loon 策略组名称，留空则由规则选择 |
| `LogLevel` | 日志等级，默认 `WARN` |

密钥需使用 API 开发者密钥，网页产品订阅登录通常不能代替 API 密钥。设置页「模型」标签中也可以分别配置视觉识别模型和联网搜索。更多模型、自定义服务商、提示词和功能开关见[完整使用说明](USAGE.md)。

## 常见问题

- 请求超时：提高 `Timeout`，检查策略组能否连接服务商。
- 模型未响应或认证失败：核对服务商、API 密钥、模型名和中转接口格式。
- 插件找不到脚本：确认 `SCRIPT_BASE` 指向可公开读取的 raw `dist/` 地址，五个脚本都已上传。
- 设置页打不开：确认 `oauth2-open.qianwen.com` 已纳入 MITM，并从千问设置里的反馈与申诉入口打开。
