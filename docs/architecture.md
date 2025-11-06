# 系统架构（草案）

- 目标：Web 版 AI 旅行规划师，支持语音/文字输入、个性化行程规划、费用管理与地图展示。
- 前端：Next.js（App Router），页面：主页、设置页；后续加入行程时间线与地图组件。
- 后端：Next.js API 路由，示例 `GET /api/health`；后续加入规划/费用/地图代理接口。
- 数据层：Supabase（Auth + Postgres + Storage）或 Firestore；对象存储用于音频与图片。
- 外部服务：LLM（推荐阿里云百炼）、地图（高德/百度）、ASR（讯飞/阿里云）。
- 部署：Docker；CI/CD 使用 GitHub Actions 推送镜像至阿里云镜像仓库。

## 目录结构

```
root
├─ app/                     # Next.js App Router
│  ├─ api/health/route.ts  # 健康检查 API
│  ├─ layout.tsx           # 应用布局
│  ├─ page.tsx             # 首页
│  └─ settings/page.tsx    # 设置页（本地保存密钥）
├─ docs/architecture.md    # 本文件
├─ .github/workflows/      # CI/CD 工作流
├─ .env.example            # 环境变量示例
├─ Dockerfile              # 容器化构建
├─ next.config.js          # Next.js 配置
├─ package.json            # 项目配置
├─ tsconfig.json           # TypeScript 配置
└─ README.md               # 项目说明
```

## 后续计划

- 集成语音录音组件与 ASR 代理上传接口。
- 设计 Orchestrator：LLM + 地图工具函数 + JSON Schema 校验。
- 行程数据模型与 CRUD API。
- 费用语音录入与预算对账。
- 完善 Docker 与 Actions，推送阿里云镜像仓库。