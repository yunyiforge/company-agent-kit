# GitHub Release Checklist

1. Replace repository placeholders:

```bash
rg "yunyiforge|example.com"
```

2. Validate JSON:

```bash
./scripts/validate.sh
```

3. Build and test Feishu MCP:

```bash
cd plugins/company-agent-kit-starter-pack/mcp/feishu
npm install
npm run build
npm test
```

4. Commit and push:

```bash
git init
git add .
git commit -m "feat: add company agent kit starter pack"
git branch -M main
git remote add origin git@github.com:yunyiforge/company-agent-kit.git
git push -u origin main
```

5. Install from GitHub clone:

```bash
codex plugin marketplace add https://github.com/yunyiforge/company-agent-kit.git
codex plugin install company-agent-kit-starter-pack@company-agent-kit
```
