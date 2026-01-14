# Playwright 自动化测试演示项目

这个项目演示了报告中提到的两种 Playwright 自动化测试方案：

## 📋 项目概述

本项目是基于 [report.md](../report.md) 文档创建的实际演示项目，展示了两种不同的测试方法论：

### 方案一：基于指令模板的快速脚本编写
- **简单直接**：针对已知的、确定的用户流程进行编码
- **快速上手**：无需复杂的分析过程
- **适用场景**：简单、稳定的表单流程

### 方案二：基于代码分析与交互探索的系统化测试生成
- **全面深入**：结合静态代码分析和动态交互探索
- **健壮可维护**：基于组件行为而非脆弱的选择器
- **适用场景**：复杂组件的长期回归测试

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 安装 Playwright 浏览器

```bash
npx playwright install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 http://localhost:5173 运行

### 运行测试

```bash
# 运行所有测试
npm test

# 使用 UI 模式运行测试（推荐）
npm run test:ui

# 调试模式运行测试
npm run test:debug
```

## 📁 项目结构

```
playwright-test-demo/
├── src/
│   ├── components/
│   │   ├── LoginForm.tsx        # 方案一演示：简单登录表单
│   │   ├── UserCard.tsx         # 用户信息卡片
│   │   └── ProductList.tsx      # 方案二演示：复杂产品列表
│   ├── App.tsx                  # 主应用组件
│   ├── App.css                  # 样式文件
│   └── main.tsx                 # 应用入口
├── tests/
│   ├── solution1-template-based.spec.ts   # 方案一：指令模板测试
│   ├── solution2-systematic.spec.ts       # 方案二：系统化测试
│   └── solution2-scenarios.yaml           # 方案二：YAML 测试场景
├── playwright.config.ts         # Playwright 配置
└── README.md                    # 本文档
```

## 🧪 测试说明

### 方案一测试（LoginForm）

**文件**：`tests/solution1-template-based.spec.ts`

这个测试套件演示了"快速脚本编写"的方式：

- ✅ 显示登录表单
- ✅ 验证空表单提交
- ✅ 验证无效邮箱
- ✅ 成功登录
- ✅ 退出登录

**特点**：
- 使用固定的 `data-testid` 选择器
- 线性的步骤流程
- 快速验证功能
- 代码简洁明了

**示例代码**：
```typescript
// 步骤1: 填写用户名
await page.getByTestId('username-input').fill('张三');

// 步骤2: 填写邮箱
await page.getByTestId('email-input').fill('zhangsan@example.com');

// 步骤3: 点击登录按钮
await page.getByTestId('login-button').click();

// 步骤4: 验证登录成功
await expect(page.getByTestId('user-card')).toBeVisible();
```

### 方案二测试（ProductList）

**文件**：
- `tests/solution2-systematic.spec.ts` - 实际测试代码
- `tests/solution2-scenarios.yaml` - 测试场景描述文档

这个测试套件演示了"系统化测试生成"的方式：

- ✅ 显示加载状态
- ✅ 显示所有产品
- ✅ 按库存状态筛选
- ✅ 按产品分类筛选
- ✅ 按名称排序
- ✅ 按价格排序
- ✅ 查看产品详情
- ✅ 关闭产品详情
- ✅ 组合筛选和排序
- ✅ 状态持久性

**特点**：
- 覆盖多种交互状态
- 测试复杂的用户流程
- 验证状态变化和持久性
- 包含边界情况测试
- 配有结构化的 YAML 场景文档

**YAML 场景示例**：
```yaml
- id: SC005
  title: 产品详情交互
  description: 测试查看和关闭产品详情
  preconditions:
    - 用户已登录
    - 产品列表已加载
  steps:
    - action: click
      target: product-item-1
      description: 点击第一个产品
    - action: assert_visible
      target: product-detail
      description: 验证产品详情显示
```

## 🎯 两种方案对比

| 特性 | 方案一：指令模板 | 方案二：系统化生成 |
|------|------------------|-------------------|
| **核心** | 编写命令 | 分析 & 生成场景 |
| **出发点** | 已知的用户操作步骤 | 组件的源代码与运行时行为 |
| **输出格式** | Playwright 操作代码片段 | 描述性的 YAML 测试用例 |
| **健壮性** | 低（依赖 CSS 选择器） | 高（基于代码分析） |
| **维护成本** | 高 | 低 |
| **覆盖全面性** | 低（依赖人工设想） | 高（结合静态与动态分析） |
| **实现复杂度** | 低 | 非常高 |
| **执行速度** | 快 | 慢 |
| **最佳场景** | 临时验证、简单稳定流程 | 长期项目、复杂组件回归测试 |

## 💡 使用建议

### 何时使用方案一

- ✅ 快速验证简单功能
- ✅ 页面结构非常稳定
- ✅ 一次性脚本或短期项目
- ✅ 团队测试经验有限

### 何时使用方案二

- ✅ 大型长期项目
- ✅ 复杂的组件化应用
- ✅ 需要完善的回归测试
- ✅ 有专业的测试团队

### 混合使用

实际项目中可以结合两种方案：
- 对**简单流程**使用方案一快速验证
- 对**核心功能**使用方案二建立全面的测试套件

## 🔍 深入了解

### 查看实际运行

1. 启动应用：`npm run dev`
2. 在浏览器中访问：http://localhost:5173
3. 手动测试两个场景：
   - 登录表单（方案一）
   - 产品列表（方案二）

### 运行测试并查看报告

```bash
# 运行测试
npm test

# 查看测试报告
npx playwright show-report
```

### 使用 UI 模式调试

```bash
npm run test:ui
```

这将打开 Playwright 的交互式 UI，你可以：
- 逐步执行测试
- 查看每一步的截图
- 检查元素定位
- 调试失败的测试

## 📚 相关资源

- [Playwright 官方文档](https://playwright.dev/)
- [React 官方文档](https://react.dev/)
- [Vite 官方文档](https://vitejs.dev/)
- [原始报告文档](../report.md)

## 🤝 贡献

这是一个演示项目，欢迎提出改进建议！

## 📄 许可证

MIT

---

**形象比喻**：

- **方案一** 就像"手动驾驶"：路线已知，直接开过去。快但容易因路况（页面变化）抛锚。

- **方案二** 就像"自动驾驶系统"：先研究地图（源代码），再实际感知路况（探索交互），然后规划出多条安全路线（测试场景）。更智能、更安全，但造一辆"自动驾驶汽车"本身非常复杂。

