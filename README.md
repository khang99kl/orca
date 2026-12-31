<p align="center">
  <a href="https://khang99kl.github.io/orca/"><img src="docs/assets/banner.svg" alt="orca" width="100%"></a>
</p>

<p align="center"><a href="https://khang99kl.github.io/orca/"><b>⬆ 使用文档 · Docs</b></a></p>

<div align="center">

# orca · 用你自己的订阅跑一队 Agent

**Run a fleet of bots with your own subscription** — 把 Claude Code / Codex / Grok 等 agent 变成一支「bot 舰队」：多机、多工作区、多任务并行，桌面端 + 终端。

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![keyword](https://img.shields.io/badge/keyword-orca-7c3aed?style=flat-square)](https://github.com/khang99kl/orca)

</div>

---

## 它是什么

Orca 是**Agent 编排工作台**：用你自己的订阅（Claude Code / Codex / Grok / …）跑一队 bot，
每个 bot 一个工作区 / worktree，并行跑任务、统一看状态。

- **Bot 舰队**：多个 agent 并行，各有 worktree
- **多 Agent**：Claude Code / Codex / Grok / OpenCode / Pi 等
- **桌面 + 终端**：Electron 应用 + CLI
- **工作区 / worktree 管理**
- **MCP / 插件**：`.mcp.json`、`skills/`

## 快速开始

```bash
git clone https://github.com/khang99kl/orca
cd orca

pnpm install
pnpm dev          # 或 pnpm build
```

## 目录

| 路径 | 作用 |
|---|---|
| `src/main` · `src/renderer` · `src/shared` | Electron 主进程 / 渲染层 / 共享 |
| `src/cli` · `src/packages` | CLI 与内部包 |
| `cloud/` | 云端服务 |
| `docs/` · `skills/` · `config/` | 文档 / 技能 / 配置 |

## 常见问题

**orca 是什么？** — 用自己订阅跑一队 coding agent 的编排工作台。

**需要什么？** — Node + pnpm；以及你自己的 agent 订阅。

## 许可

MIT，见 [LICENSE](LICENSE) 与 [NOTICE](NOTICE)。
