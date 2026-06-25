---
name: company-reporting
description: Use for creating internal operational reports from PostgreSQL, MySQL, ClickHouse, or other company data sources, and for preparing concise Feishu-ready summaries with metrics, source attribution, caveats, and follow-up actions.
---

# Company Reporting

Create reports that are useful in chat: compact, sourced, and action-oriented.

## Workflow

1. Confirm report scope:
   - metric
   - time window
   - database/source
   - intended audience
2. Query data through read-only database tools.
3. Validate numbers with one cross-check when practical.
4. Draft a report:
   - title
   - time window
   - key metrics
   - notable changes
   - risk/caveat
   - next action
5. If sending to Feishu, use dry-run first unless the user already approved the target group and final text.

## Feishu Report Template

```text
[标题] YYYY-MM-DD HH:mm-HH:mm

核心结论：
- ...

关键数据：
- 指标 A：...
- 指标 B：...

异常/风险：
- ...

数据来源：数据库/表/过滤条件
下一步：...
```

## Quality Bar

- Do not send unsupported claims.
- Mention missing or partial data.
- Keep the message short enough for a group chat.
- Attach SQL or detailed evidence locally when the user asks for proof.

