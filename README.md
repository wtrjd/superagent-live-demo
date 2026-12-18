# SuperAgent Live Demo

真实 GitHub 演示仓库：用来展示 DeepSeek SuperAgent（`dsh-superagent`）作为团队“数字同事”的异步接单、权限门禁、隔离执行与 PR 交付。

- `index.html`：团队主页（藏着错别字和待加功能，适合作为显式需求演示）
- `src/calc.js`：小工具模块（藏着 `normalize(-0)` 的边界 bug，适合作为主动规则演示）
- `test/calc.test.js`：Node 单元测试
- `.github/workflows/ci.yml`：推 PR 时自动跑测试
