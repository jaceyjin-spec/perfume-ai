# 调香小程序 (Perfume AI)

一款基于 Vue 3 和 Express 的调香小程序，用户可以通过选择不同的香料组合，生成属于自己的独特香水。

## 功能特性

- 🎨 香料选择：选择基底（后调）、体香（中调）、头香（前调）的香料
- 📱 响应式设计：完全适配手机屏幕
- 🔐 用户认证：支持注册和登录
- 💾 历史记录：保存用户之前制作的香水
- ❤️ 收藏功能：收藏喜欢的香水配方
- 📤 分享功能：分享香水信息到社交平台
- 🖼️ 印象图生成：根据香水特点生成印象图

## 技术栈

- **前端**：Vue 3 + Vite + Vue Router + Pinia + Vant
- **后端**：Node.js + Express + MongoDB + JWT
- **测试**：Jest + Supertest

## 项目结构

```
├── docs/           # 项目文档
├── server/         # 后端代码
│   ├── middleware/ # 中间件
│   ├── models/     # 数据库模型
│   ├── routes/     # 路由
│   └── index.js    # 后端入口
├── src/            # 前端代码
│   ├── components/ # 组件
│   ├── router/     # 路由
│   ├── styles/     # 样式
│   ├── views/      # 页面
│   ├── main.js     # 前端入口
│   └── App.vue     # 根组件
├── tests/          # 测试文件
├── index.html      # HTML 模板
├── package.json    # 项目配置
└── vite.config.js  # Vite 配置
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

这将同时启动前端和后端开发服务器：
- 前端：http://localhost:3000
- 后端：http://localhost:8000

### 3. 构建生产版本

```bash
npm run build
```

### 4. 运行测试

```bash
npm test
```

## 环境变量

在项目根目录创建 `.env` 文件，配置以下环境变量：

```env
# MongoDB 连接字符串
MONGODB_URI=mongodb://localhost:27017/perfume-ai

# JWT 密钥
JWT_SECRET=your-secret-key

# 服务器端口
PORT=8000
```

## API 文档

### 认证 API

- **POST /api/auth/register**：注册新用户
- **POST /api/auth/login**：用户登录

### 香料 API

- **GET /api/spices**：获取香料列表

### 香水 API

- **POST /api/perfume/generate**：生成香水

### 用户 API

- **GET /api/user/history**：获取用户历史记录
- **GET /api/user/favorites**：获取用户收藏列表
- **POST /api/user/favorites**：收藏香水
- **DELETE /api/user/favorites/:perfumeId**：取消收藏

## 测试用例

测试用例位于 `tests/` 目录，包括：
- `server.test.js`：后端 API 测试

## 部署

### 前端部署

可以部署到 Vercel、Netlify 等静态网站托管服务。

### 后端部署

可以部署到 Heroku、Vercel 等支持 Node.js 的平台。

## 许可证

MIT
