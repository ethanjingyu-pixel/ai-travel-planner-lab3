# Web 版 AI 旅行规划师（AI Travel Planner）

> 草案版本（Draft）。本 README 用于指导架构、开发与提交要求的落地，随着代码实现会持续更新。

## 项目概述

- 目标：简化旅行规划流程，支持语音/文字输入，自动生成个性化行程与预算建议，并提供实时旅行辅助。
- 范畴：行程规划、费用预算与管理、地图导航展示、用户注册登录与偏好管理、云端同步。
- 非目标：不直接提供机票/酒店的交易功能，不做复杂社交系统。

## 功能亮点

- 智能行程规划：输入目的地、日期、预算、同行人数、偏好，生成包含交通、住宿、景点、餐厅的详细行程与时间表。
- 语音识别支持：语音输入必选；规划与费用录入均可通过语音完成，并显示可编辑文本。
- 费用预算与管理：AI 预算分析、语音录入费用、自动分类与预算对账、超预算预警。
- 地图导航与展示：基于国内地图服务（高德/百度）展示行程点及路线，时间线与地图联动。
- 用户管理与云端同步：注册登录、行程/偏好/费用云端同步，多设备查看与编辑。

## 架构总览

- 前端 Web：Next.js（React + TypeScript + Tailwind），提供地图主界面、行程时间线、语音录音组件、设置页（输入各类 API Key）。
- 后端 API：Node.js（Next.js API Routes 或独立服务），包含 Auth 接入、AI 编排（Orchestrator）、地图代理、ASR 代理、费用服务、数据访问层。
- 数据层：Postgres（Supabase）或 Firestore；对象存储（Supabase Storage 或阿里云 OSS）。
- 外部服务：LLM（推荐阿里云百炼）、地图（高德/百度）、ASR（科大讯飞/阿里云）。
- 部署与运维：Docker 镜像；CI/CD 使用 GitHub Actions 推送至阿里云镜像仓库；Sentry 用于错误监控（可选）。

## 技术栈（建议，可替换）

- 前端：Next.js 14+、React 18、TypeScript、Tailwind CSS。
- 地图：高德地图 Web JS API（可替换百度地图）。
- 语音识别：科大讯飞开放平台（可替换阿里云语音识别）。
- 认证与数据库：Supabase（Auth + Postgres + Storage）；可替换 Firebase Authentication + Firestore。
- 大语言模型：阿里云百炼（助教有可用 Key），或其他兼容提供商。
- 部署：Docker；CI/CD 使用 GitHub Actions。

## 快速开始（待代码实现后生效）

1. 克隆项目：
   - `git clone <GitHubRepoURL>`
   - `cd ai-travel-planner`（或课程指定目录）

2. 安装依赖：
   - `npm install`

3. 配置环境变量：在项目根目录创建 `.env`（或 `.env.local`），填入以下变量（参见“配置与密钥”）：
   - `LLM_PROVIDER=bailian`（或其他）
   - `LLM_API_KEY=...`
   - `MAP_PROVIDER=amap`
   - `MAP_API_KEY=...`
   - `ASR_PROVIDER=xunfei`
   - `ASR_API_KEY=...`
   - `SUPABASE_URL=...`
   - `SUPABASE_ANON_KEY=...`

4. 本地运行（开发）：
   - `npm run dev`
   - 打开浏览器访问 `http://localhost:3000`

5. 生产构建与启动：
   - `npm run build`
   - `npm start`

## 配置与密钥（安全要求）

- 切记不要将任何 API Key 写入代码或公开仓库。密钥仅通过环境变量或运行时设置页输入。
- 建议在“设置”页面提供 Key 输入框；后端将 Key 存储于私有配置表（加密或至少掩码），只在运行期加载使用。
- 在 GitHub Actions/部署环境中使用 Secrets 管理（例如 `LLM_API_KEY`、`MAP_API_KEY`、`ASR_API_KEY`、`SUPABASE_*`）。
- 如未使用阿里云百炼，请在 README 中提供可用 Key（保证 ≥3 个月可用）或明确获取方式，便于助教验收。

### 环境变量示例（草案）

```bash
# LLM 提供商
LLM_PROVIDER=bailian
LLM_API_KEY=REPLACE_WITH_YOUR_KEY

# 地图与语音识别
MAP_PROVIDER=amap
MAP_API_KEY=REPLACE_WITH_YOUR_KEY
ASR_PROVIDER=xunfei
ASR_API_KEY=REPLACE_WITH_YOUR_KEY

# 认证与数据库（Supabase 示例）
SUPABASE_URL=https://<your-project>.supabase.co
SUPABASE_ANON_KEY=REPLACE_WITH_YOUR_KEY

# 可选：监控
SENTRY_DSN=
```

## Docker 部署（草案）

- 拉取镜像：`docker pull <AliyunRegistry>/<Namespace>/<Image>:<Tag>`
- 运行镜像：

```bash
docker run -p 3000:3000 \
  --env-file .env \
  <AliyunRegistry>/<Namespace>/<Image>:<Tag>
```

- `.env` 文件参照上文环境变量示例；不建议将 `.env` 提交到仓库。

## CI/CD（GitHub Actions 草案）

- 触发条件：推送到 `main` 或创建 tag。
- 步骤概览：
  - Checkout → Setup Node → Install → Build → Docker build → Docker login（阿里云）→ Docker push。
- 需在仓库 Secrets 中配置：`ALIYUN_REGISTRY`、`ALIYUN_USERNAME`、`ALIYUN_PASSWORD`。
- 注：工作流具体 YAML 将在代码实现后提供。

## 数据模型（简化草案）

- `users`：`id`、`email`、`created_at`
- `profiles`：`user_id`、`display_name`、`home_city`、`preferences_json`
- `trips`：`id`、`user_id`、`title`、`destination`、`start_date`、`end_date`、`budget_total`、`currency`、`status`、`version`
- `trip_days`：`id`、`trip_id`、`date`、`notes`
- `activities`：`id`、`trip_day_id`、`type`（poi/meal/transport/stay）、`name`、`desc`、`start_time`、`end_time`、`lat`、`lng`、`cost_estimate`、`source`（ai/manual）
- `expenses`：`id`、`trip_id`、`activity_id?`、`amount`、`currency`、`category`、`method`（cash/card）、`timestamp`、`note`、`audio_url?`
- `preferences_templates`：`id`、`user_id`、`name`、`prefs_json`
- `shares`：`id`、`trip_id`、`public_slug`、`expires_at`、`permissions`
- `settings`：`user_id`、`llm_provider`、`map_provider`、`asr_provider`、`keys_masked_json`

## API 概览（草案）

- 行程规划：
  - `POST /api/itineraries/plan`：输入目的地、日期范围、预算、同行人数、偏好；返回结构化行程与地图坐标。
  - `POST /api/itineraries/replan`：带锁定项与约束，局部重算。
- 行程 CRUD：
  - `GET /api/trips`、`POST /api/trips`、`PATCH /api/trips/:id`、`DELETE /api/trips/:id`
  - `GET /api/trips/:id/full`：聚合 trip+days+activities+expenses。
- 费用管理：
  - `POST /api/expenses/voice`：上传音频，返回识别文本与抽取后的费用记录。
  - `POST /api/expenses`、`GET /api/trips/:id/expenses`
- 地图与 POI：
  - `GET /api/maps/poi`：关键字+范围→POI 列表。
  - `GET /api/maps/route`：起终点+出行方式→候选路线。
- 设置与密钥：
  - `GET/POST /api/settings`：读取与更新用户私有配置（含 provider 与 key 掩码）。

## 目录结构（规划草案）

```
root
├─ apps/web                 # Next.js 前后端合一应用
├─ packages/shared          # 共享类型与工具
├─ infra/                   # Dockerfile、compose、GitHub Actions
├─ docs/                    # 架构与 API 文档、PDF 提交
└─ README.md                # 本文件
```

> 初期也可采用单仓库单应用结构（仅 `apps/web` 与 `infra/`），根据课程进度调整。

## 开发计划（里程碑）

- M1：基础规划（文字输入）、地图展示、Auth、行程存储。
- M2：语音输入与 ASR 集成、费用语音录入与预算对账。
- M3：LLM 工具函数完善（POI/路线）、局部重规划与锁定。
- M4：CI/CD、Docker 镜像产物与阿里云推送、PDF 文档提交。
- M5：性能优化与监控、异常天气/拥堵提示、分享链接与只读视图。

## 提交与验收说明

- PDF 提交：`docs/architecture.pdf`，包含 GitHub 仓库地址与 README 摘要。
- GitHub 仓库：保留尽可能多、详细的提交记录；README 包含运行与部署说明。
- Docker 镜像：可直接下载运行，README 提供拉取与运行命令；如未使用阿里云百炼，需提供可用 Key 或获取方式。
- 安全要求：不在代码中出现任何 Key；建议设置页输入或 `.env` 注入，CI 使用 Secrets。

## 许可与致谢

- 课程作业用途，后续可选择开源许可（MIT/Apache-2.0 等）。
- 感谢高德/百度地图、科大讯飞/阿里云 ASR、阿里云百炼、Supabase 等服务提供的 API。

## 现状说明（占位）

- 当前为 README 草案，项目代码尚未初始化。
- 如需我继续：
  - 初始化 Next.js 应用骨架与基础页面（地图、时间线、设置页）。
  - 添加语音录音组件与 ASR 代理接口。
  - 草拟 GitHub Actions 与 Dockerfile。
  - 在 `docs/` 中生成系统架构 PDF（含仓库地址与运行说明）。