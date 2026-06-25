import crypto from "node:crypto";

export type FeishuWebhookResult = {
  ok: boolean;
  httpStatus: number;
  bodyText: string;
  bodyJson?: unknown;
};

export function createFeishuSignature(timestamp: string, secret: string): string {
  const stringToSign = `${timestamp}\n${secret}`;
  return crypto.createHmac("sha256", stringToSign).update("").digest("base64");
}

export function buildTextPayload(
  text: string,
  options: { atAll?: boolean; secret?: string; now?: Date } = {},
): Record<string, unknown> {
  const contentText = options.atAll ? `${text}\n<at user_id=\"all\">all</at>` : text;
  const payload: Record<string, unknown> = {
    msg_type: "text",
    content: {
      text: contentText,
    },
  };

  if (options.secret) {
    const timestamp = Math.floor((options.now ?? new Date()).getTime() / 1000).toString();
    payload.timestamp = timestamp;
    payload.sign = createFeishuSignature(timestamp, options.secret);
  }

  return payload;
}

export function buildPostPayload(
  title: string,
  lines: string[],
  options: { secret?: string; now?: Date } = {},
): Record<string, unknown> {
  const payload: Record<string, unknown> = {
    msg_type: "post",
    content: {
      post: {
        zh_cn: {
          title,
          content: lines.map((line) => [{ tag: "text", text: line }]),
        },
      },
    },
  };

  if (options.secret) {
    const timestamp = Math.floor((options.now ?? new Date()).getTime() / 1000).toString();
    payload.timestamp = timestamp;
    payload.sign = createFeishuSignature(timestamp, options.secret);
  }

  return payload;
}

export async function sendWebhook(
  webhookUrl: string,
  payload: Record<string, unknown>,
  timeoutMs = 10_000,
): Promise<FeishuWebhookResult> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "content-type": "application/json; charset=utf-8",
        "user-agent": "company-agent-kit-feishu-mcp/0.1.0",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const bodyText = await response.text();
    let bodyJson: unknown;
    try {
      bodyJson = JSON.parse(bodyText);
    } catch {
      bodyJson = undefined;
    }

    const apiOk = isFeishuOk(bodyJson);
    return {
      ok: response.ok && apiOk,
      httpStatus: response.status,
      bodyText,
      bodyJson,
    };
  } finally {
    clearTimeout(timeout);
  }
}

function isFeishuOk(bodyJson: unknown): boolean {
  if (!bodyJson || typeof bodyJson !== "object") {
    return true;
  }

  const record = bodyJson as Record<string, unknown>;
  const code = record.code ?? record.Code ?? record.StatusCode;
  if (typeof code === "number") {
    return code === 0;
  }
  if (typeof code === "string" && code.length > 0) {
    return code === "0";
  }
  return true;
}

