import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
import { buildPostPayload, buildTextPayload, sendWebhook } from "./feishu.js";

const TextInputSchema = z.object({
  text: z.string().min(1),
  webhookUrl: z.string().url().optional(),
  webhookSecret: z.string().optional(),
  atAll: z.boolean().optional(),
  dryRun: z.boolean().optional(),
});

const PostInputSchema = z.object({
  title: z.string().min(1),
  lines: z.array(z.string()).min(1),
  webhookUrl: z.string().url().optional(),
  webhookSecret: z.string().optional(),
  dryRun: z.boolean().optional(),
});

const server = new Server(
  {
    name: "company-feishu",
    version: "0.1.0",
  },
  {
    capabilities: {
      tools: {},
    },
  },
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "feishu_send_text",
      description: "Send a text message to a Feishu/Lark custom bot webhook.",
      inputSchema: {
        type: "object",
        properties: {
          text: { type: "string", description: "Message text." },
          webhookUrl: {
            type: "string",
            description: "Optional webhook URL. Defaults to FEISHU_WEBHOOK_URL.",
          },
          webhookSecret: {
            type: "string",
            description: "Optional signing secret. Defaults to FEISHU_WEBHOOK_SECRET.",
          },
          atAll: {
            type: "boolean",
            description: "Mention all group members. Use only after explicit user confirmation.",
          },
          dryRun: {
            type: "boolean",
            description: "Build and return the payload without sending it.",
          },
        },
        required: ["text"],
      },
    },
    {
      name: "feishu_send_post",
      description: "Send a simple rich post message to a Feishu/Lark custom bot webhook.",
      inputSchema: {
        type: "object",
        properties: {
          title: { type: "string", description: "Post title." },
          lines: {
            type: "array",
            items: { type: "string" },
            description: "One text line per paragraph.",
          },
          webhookUrl: {
            type: "string",
            description: "Optional webhook URL. Defaults to FEISHU_WEBHOOK_URL.",
          },
          webhookSecret: {
            type: "string",
            description: "Optional signing secret. Defaults to FEISHU_WEBHOOK_SECRET.",
          },
          dryRun: {
            type: "boolean",
            description: "Build and return the payload without sending it.",
          },
        },
        required: ["title", "lines"],
      },
    },
  ],
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: rawArgs } = request.params;

  if (name === "feishu_send_text") {
    const args = TextInputSchema.parse(rawArgs ?? {});
    const webhookUrl = resolveWebhookUrl(args.webhookUrl);
    const webhookSecret = args.webhookSecret ?? process.env.FEISHU_WEBHOOK_SECRET;
    const payload = buildTextPayload(args.text, {
      atAll: args.atAll,
      secret: webhookSecret,
    });

    if (args.dryRun) {
      return textResult({ dryRun: true, payload });
    }

    const result = await sendWebhook(webhookUrl, payload);
    return textResult(result);
  }

  if (name === "feishu_send_post") {
    const args = PostInputSchema.parse(rawArgs ?? {});
    const webhookUrl = resolveWebhookUrl(args.webhookUrl);
    const webhookSecret = args.webhookSecret ?? process.env.FEISHU_WEBHOOK_SECRET;
    const payload = buildPostPayload(args.title, args.lines, {
      secret: webhookSecret,
    });

    if (args.dryRun) {
      return textResult({ dryRun: true, payload });
    }

    const result = await sendWebhook(webhookUrl, payload);
    return textResult(result);
  }

  throw new Error(`Unknown tool: ${name}`);
});

function resolveWebhookUrl(override?: string): string {
  const webhookUrl = override ?? process.env.FEISHU_WEBHOOK_URL;
  if (!webhookUrl) {
    throw new Error("Missing Feishu webhook URL. Set FEISHU_WEBHOOK_URL or pass webhookUrl.");
  }
  return webhookUrl;
}

function textResult(value: unknown) {
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(value, null, 2),
      },
    ],
  };
}

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error("Fatal error in company-feishu MCP server:", error);
  process.exit(1);
});

