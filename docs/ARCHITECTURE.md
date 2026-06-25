# Architecture

Company Agent Kit separates guidance from capability.

## Layers

```text
Agent host
  Codex / Claude Code / Gemini CLI
        |
Plugin marketplace
        |
company-agent-kit-starter-pack
        |
        +-- Skills
        |     Feishu workflow rules
        |     Internal database query rules
        |     Reporting workflow
        |     Safety policy
        |
        +-- MCP servers
              Feishu webhook sender
              MCP Toolbox for databases
```

## Feishu

The Feishu MCP server is intentionally narrow in this MVP. It only sends webhook messages to a configured group bot. This keeps the first integration low-risk and useful for reports, alerts, and task completion notices.

For full enterprise Feishu support, add a separate OAuth-backed MCP server for:

- docs search/read/create/update
- wiki search
- sheets read/write
- approval creation and status checks
- calendar and task operations
- event receiver integration

Incoming Feishu events should be handled by an HTTP event receiver, not by the stdio MCP server. The receiver can enqueue work for an agent runtime.

## Databases

The database layer uses MCP Toolbox for Databases. The template includes local PostgreSQL, MySQL, and ClickHouse sources plus safe read-only example tools.

For production use:

- prefer named business tools over arbitrary SQL
- set read-only users
- enforce timeouts and row limits
- audit every tool call
- gate DDL/DML behind human approval

