#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

jq . "$ROOT/.agents/plugins/marketplace.json" >/dev/null
jq . "$ROOT/.claude-plugin/marketplace.json" >/dev/null
jq . "$ROOT/plugins/company-agent-kit-starter-pack/.codex-plugin/plugin.json" >/dev/null
jq . "$ROOT/plugins/company-agent-kit-starter-pack/.claude-plugin/plugin.json" >/dev/null
jq . "$ROOT/plugins/company-agent-kit-starter-pack/.mcp.json" >/dev/null
jq . "$ROOT/plugins/company-agent-kit-starter-pack/.claude-mcp.json" >/dev/null
jq . "$ROOT/plugins/company-agent-kit-starter-pack/gemini-extension.json" >/dev/null

python3 - "$ROOT/plugins/company-agent-kit-starter-pack/skills" <<'PY'
import pathlib
import re
import sys

skills_dir = pathlib.Path(sys.argv[1])
failed = False
for skill in sorted(skills_dir.iterdir()):
    if not skill.is_dir():
        continue
    path = skill / "SKILL.md"
    if not path.exists():
        print(f"missing SKILL.md: {skill}", file=sys.stderr)
        failed = True
        continue
    text = path.read_text(encoding="utf-8")
    match = re.match(r"^---\n(?P<frontmatter>.*?)\n---\n", text, re.S)
    if not match:
        print(f"missing YAML frontmatter: {path}", file=sys.stderr)
        failed = True
        continue
    frontmatter = match.group("frontmatter")
    if "name:" not in frontmatter or "description:" not in frontmatter:
        print(f"frontmatter needs name and description: {path}", file=sys.stderr)
        failed = True
    if "TODO" in text or "[TODO" in text:
        print(f"TODO placeholder remains: {path}", file=sys.stderr)
        failed = True
if failed:
    raise SystemExit(1)
PY

if rg -n "/Users/wyc|FEISHU_WEBHOOK_URL=https://open\.feishu\.cn/open-apis/bot/v2/hook/[A-Za-z0-9_-]+|PG_PASSWORD=.+" "$ROOT" \
  --glob '!scripts/validate.sh' \
  --glob '!plugins/company-agent-kit-starter-pack/mcp/feishu/package-lock.json' \
  --glob '!plugins/company-agent-kit-starter-pack/mcp/feishu/node_modules/**'; then
  echo "sensitive or machine-local content found" >&2
  exit 1
fi

echo "ok"
