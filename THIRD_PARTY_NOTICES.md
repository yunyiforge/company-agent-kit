# Third Party Notices

This repository contains an independently implemented Feishu/Lark webhook MCP server and configuration templates for MCP Toolbox for Databases.

## Runtime Dependencies

The Feishu MCP server is implemented with these direct runtime dependencies:

| Package | License | Link |
|---|---|---|
| `@modelcontextprotocol/sdk` | MIT | https://github.com/modelcontextprotocol/typescript-sdk |
| `zod` | MIT | https://github.com/colinhacks/zod |

## Development Dependencies

| Package | License | Link |
|---|---|---|
| `@types/node` | MIT | https://github.com/DefinitelyTyped/DefinitelyTyped |
| `esbuild` | MIT | https://github.com/evanw/esbuild |
| `tsx` | MIT | https://github.com/privatenumber/tsx |
| `typescript` | Apache-2.0 | https://github.com/microsoft/TypeScript |

## Referenced But Not Vendored

| Project | Role | Link |
|---|---|---|
| Google Cloud Data Agent Kit | Repository-shape inspiration for marketplace, plugins, skills, and MCP integrations. | https://github.com/GoogleCloudPlatform/data-agent-kit |
| MCP Toolbox for Databases | Database MCP runtime expected by the provided PostgreSQL/MySQL/ClickHouse template. | https://github.com/googleapis/mcp-toolbox |
| Feishu/Lark Open Platform | Webhook and enterprise collaboration API surface used by deployments. | https://open.feishu.cn/ |

Dependency versions are locked in `plugins/company-agent-kit-starter-pack/mcp/feishu/package-lock.json`.
