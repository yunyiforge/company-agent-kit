# Company Agent Kit Starter Pack

This plugin provides:

- Feishu/Lark webhook MCP tools for group notifications
- MCP Toolbox configuration templates for PostgreSQL, MySQL, and ClickHouse
- Skills for safe internal database work, reporting, and Feishu workflows

## Build Feishu MCP

```bash
cd mcp/feishu
npm install
npm run build
npm test
```

The plugin MCP config expects `mcp/feishu/dist/server.js` to exist.

## Configure

Copy `.env.example` to `.env` and fill local values. Do not commit `.env`.

For Codex, install the root marketplace from the repository root:

```bash
codex plugin marketplace add "$(git rev-parse --show-toplevel)"
codex plugin install company-agent-kit-starter-pack@company-agent-kit
```

Restart the agent after changing MCP settings.

