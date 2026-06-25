---
name: feishu-workflow
description: Use for Feishu or Lark collaboration workflows, including sending group notifications, preparing report messages, deciding whether a message needs human confirmation, and routing future Feishu docs/sheets/approval/task integrations through MCP tools.
---

# Feishu Workflow

Use Feishu MCP tools for collaboration output, not for hidden reasoning or secret transport.

## Workflow

1. Identify the target action:
   - group notification
   - report summary
   - incident/update broadcast
   - future docs, sheets, approval, calendar, or task action
2. Check side effect level:
   - Low: dry-run payload, test group, direct user-approved message.
   - Medium: team group message, daily/weekly report, operational status.
   - High: broad group message, `@all`, approval creation, task assignment, document mutation.
3. Ask for explicit confirmation before medium or high side effects when the user has not already approved the target.
4. Use `company_feishu.feishu_send_text` for short messages and `company_feishu.feishu_send_post` for multi-line reports.
5. Keep messages concise and attributable. Include source tables, time window, and caveats when sending data analysis.

## Message Rules

- Never include access tokens, passwords, webhook URLs, database connection strings, or raw personal identifiers.
- Do not use `atAll` unless the user explicitly requests it.
- Prefer `dryRun: true` first for broad or sensitive messages.
- For incidents, include impact, current state, owner, and next update time.
- For reports, include metric window and data source.

## Example Prompts

- "把今天 MySQL 订单失败率摘要发到飞书群，先 dry-run。"
- "查询 ClickHouse 近 1 小时错误量，然后生成飞书汇报文案。"
- "给研发群发一条发布完成通知，不要 @all。"

