# Siri 大模型 · Loon 专版

此目录是独立维护的 Loon 插件，基于 [githubdulong/Script 的 BabyBackup/siri-llm](https://github.com/githubdulong/Script/tree/master/BabyBackup/siri-llm) 1.6.0。保留原作者 baby 的版权和 [MIT License](LICENSE)。

功能包括 Siri 对话、画图、写作工具、视觉识别、设置页账号名和网页设置页。支持 Grok、Claude、GPT、Gemini、DeepSeek、OpenAI 兼容中转及自定义服务商。从 iOS 设置 → 千问 → 反馈与申诉进入网页配置模型和密钥。详情见 [Loon 使用说明](docs/LOON.md)。

## 安装前提

- Loon 3.5.1 或更新版本
- 为千问相关域名开启 MITM 并信任证书
- 将插件及其 `dist/` 脚本托管在自己的 GitHub 仓库或静态文件服务

## 本地构建

需要 Node.js 20.3 或更新版本。

```sh
cd integrations/siri-llm
npm ci
npm test
SCRIPT_BASE=https://raw.githubusercontent.com/账号/仓库/分支/integrations/siri-llm/dist npm run build
```

`SCRIPT_BASE` 必须指向你托管的 `dist/` 目录。构建会生成五个 Loon 可加载脚本和 `Siri.LLM.lpx`。将整个 `dist/` 目录与插件文件一并提交，然后在 Loon 中通过 `Siri.LLM.lpx` 的 raw 链接安装。每次更新脚本后重新构建并更新仓库文件。

构建不传 `SCRIPT_BASE` 时只生成用于本地检查的相对脚本路径，日志会提示该文件不能直接作为远程订阅安装。

## 目录维护

- `src/` 是运行逻辑和 Loon 配置生成器
- `test/` 覆盖协议处理、Loon 运行环境模拟和打包产物
- `dist/` 是构建生成的五个独立脚本
- `Siri.LLM.lpx` 是 Loon 插件配置
- `UPSTREAM.md` 记录上游基线和同步约定

上游同步时保留 Loon 专版的构建脚本、说明和元数据改动，并检查上游依赖、许可与 Loon 兼容性。不要将真实 API 密钥提交到仓库。
