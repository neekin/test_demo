# 快速启动指南

## 步骤 1: 进入项目目录

```bash
cd playwright-test-demo
```

## 步骤 2: 安装依赖

```bash
npm install
```

## 步骤 3: 安装 Playwright 浏览器

```bash
npx playwright install
```

## 步骤 4: 运行应用

在一个终端窗口中启动开发服务器：

```bash
npm run dev
```

应用将在 http://localhost:5173 运行

## 步骤 5: 运行测试

在另一个终端窗口中运行测试：

```bash
# 方式 1: 直接运行所有测试
npm test

# 方式 2: 使用 UI 模式（推荐）
npm run test:ui

# 方式 3: 调试模式
npm run test:debug
```

## 测试内容

### 方案一：登录表单测试
- 文件：`tests/solution1-template-based.spec.ts`
- 演示：简单直接的指令模板测试方式

### 方案二：产品列表测试
- 文件：`tests/solution2-systematic.spec.ts`
- 演示：系统化的交互探索测试方式
- 配置：`tests/solution2-scenarios.yaml`（YAML 场景描述）

## 项目结构

```
playwright-test-demo/
├── src/
│   ├── components/
│   │   ├── LoginForm.tsx      # 简单登录表单
│   │   ├── UserCard.tsx       # 用户信息卡片
│   │   └── ProductList.tsx    # 复杂产品列表
│   └── App.tsx                # 主应用
├── tests/
│   ├── solution1-template-based.spec.ts    # 方案一测试
│   ├── solution2-systematic.spec.ts        # 方案二测试
│   └── solution2-scenarios.yaml            # YAML 场景
└── playwright.config.ts                     # Playwright 配置
```

## 注意事项

1. 确保端口 5173 未被占用
2. 首次运行需要安装 Playwright 浏览器
3. 测试会自动启动开发服务器（如果没有运行）

## 问题排查

### 如果遇到端口占用

```bash
# 查找占用端口 5173 的进程
lsof -ti:5173

# 终止该进程
kill -9 $(lsof -ti:5173)
```

### 如果测试失败

1. 确保应用正在运行：`npm run dev`
2. 清除缓存：`rm -rf node_modules/.vite`
3. 重新安装依赖：`npm install`
4. 重新安装浏览器：`npx playwright install --force`

## 更多信息

查看完整的 README.md 文件了解详细说明。
