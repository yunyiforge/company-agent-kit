import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buildPostPayload, buildTextPayload, createFeishuSignature } from "../src/feishu.ts";

describe("Feishu payload helpers", () => {
  it("creates stable signed payloads", () => {
    const payload = buildTextPayload("hello", {
      secret: "secret",
      now: new Date(1_700_000_000_000),
    });

    assert.equal(payload.msg_type, "text");
    assert.equal(payload.timestamp, "1700000000");
    assert.equal(
      payload.sign,
      createFeishuSignature("1700000000", "secret"),
    );
  });

  it("builds at-all text explicitly", () => {
    const payload = buildTextPayload("deploy complete", { atAll: true });
    assert.deepEqual(payload.content, {
      text: "deploy complete\n<at user_id=\"all\">all</at>",
    });
  });

  it("builds post lines as Feishu post content", () => {
    const payload = buildPostPayload("Daily Report", ["ok", "done"]);
    assert.deepEqual(payload.content, {
      post: {
        zh_cn: {
          title: "Daily Report",
          content: [
            [{ tag: "text", text: "ok" }],
            [{ tag: "text", text: "done" }],
          ],
        },
      },
    });
  });
});

