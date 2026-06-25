---
name: agent-operation-safety
description: Use for enterprise agent safety decisions, especially when tools can access Feishu, PostgreSQL, MySQL, ClickHouse, shell commands, credentials, production resources, or actions with side effects.
---

# Agent Operation Safety

Apply this skill before using internal MCP tools with side effects or sensitive data.

## Default Policy

- Read-only first.
- Least privilege credentials.
- No secrets in prompts, files, logs, or Feishu messages.
- Human confirmation before side effects.
- Audit every tool call in production deployments.

## Confirmation Required

Ask for explicit confirmation before:

- `@all` or broad Feishu messages
- DDL or DML
- deleting, updating, or creating remote resources
- exporting records outside the local workspace
- querying or sharing raw PII
- changing IAM, database roles, network allowlists, or secrets

## Safe Output Rules

- Redact tokens, passwords, webhook URLs, private keys, phone numbers, emails, and IDs unless the user explicitly needs exact values and has authority.
- Prefer counts, aggregates, hashes, or sampled masked rows.
- For incident reports, provide evidence without dumping sensitive payloads.

## If Unsure

Pause and ask one concrete question about scope or approval. Do not guess around production access.

