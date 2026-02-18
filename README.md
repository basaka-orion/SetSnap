# 🎬 SetSnap — 电影片场合照生成器

> 走进电影，与主角合影。AI 生成你和电影主角的片场探班合照。

![SetSnap](https://img.shields.io/badge/Powered%20by-Nano%20Banana%20AI-gold) ![License](https://img.shields.io/badge/License-MIT-blue) ![Deploy](https://img.shields.io/badge/Deploy-GitHub%20Pages-green)

## ✨ 功能

- 📸 **上传你的照片** — 支持 JPG / PNG / WebP，最大 10MB
- 🎥 **搜索任意电影** — 通过 TMDB API 搜索电影并获取主角信息
- 🤖 **AI 生成合照** — 使用 Google Gemini (Nano Banana) 生成真实感片场合照
- 💾 **一键下载** — 直接保存生成的合照
- 🎭 **Demo 模式** — 无需 TMDB Key 也可以使用预设电影体验

## 🛠 技术栈

| 技术 | 用途 |
|------|------|
| [Vite](https://vitejs.dev/) | 构建工具 |
| [React 19](https://react.dev/) | UI 框架 |
| [Google GenAI SDK](https://ai.google.dev/) | Gemini 图像生成 |
| [TMDB API](https://www.themoviedb.org/documentation/api) | 电影信息搜索 |
| [GitHub Pages](https://pages.github.com/) | 静态站点托管 |
| [GitHub Actions](https://github.com/features/actions) | CI/CD 自动部署 |

## 🚀 本地开发

### 1. 克隆项目

```bash
git clone https://github.com/basaka-orion/SetSnap.git
cd SetSnap
```

### 2. 配置环境变量

```bash
cp .env.example .env
```

编辑 `.env` 文件，填入你的 API Key：

```env
# 必填 - Google AI (Gemini) API Key
# 获取地址: https://aistudio.google.com/apikey
VITE_GEMINI_API_KEY=你的_Gemini_API_Key

# 可选 - TMDB API Key（不填则使用 Demo 模式）
# 获取地址: https://www.themoviedb.org/settings/api
VITE_TMDB_API_KEY=你的_TMDB_API_Key
```

### 3. 安装依赖并启动

```bash
npm install
npm run dev
```

访问 `http://localhost:5173` 即可使用。

## 📦 部署指南 (GitHub Pages)

本项目已配置 GitHub Actions 自动部署。每次 push 到 `main` 分支时，会自动构建并部署到 GitHub Pages。

### 完整步骤

#### Step 1: Fork 或 Clone 仓库

确保代码已推送到你的 GitHub 仓库。

#### Step 2: 配置 Secrets

进入仓库 **Settings → Secrets and variables → Actions → New repository secret**，添加：

| Secret Name | 说明 | 必填 |
|---|---|---|
| `VITE_GEMINI_API_KEY` | Google AI (Gemini) API Key | ✅ 是 |
| `VITE_TMDB_API_KEY` | TMDB API Key | ❌ 否（不填则 Demo 模式） |

#### Step 3: 启用 GitHub Pages

进入仓库 **Settings → Pages**：

- **Source** 选择 `GitHub Actions`

#### Step 4: 触发部署

Push 任意 commit 到 `main` 分支即可触发自动部署，或在 **Actions** 页面手动触发 `workflow_dispatch`。

#### Step 5: 访问站点

部署成功后，访问：

```
https://<你的用户名>.github.io/SetSnap/
```

## 📁 项目结构

```
SetSnap/
├── .github/workflows/
│   └── deploy.yml          # GitHub Actions 部署工作流
├── src/
│   ├── api/
│   │   ├── nanoBanana.js   # Gemini AI 图像生成 API
│   │   └── tmdb.js         # TMDB 电影搜索 API
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── GenerateSection.jsx
│   │   ├── Hero.jsx
│   │   ├── LoadingOverlay.jsx
│   │   ├── MovieSearch.jsx
│   │   ├── Navbar.jsx
│   │   ├── PhotoUpload.jsx
│   │   └── ResultDisplay.jsx
│   ├── App.jsx             # 主应用组件
│   ├── index.css           # 全局样式 (OLED Dark + Cinema Gold)
│   └── main.jsx            # 入口文件
├── .env.example            # 环境变量模板
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## 🔐 环境变量说明

| 变量名 | 说明 | 必须 |
|--------|------|------|
| `VITE_GEMINI_API_KEY` | Google AI (Gemini) API Key，用于 AI 图像生成 | ✅ |
| `VITE_TMDB_API_KEY` | TMDB API Key，用于电影搜索。不配置则使用内置 Demo 数据 | ❌ |

> ⚠️ **安全提示**：API Key 仅通过环境变量 (`.env`) 或 GitHub Secrets 注入，**绝不**将真实 Key 写入源代码。`.env` 文件已被 `.gitignore` 排除。

## 📄 License

MIT
