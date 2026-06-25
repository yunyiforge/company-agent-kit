# Company Agent Kit

[English README](README.md)

Company Agent Kit 是一个面向企业内部的 Agent 能力仓库模板，用来把公司里的飞书流程、本地数据库查询、报告生成、安全规则发布成可安装的插件、Skills 和 MCP Server。

这个仓库适合公开发布到 GitHub：仓库里只放模板、代码和说明，不放飞书 webhook、数据库密码、生产主机名、VPN 信息或其他密钥。真实运行时通过环境变量、本地 `.env` 或企业密钥管理系统注入。

## 项目定位

它不是一个完整 Agent 平台，而是一个“企业内部 Agent 能力包”的起点：

- 用 marketplace 暴露可安装插件
- 用 Skills 固化内部操作规范
- 用 MCP Server 对接真实系统
- 用 MCP Toolbox 模板接入 PostgreSQL、MySQL、ClickHouse
- 用 Feishu/Lark webhook MCP 工具发送群通知
- 用安全文档和默认规则约束数据库、消息发送、导出等高风险操作

## 和 Data Agent Kit 的关系

本项目是独立实现，仓库形态参考了 [GoogleCloudPlatform/data-agent-kit](https://github.com/GoogleCloudPlatform/data-agent-kit) 的公开思路：通过 marketplace、plugin、skills、MCP 的组合来分发 Agent 能力。

需要注意：

- 这不是 `GoogleCloudPlatform/data-agent-kit` 的 fork。
- 仓库代码没有复制 Google Cloud Data Agent Kit 的源码。
- 这里的实现面向企业内部系统，重点是飞书、本地数据库、安全审批和可审计操作。
- 本项目没有得到 Google、Google Cloud、飞书、Lark 或 MCP Toolbox 维护者的官方背书。

更正式的归属说明见 [NOTICE](NOTICE)。

## 目录结构

```text
company-agent-kit/
├── .agents/plugins/marketplace.json
├── .claude-plugin/marketplace.json
├── plugins/company-agent-kit-starter-pack/
│   ├── .codex-plugin/plugin.json
│   ├── .claude-plugin/plugin.json
│   ├── .mcp.json
│   ├── .claude-mcp.json
│   ├── gemini-extension.json
│   ├── mcp/
│   │   ├── feishu/                  # 飞书/Lark webhook MCP Server
│   │   └── templates/tools.yaml      # PostgreSQL/MySQL/ClickHouse Toolbox 模板
│   └── skills/
│       ├── feishu-workflow/          # 飞书消息和协作流程规则
│       ├── internal-database-query/  # 内部数据库查询规则
│       ├── agent-operation-safety/   # 高风险操作安全规则
│       └── company-reporting/        # 报告生成规则
├── docs/
├── SECURITY.md
├── NOTICE
├── THIRD_PARTY_NOTICES.md
└── LICENSE
```

## 快速开始

构建飞书 MCP Server：

```bash
cd plugins/company-agent-kit-starter-pack/mcp/feishu
npm install
npm run build
npm test
```

复制运行时配置：

```bash
cp plugins/company-agent-kit-starter-pack/.env.example \
  plugins/company-agent-kit-starter-pack/.env
```

编辑 `.env`，不要提交这个文件。

## 对接飞书

最小可用版本使用飞书/Lark 自定义机器人 webhook。需要配置：

```bash
FEISHU_WEBHOOK_URL=https://open.feishu.cn/open-apis/bot/v2/hook/...
FEISHU_WEBHOOK_SECRET=
```

当前 MCP 工具提供：

- `feishu_send_text`：发送文本消息
- `feishu_send_post`：发送富文本 post 消息

如果企业要做完整飞书集成，建议新增一个 OAuth 版本 MCP Server，用来支持：

- 飞书文档读写
- Wiki 搜索
- 表格读写
- 审批流创建和状态查询
- 日历和任务操作
- 事件回调接收

自定义机器人适合报告通知、任务完成通知、告警消息；不适合承担完整飞书应用权限模型。

## 对接本地数据库

数据库层建议使用 [MCP Toolbox for Databases](https://github.com/googleapis/mcp-toolbox)。本仓库提供了 `plugins/company-agent-kit-starter-pack/mcp/templates/tools.yaml` 模板，覆盖：

- PostgreSQL
- MySQL
- ClickHouse

运行时按需配置：

```bash
PG_HOST=127.0.0.1
PG_PORT=5432
PG_DATABASE=app
PG_USER=agent_ro
PG_PASSWORD=

MYSQL_HOST=127.0.0.1
MYSQL_PORT=3306
MYSQL_DATABASE=app
MYSQL_USER=agent_ro
MYSQL_PASSWORD=

CLICKHOUSE_HOST=127.0.0.1
CLICKHOUSE_PORT=8123
CLICKHOUSE_DATABASE=default
CLICKHOUSE_USER=agent_ro
CLICKHOUSE_PASSWORD=
```

生产环境建议：

- 给 Agent 单独创建只读账号
- 默认只开放命名查询工具，不直接开放任意 SQL
- 设置查询超时和最大返回行数
- 所有工具调用写审计日志
- DDL、DML、权限变更、敏感数据导出必须人工确认

更多细节见 [SECURITY.md](SECURITY.md)。

## 安装到 Codex

在仓库根目录执行：

```bash
codex plugin marketplace add "$(pwd)"
codex plugin install company-agent-kit-starter-pack@company-agent-kit
```

安装或修改 MCP 配置后重启 Codex。

## 发布到 GitHub

当前仓库已经按 public repo 设计。首次发布时通常执行：

```bash
git init
git add .
git commit -m "feat: add company agent kit starter pack"
git branch -M main
git remote add origin git@github.com:OWNER/company-agent-kit.git
git push -u origin main
```

如果你的 GitHub 组织不是 `yunyiforge`，需要同步更新插件 manifest 里的 `repository` 和 `homepage` 字段。

## 开源协议和归属

本项目使用 Apache License 2.0，见 [LICENSE](LICENSE)。

归属和参考项目说明见 [NOTICE](NOTICE)。第三方依赖和工具说明见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

如果后续真的复制或改写其他开源项目的源码，需要按对方协议保留 copyright、license header、NOTICE 或其他要求。当前版本是独立实现，因此采用“inspired by / 参考”而不是“based on / 基于源码”的表述。
