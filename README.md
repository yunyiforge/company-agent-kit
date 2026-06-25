# Company Agent Kit

[中文说明](README.zh-CN.md)

Company Agent Kit is a starter repository for publishing internal agent capabilities as installable plugins and MCP servers.

It is an independent implementation inspired by the public [Google Cloud Data Agent Kit](https://github.com/GoogleCloudPlatform/data-agent-kit) repository shape:

- a root plugin marketplace
- a starter-pack plugin
- skills that teach the agent internal operating rules
- MCP servers for real integrations
- safe database templates for PostgreSQL, MySQL, and ClickHouse

No Google Cloud Data Agent Kit source code is copied into this repository.

The repository is safe to publish to GitHub because it contains no credentials or live connection strings. Runtime secrets are supplied through environment variables or your enterprise secret manager.

## What Is Included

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
│   │   ├── feishu/                  # Feishu/Lark webhook MCP server
│   │   └── templates/tools.yaml      # PostgreSQL/MySQL/ClickHouse Toolbox template
│   └── skills/
│       ├── feishu-workflow/
│       ├── internal-database-query/
│       ├── agent-operation-safety/
│       └── company-reporting/
└── docs/
```

## Quick Start

Build the Feishu MCP server:

```bash
cd plugins/company-agent-kit-starter-pack/mcp/feishu
npm install
npm run build
npm test
```

Configure runtime environment:

```bash
cp plugins/company-agent-kit-starter-pack/.env.example \
  plugins/company-agent-kit-starter-pack/.env
```

Edit `.env` locally. Do not commit it.

Required for Feishu webhook sending:

```bash
FEISHU_WEBHOOK_URL=https://open.feishu.cn/open-apis/bot/v2/hook/...
FEISHU_WEBHOOK_SECRET=
```

Required for local databases, depending on what you enable:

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

## Install In Codex From A Local Clone

From this repository root:

```bash
codex plugin marketplace add "$(pwd)"
codex plugin install company-agent-kit-starter-pack@company-agent-kit
```

Restart Codex after installing or changing MCP configuration.

## Publish To GitHub

```bash
git init
git add .
git commit -m "feat: add company agent kit starter pack"
git branch -M main
git remote add origin git@github.com:yunyiforge/company-agent-kit.git
git push -u origin main
```

After publishing, update `repository` and `homepage` fields in plugin manifests if your organization uses a different repository URL.

## Security Model

Default stance:

- read-only database users
- no production credentials in Git
- DDL/DML requires explicit human confirmation
- Feishu group messages require confirmation unless they are test or dry-run messages
- every enterprise deployment should add audit logging around MCP server execution

See [SECURITY.md](SECURITY.md) and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Attribution

Company Agent Kit is independently implemented. Its repository and plugin layout are inspired by [GoogleCloudPlatform/data-agent-kit](https://github.com/GoogleCloudPlatform/data-agent-kit), and its database template is designed to work with [MCP Toolbox for Databases](https://github.com/googleapis/mcp-toolbox).

This project is not affiliated with or endorsed by Google, Google Cloud, Feishu, Lark, Anthropic, OpenAI, or the MCP Toolbox maintainers. See [NOTICE](NOTICE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## License

Apache License 2.0. See [LICENSE](LICENSE).
