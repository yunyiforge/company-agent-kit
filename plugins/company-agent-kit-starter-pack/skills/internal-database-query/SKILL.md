---
name: internal-database-query
description: Use for internal PostgreSQL, MySQL, or ClickHouse database exploration and analysis through MCP Toolbox, including schema discovery, read-only SQL, safe query design, result summarization, and preparing database-backed reports.
---

# Internal Database Query

Use read-only database tools by default. Treat every database as production unless the user explicitly says it is local disposable data.

## Query Workflow

1. Identify database engine: PostgreSQL, MySQL, or ClickHouse.
2. Discover schema first with available list/schema tools.
3. Write a bounded query:
   - include a time window when data is event/log/metric-like
   - include `LIMIT` for exploratory queries
   - aggregate before returning large row sets
   - select only required columns
4. Prefer named MCP Toolbox tools over arbitrary SQL.
5. Summarize results with source, filters, and caveats.

## Safety Rules

- Do not run DDL or DML unless the user explicitly requests it and confirms the exact statement.
- Do not query sensitive tables broadly. Ask for scope when table names imply users, employees, payments, contracts, credentials, or audit logs.
- Do not export raw PII to Feishu. Aggregate or redact first.
- Use database-specific syntax:
  - PostgreSQL: `ILIKE`, `date_trunc`, `$1` style parameters in tools.
  - MySQL: `DATE_FORMAT`, backticks only when needed.
  - ClickHouse: prefer `toStartOfMinute`, `countIf`, `sumIf`, `uniqExact`; use `%i` for minutes in `formatDateTime`.

## Result Format

For analytical answers, include:

- query purpose
- database/source
- time window
- key numbers
- anomalies or caveats
- next SQL if deeper investigation is needed

