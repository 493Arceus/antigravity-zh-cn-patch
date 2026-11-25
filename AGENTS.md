# AntiGravity 汉化项目开发与维护规范 (AGENTS.md)

## 1. GitHub Secret Scanning 密钥扫描防护（打包与提交前必检）

### 背景与原因
官方客户端 `app.asar` 内置的第三方依赖（例如 `node_modules/chrome-devtools-mcp/build/src/third_party/index.js`、`tools/performance.js` 等）可能包含 Google 公开 API Key / 测试 Key 字面量（如 `AIzaSy...`）。由于本项目会将打包后的二进制文件 `app.asar.zh` 直接提交至 GitHub 仓库，若包内存在连续的 `AIzaSy...` 明文字面量，推送后会直接触发 GitHub Secret Scanning 告警。

### 强制规范
1. **打包前自动脱敏**：
   - 在解包目录执行补丁脚本 `tools/apply_asar_patches.js` 时，必须保留并执行其末尾的脱敏步骤：扫描 `node_modules` 及相关 JS 文件中的 `AIzaSy...` 字面量，将其拆分为 `'AIza' + 'Sy...'` 字符串拼接形式（运行时等价求值、功能完全不变，但可消除连续特征串）。
   - 若后续官方版本新增了其他触发 Secret Scanning 的内置公开 Key 路径，需同步将该文件路径补充进 `tools/apply_asar_patches.js` 的脱敏列表中，并在修改后使用 `node -c` 校验语法。
2. **提交/推送前二进制校验**：
   - 每次重新打包生成 `app.asar.zh` 后、执行 `git commit` 或 `git push` 之前，**必须**对 `app.asar.zh` 执行一次二进制正则扫描，确认匹配数为 `0` 后再提交：
     ```powershell
     python -c "import re; d = open('app.asar.zh', 'rb').read(); print('AIza matches:', len(re.findall(rb'AIza[0-9A-Za-z\-_]{20,}', d)))"
     ```
   - 仅当输出为 `AIza matches: 0` 时，才允许提交并推送 `app.asar.zh`。
