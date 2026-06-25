# Security Policy

This repository is designed to be public-safe. It must not contain:

- Feishu webhook URLs
- Feishu app secrets
- database passwords
- SSH private keys
- VPN credentials
- production hostnames that are not intended to be public

## Runtime Secrets

Use environment variables, local `.env` files, or an enterprise secret manager. The included `.env.example` is the only environment file that should be committed.

## Database Access

Create dedicated agent users. Start with read-only permissions.

PostgreSQL:

```sql
CREATE ROLE agent_ro LOGIN PASSWORD 'replace-at-runtime';
GRANT CONNECT ON DATABASE app TO agent_ro;
GRANT USAGE ON SCHEMA public TO agent_ro;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO agent_ro;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO agent_ro;
```

MySQL:

```sql
CREATE USER 'agent_ro'@'%' IDENTIFIED BY 'replace-at-runtime';
GRANT SELECT, SHOW VIEW ON app.* TO 'agent_ro'@'%';
```

ClickHouse:

Create a dedicated user with `readonly = 1`, query timeout, and result row limits in your ClickHouse user profile.

## Human Approval

Require explicit user confirmation before:

- sending Feishu messages to broad groups
- creating or updating Feishu docs/sheets/tasks
- running DDL or DML
- exporting rows containing personal, customer, financial, or operationally sensitive data
- changing database permissions

